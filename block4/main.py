"""
Блок 4. Создание услуги через POST /services с проверками Pydantic.
Категории, услуги и мастера хранятся в SQLite (SQLAlchemy).

Запуск:  uvicorn main:app --reload
Документация: http://127.0.0.1:8000/docs
"""

from contextlib import asynccontextmanager

from fastapi.responses import JSONResponse
from fastapi import Depends, FastAPI, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from database import get_db
from models import Category, Master, Service
from schemas import CategoryOut, MasterOut, ServiceCreate, ServiceOut
from seed import init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield



class UTF8JSONResponse(JSONResponse):
    """JSON с явной кодировкой: иначе Windows PowerShell 5.1 показывает кириллицу кракозябрами."""
    media_type = "application/json; charset=utf-8"


app = FastAPI(default_response_class=UTF8JSONResponse, title="Барбершоп: услуги, категории, мастера", lifespan=lifespan)


# ---------------------------- Категории ----------------------------

def categories_query():
    """Категории вместе с количеством услуг в каждой."""
    return (
        select(Category.id, Category.name, func.count(Service.id).label("servicesCount"))
        .outerjoin(Service, Service.category_id == Category.id)
        .group_by(Category.id)
        .order_by(Category.id)
    )


@app.get("/categories", response_model=list[CategoryOut])
def get_categories(db: Session = Depends(get_db)):
    return [CategoryOut(**row._mapping) for row in db.execute(categories_query())]


@app.get("/categories/{category_id}", response_model=CategoryOut)
def get_category(category_id: int, db: Session = Depends(get_db)):
    row = db.execute(categories_query().where(Category.id == category_id)).first()
    if row is None:
        raise HTTPException(status_code=404, detail="Category not found")
    return CategoryOut(**row._mapping)


# ----------------------------- Услуги ------------------------------

@app.get("/services", response_model=list[ServiceOut])
def get_services(categoryId: int | None = None, db: Session = Depends(get_db)):
    query = select(Service).order_by(Service.id)
    if categoryId is not None:
        query = query.where(Service.category_id == categoryId)
    return db.scalars(query).all()


@app.get("/services/{service_id}", response_model=ServiceOut)
def get_service(service_id: int, db: Session = Depends(get_db)):
    service = db.get(Service, service_id)
    if service is None:
        raise HTTPException(status_code=404, detail="Service not found")
    return service


# Задание 2. POST /services: в БД попадают только данные, прошедшие проверку ServiceCreate
@app.post("/services", response_model=ServiceOut, status_code=status.HTTP_201_CREATED)
def create_service(data: ServiceCreate, db: Session = Depends(get_db)):
    if db.get(Category, data.categoryId) is None:
        raise HTTPException(status_code=404, detail="Category not found")

    service = Service(
        category_id=data.categoryId,
        title=data.title,
        desc=data.desc,
        duration=data.duration,
        price=data.price,
    )
    db.add(service)
    db.commit()
    db.refresh(service)
    return service


# ----------------------------- Мастера -----------------------------

@app.get("/masters", response_model=list[MasterOut])
def get_masters(specialization: str | None = None, db: Session = Depends(get_db)):
    query = select(Master).order_by(Master.id)
    if specialization:
        query = query.where(Master.specialization == specialization)
    return db.scalars(query).all()


@app.get("/masters/{master_id}", response_model=MasterOut)
def get_master(master_id: int, db: Session = Depends(get_db)):
    master = db.get(Master, master_id)
    if master is None:
        raise HTTPException(status_code=404, detail="Master not found")
    return master
