"""SQLAlchemy-модели (таблицы БД)."""

from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

from database import Base


# Задание 1. Модель Master и таблица masters
class Master(Base):
    __tablename__ = "masters"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    specialization: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
