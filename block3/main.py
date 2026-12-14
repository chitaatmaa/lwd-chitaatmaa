"""
Блок 3. Мастера хранятся в SQLite, API работает через SQLAlchemy.

Запуск:  uvicorn main:app --reload
Документация: http://127.0.0.1:8000/docs
"""

from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from database import Base, SessionLocal, engine, get_db
from models import Master
from schemas import MasterOut

# Мастера, которые раньше лежали в Python-списке
INITIAL_MASTERS = [
    {"name": "Анна", "specialization": "Парикмахер"},
    {"name": "Мария", "specialization": "Визажист"},
    {"name": "Ольга", "specialization": "Парикмахер"},
    {"name": "Елена", "specialization": "Мастер маникюра"},
]


def init_db() -> None:
    """Создаёт таблицы и заполняет masters, если она пустая."""
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        if db.scalar(select(Master.id).limit(1)) is None:
            db.add_all(Master(**master) for master in INITIAL_MASTERS)
            db.commit()


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title="Барбершоп: мастера", lifespan=lifespan)


# GET /masters и GET /masters?specialization=Парикмахер
@app.get("/masters", response_model=list[MasterOut])
def get_masters(specialization: str | None = None, db: Session = Depends(get_db)):
    query = select(Master).order_by(Master.id)
    if specialization:
        query = query.where(Master.specialization == specialization)
    return db.scalars(query).all()


# GET /masters/{master_id}
@app.get("/masters/{master_id}", response_model=MasterOut)
def get_master(master_id: int, db: Session = Depends(get_db)):
    master = db.get(Master, master_id)
    if master is None:
        raise HTTPException(status_code=404, detail="Master not found")
    return master
