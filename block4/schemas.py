"""Pydantic-модели запросов и ответов API."""

from pydantic import BaseModel, ConfigDict, Field


# Задание 1. Pydantic-модель ServiceCreate
class ServiceCreate(BaseModel):
    # Пробелы по краям строк обрезаются, поэтому строка из одних пробелов считается пустой
    model_config = ConfigDict(str_strip_whitespace=True)

    categoryId: int = Field(gt=0, description="Идентификатор категории услуги")
    title: str = Field(min_length=1, max_length=100, description="Название услуги")
    desc: str = Field(min_length=1, max_length=100, description="Описание услуги")
    duration: int = Field(ge=30, le=180, description="Продолжительность в минутах: от 30 минут до 3 часов")
    price: float = Field(gt=0, description="Стоимость, больше 0")


class ServiceOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    categoryId: int = Field(validation_alias="category_id")
    title: str
    desc: str
    duration: int
    price: float


class CategoryOut(BaseModel):
    id: int
    name: str
    servicesCount: int


class MasterOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    specialization: str
