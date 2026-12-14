"""
Блок 2. Эндпоинты категорий услуг.

Запуск:  uvicorn main:app --reload
Документация: http://127.0.0.1:8000/docs
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from data import categories, services

app = FastAPI(title="Барбершоп: категории услуг")


class Category(BaseModel):
    id: int
    name: str
    servicesCount: int


def count_services(category_id: int) -> int:
    return sum(1 for service in services if service["categoryId"] == category_id)


def to_category(category: dict) -> Category:
    return Category(
        id=category["id"],
        name=category["name"],
        servicesCount=count_services(category["id"]),
    )


# Задание 1. Список категорий
@app.get("/categories", response_model=list[Category])
def get_categories():
    return [to_category(category) for category in categories]


# Задание 2. Информация по категории
@app.get("/categories/{category_id}", response_model=Category)
def get_category(category_id: int):
    for category in categories:
        if category["id"] == category_id:
            return to_category(category)
    raise HTTPException(status_code=404, detail="Category not found")
