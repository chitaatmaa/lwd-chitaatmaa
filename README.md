# Барбершоп: бэкенд (блоки 1–4)

Python 3.10+, FastAPI, SQLAlchemy 2, Pydantic 2, SQLite. Фронтенд не нужен: всё проверяется запуском скрипта и HTTP-запросами.

```
barbershop-backend/
├── requirements.txt
├── block1/  appointments.py           класс Appointment и часы работы салона
├── block2/  main.py, data.py          GET /categories, GET /categories/{id}
├── block3/  main.py, models.py, ...   мастера в SQLite: GET /masters, ?specialization=, /masters/{id}
└── block4/  main.py, models.py, ...   POST /services с проверками ServiceCreate (+ категории и мастера из БД)
    └── requests/*.json                тела трёх запросов из задания
```

Каждый блок самостоятельный: запускайте из его папки. Блок 4 содержит итоговую версию API.

## Установка

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate    Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
```

## Блок 1. Класс записи и часы работы

```bash
cd block1
python appointments.py
```

Ожидаемый вывод:

```
=== Задание 1. Проверка 1: две корректные записи ===
Список записей:
Иванова А.А. 10:00
Петрова А.А. 11:00

=== Задание 1. Проверка 2: не заполнено имя клиента ===
0

=== Задание 2. Проверка 1: две записи в часы работы ===
Список записей:
Иванова А.А. 10:00
Петрова А.А. 11:00

=== Задание 2. Проверка 2: запись на 00:00 ===
0
```

- `create_appointment` возвращает объект `Appointment` или `None`.
- Проверка полей сделана в самом классе (`__post_init__`): пустое имя, пустое время, неверный формат времени или время вне 08:00–20:00 вызывают `ValueError`, и запись не создаётся.
- Начало записи допускается с 08:00 до 19:59; в 20:00 салон уже закрыт.
- Мастер не может принять двух клиентов в одно и то же время.
- Каждая проверка начинается с пустого списка `appointments`, поэтому для неверной записи выводится `0`.

## Блок 2. Категории

```bash
cd block2
uvicorn main:app --reload
```

```bash
curl http://127.0.0.1:8000/categories         # 200, 4 категории со servicesCount
curl http://127.0.0.1:8000/categories/1       # 200
curl -i http://127.0.0.1:8000/categories/99   # 404 {"detail":"Category not found"}
```

## Блок 3. Мастера в SQLite

```bash
cd block3
uvicorn main:app --reload
```

При первом запуске создаётся файл `barbershop.db` с таблицей `masters` и четырьмя мастерами.

```bash
curl http://127.0.0.1:8000/masters
curl -G http://127.0.0.1:8000/masters --data-urlencode "specialization=Парикмахер"
curl http://127.0.0.1:8000/masters/1          # 200
curl -i http://127.0.0.1:8000/masters/99      # 404 {"detail":"Master not found"}
```

## Блок 4. Создание услуги

```bash
cd block4
uvicorn main:app --reload
```

Ограничения `ServiceCreate`: `title` и `desc` от 1 до 100 символов (строка из одних пробелов считается пустой), `duration` от 30 до 180 минут, `price` больше 0, `categoryId` должен существовать (иначе 404).

```bash
curl -i -X POST http://127.0.0.1:8000/services -H "Content-Type: application/json" --data-binary @requests/service_ok.json          # 201
curl -i -X POST http://127.0.0.1:8000/services -H "Content-Type: application/json" --data-binary @requests/service_bad_price.json   # 422
curl -i -X POST http://127.0.0.1:8000/services -H "Content-Type: application/json" --data-binary @requests/service_bad_fields.json  # 422
curl http://127.0.0.1:8000/services?categoryId=3   # новая услуга в списке
```

Удобнее проверять через Swagger: http://127.0.0.1:8000/docs → `POST /services` → Try it out → вставить тело из `requests/`.

В PowerShell вместо `curl` можно использовать:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/services -ContentType "application/json; charset=utf-8" -InFile requests\service_ok.json
```

Чтобы начать с чистой БД, остановите сервер и удалите `barbershop.db`.

## Отличия от текста задания

- В задании класс назван `Appoinment`, в коде `Appointment` (опечатка в задании).
- В проверке написано `print(len(appointment))`; по смыслу это `print(len(appointments))`, так и сделано.
- Ответ 404 возвращается в стандартном для FastAPI виде `{"detail": "Category not found"}`.
