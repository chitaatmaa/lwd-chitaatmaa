"""
Блок 1. Класс Appointment (запись клиента) и правило часов работы салона.

Запуск:  python appointments.py
"""

from dataclasses import dataclass

# Часы работы салона: записаться можно с 08:00 до 20:00
# (начало записи не раньше 08:00 и раньше 20:00, в 20:00 салон уже закрыт).
OPEN_TIME = "08:00"
CLOSE_TIME = "20:00"


# ---------------------------------------------------------------------------
# Данные салона (мастера и услуги хранятся в обычных списках)
# ---------------------------------------------------------------------------

@dataclass
class Master:
    master_id: int
    name: str
    specialization: str


@dataclass
class Service:
    service_id: int
    title: str
    duration: int  # минуты
    price: float


masters = [
    Master(1, "Анна", "Парикмахер"),
    Master(2, "Мария", "Визажист"),
]

services = [
    Service(1, "Мужская стрижка", 60, 1500.0),
    Service(2, "Коррекция бровей", 30, 600.0),
]


def get_master(master_id: int) -> Master | None:
    for master in masters:
        if master.master_id == master_id:
            return master
    return None


def get_service(service_id: int) -> Service | None:
    for service in services:
        if service.service_id == service_id:
            return service
    return None


# ---------------------------------------------------------------------------
# Время
# ---------------------------------------------------------------------------

def time_to_minutes(time: str) -> int | None:
    """Переводит строку 'ЧЧ:ММ' в минуты от полуночи. Неверный формат -> None."""
    parts = time.strip().split(":")
    if len(parts) != 2 or not all(part.isdigit() and len(part) == 2 for part in parts):
        return None
    hours, minutes = int(parts[0]), int(parts[1])
    if hours > 23 or minutes > 59:
        return None
    return hours * 60 + minutes


def is_working_time(time: str) -> bool:
    """True, если время записи попадает в часы работы салона."""
    minutes = time_to_minutes(time)
    if minutes is None:
        return False
    return time_to_minutes(OPEN_TIME) <= minutes < time_to_minutes(CLOSE_TIME)


# ---------------------------------------------------------------------------
# Задание 1. Класс записи
# ---------------------------------------------------------------------------

@dataclass
class Appointment:
    id: int
    client_name: str
    master_id: int
    service_id: int
    time: str

    def __post_init__(self) -> None:
        # Объект записи создаётся только если заполнены все поля.
        if not self.client_name or not self.client_name.strip():
            raise ValueError("Не указано имя клиента")
        if not self.master_id or not self.service_id:
            raise ValueError("Не указан мастер или услуга")
        if not self.time or not self.time.strip():
            raise ValueError("Не указано время")
        if time_to_minutes(self.time) is None:
            raise ValueError("Время должно быть в формате ЧЧ:ММ")
        # Задание 2. Записаться можно только в часы работы салона.
        if not is_working_time(self.time):
            raise ValueError(f"Салон работает с {OPEN_TIME} до {CLOSE_TIME}")


appointments: list[Appointment] = []


def is_slot_busy(master_id: int, time: str) -> bool:
    """Мастер уже занят в это время."""
    return any(a.master_id == master_id and a.time == time for a in appointments)


def create_appointment(client_name: str,
                       master_id: int,
                       service_id: int,
                       time: str,
                       ) -> Appointment | None:
    master = get_master(master_id)
    service = get_service(service_id)

    if master is None or service is None:
        return None

    if is_slot_busy(master.master_id, time):
        return None

    try:
        appointment = Appointment(
            id=len(appointments) + 1,
            client_name=client_name,
            master_id=master.master_id,
            service_id=service.service_id,
            time=time,
        )
    except ValueError:
        # Поля не заполнены или время вне часов работы: запись не создаём.
        return None

    appointments.append(appointment)
    return appointment


# ---------------------------------------------------------------------------
# Проверки из задания. Каждая проверка начинается с пустого списка записей.
# ---------------------------------------------------------------------------

def check_two_appointments() -> None:
    appointments.clear()
    first_appointment = create_appointment("Иванова А.А.", 1, 1, '10:00')
    second_appointment = create_appointment("Петрова А.А.", 1, 1, '11:00')
    print("Список записей:")
    for appointment in appointments:
        print(appointment.client_name, appointment.time)


def check_empty_field() -> None:
    appointments.clear()
    no_correct_appointment = create_appointment("", 1, 1, '12:00')
    print(len(appointments))


def check_night_time() -> None:
    appointments.clear()
    no_correct_appointment = create_appointment("Сидорова А.А.", 1, 1, '00:00')
    print(len(appointments))


if __name__ == "__main__":
    print("=== Задание 1. Проверка 1: две корректные записи ===")
    check_two_appointments()

    print("\n=== Задание 1. Проверка 2: не заполнено имя клиента ===")
    check_empty_field()

    print("\n=== Задание 2. Проверка 1: две записи в часы работы ===")
    check_two_appointments()

    print("\n=== Задание 2. Проверка 2: запись на 00:00 ===")
    check_night_time()
