// JavaScript для страницы выбора даты и времени (барбершоп, шаг 3 из 5).
//
// Что работает:
//   1. При открытии выбран «сегодня» и показаны его слоты.
//   2. Клик по дню — день выбран, слоты обновлены, время сброшено.
//   3. Клик по свободному слоту — время выбрано и видно в нижней панели.
//   4. Стрелки «‹» и «›» листают месяцы (через декабрь/январь меняется год).
//   5. Дни раньше «сегодня» приглушены и не кликаются.
//   6. Нижняя панель показывает день недели, число, месяц, год и время.

// =========================================================
// 1. ДАННЫЕ
// =========================================================

// Слоты мастера: с 10:00 до 17:00, шаг — час.
// Формат слота: { time: "10:00", available: true }.
// Два набора, чтобы при смене дня было видно, что слоты другие.
const SLOTS_EVEN_DAY = [
  { time: "10:00", available: true },
  { time: "11:00", available: true },
  { time: "12:00", available: false },
  { time: "13:00", available: false },
  { time: "14:00", available: true },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: false },
];

const SLOTS_ODD_DAY = [
  { time: "10:00", available: true },
  { time: "11:00", available: false },
  { time: "12:00", available: true },
  { time: "13:00", available: true },
  { time: "14:00", available: true },
  { time: "15:00", available: false },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
];

// «Сегодня» берём из настоящей даты.
// Для проверки можно захардкодить: { day: 17, month: 9, year: 2026 }.
const now = new Date();
const TODAY = {
  day: now.getDate(),
  month: now.getMonth(), // 0-индексный: 0 — январь
  year: now.getFullYear(),
};

// Названия для форматирования дат.
const MONTHS_NOMINATIVE = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря",
];

// Индекс совпадает с Date.getDay(): 0 — воскресенье.
const DAYS_OF_WEEK = [
  "Воскресенье", "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота",
];

// =========================================================
// 2. СОСТОЯНИЕ
// =========================================================

const state = {
  currentMonth: TODAY.month, // какой месяц показан в календаре
  currentYear: TODAY.year,
  selectedDay: null, // выбранная дата: { day, month, year }
  selectedTime: null, // выбранное время: "13:00"
  slots: [], // слоты выбранного дня
};

// =========================================================
// 3. ЧИСТЫЕ ФУНКЦИИ (не зависят от DOM)
// =========================================================

// Сетка календаря: массив недель по 7 ячеек, неделя с понедельника.
// Ячейка: { day, otherMonth } — otherMonth = true для дней соседних месяцев.
function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDayOfWeek = firstDay.getDay();
  const offset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
  const prevMonthLastDay = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = offset - 1; i >= 0; i--) {
    cells.push({ day: prevMonthLastDay - i, otherMonth: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, otherMonth: false });
  }
  const totalCells = Math.ceil(cells.length / 7) * 7;
  let nextDay = 1;
  while (cells.length < totalCells) {
    cells.push({ day: nextDay, otherMonth: true });
    nextDay++;
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

// Сравнение дат вида { day, month, year }: -1, 0 или 1.
function compareDates(date1, date2) {
  const d1 = new Date(date1.year, date1.month, date1.day);
  const d2 = new Date(date2.year, date2.month, date2.day);
  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
}

// Можно ли выбрать день: не раньше «сегодня».
function isDateSelectable(day, month, year, today) {
  return compareDates({ day, month, year }, today) >= 0;
}

function isSameDate(date1, date2) {
  return Boolean(date1 && date2) && compareDates(date1, date2) === 0;
}

// Слоты на дату. Пока без сервера — выбираем набор по чётности дня.
function getSlotsForDate(date) {
  return date.day % 2 === 0 ? SLOTS_EVEN_DAY : SLOTS_ODD_DAY;
}

// «Четверг, 17 декабря» (с годом — «Четверг, 17 декабря 2026»).
function formatDate(date, withYear) {
  const weekday = DAYS_OF_WEEK[new Date(date.year, date.month, date.day).getDay()];
  const text = `${weekday}, ${date.day} ${MONTHS_GENITIVE[date.month]}`;
  return withYear ? `${text} ${date.year}` : text;
}

// =========================================================
// 4. ОТРИСОВКА И ОБРАБОТЧИКИ
// =========================================================

const monthTitle = document.querySelector("#calendar-month");
const calendarGrid = document.querySelector("#calendar-grid");
const slotsDate = document.querySelector("#slots-date");
const slotsContainer = document.querySelector("#time-slots");
const summary = document.querySelector("#booking-summary");
const nextButton = document.querySelector("#next-button");

function renderCalendar() {
  const { currentYear, currentMonth } = state;
  monthTitle.textContent = `${MONTHS_NOMINATIVE[currentMonth]} ${currentYear}`;

  const weeks = buildCalendarGrid(currentYear, currentMonth);
  let html = "";

  weeks.forEach((week) => {
    html += '<div class="calendar__week">';
    week.forEach((cell) => {
      // Дни соседних месяцев — пустые ячейки.
      if (cell.otherMonth) {
        html += `<div class="calendar__day calendar__day--other-month">${cell.day}</div>`;
        return;
      }

      const date = { day: cell.day, month: currentMonth, year: currentYear };
      let classes = "calendar__day";
      if (!isDateSelectable(cell.day, currentMonth, currentYear, TODAY)) {
        classes += " calendar__day--disabled";
      }
      if (isSameDate(date, TODAY)) classes += " calendar__day--today";
      if (isSameDate(date, state.selectedDay)) classes += " calendar__day--selected";

      html += `<div class="${classes}" data-day="${cell.day}">${cell.day}</div>`;
    });
    html += "</div>";
  });

  calendarGrid.innerHTML = html;

  // Старые элементы удалились вместе с обработчиками — вешаем заново.
  // Только на дни, которые можно выбрать.
  calendarGrid
    .querySelectorAll(".calendar__day[data-day]:not(.calendar__day--disabled)")
    .forEach((cellElement) => cellElement.addEventListener("click", onDayClick));
}

function renderTimeSlots() {
  if (!state.selectedDay) {
    slotsDate.textContent = "Выберите день в календаре";
    slotsContainer.innerHTML = "";
    return;
  }

  slotsDate.textContent = formatDate(state.selectedDay, false);

  let html = "";
  state.slots.forEach((slot) => {
    if (!slot.available) {
      html += `<button class="slot slot--busy" type="button" disabled>${slot.time}<span class="slot__note">занято</span></button>`;
      return;
    }
    let classes = "slot";
    if (slot.time === state.selectedTime) classes += " slot--selected";
    html += `<button class="${classes}" type="button" data-time="${slot.time}">${slot.time}</button>`;
  });

  slotsContainer.innerHTML = html;

  slotsContainer
    .querySelectorAll(".slot[data-time]")
    .forEach((button) => button.addEventListener("click", onTimeSlotClick));
}

function updateBottomBar() {
  if (!state.selectedDay) {
    summary.textContent = "Дата и время не выбраны";
  } else if (!state.selectedTime) {
    summary.textContent = `${formatDate(state.selectedDay, true)} • время не выбрано`;
  } else {
    summary.textContent = `${formatDate(state.selectedDay, true)} • ${state.selectedTime}`;
  }
  // «Далее» доступна, только когда выбраны и день, и время.
  nextButton.disabled = !(state.selectedDay && state.selectedTime);
}

function selectDay(date) {
  state.selectedDay = date;
  state.selectedTime = null; // время другого дня сбрасываем
  state.slots = getSlotsForDate(date);
}

function onDayClick(event) {
  const day = parseInt(event.currentTarget.dataset.day, 10);
  selectDay({ day, month: state.currentMonth, year: state.currentYear });
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function onTimeSlotClick(event) {
  state.selectedTime = event.currentTarget.dataset.time;
  renderTimeSlots();
  updateBottomBar();
}

function changeMonth(step) {
  let month = state.currentMonth + step;
  let year = state.currentYear;
  if (month < 0) {
    month = 11;
    year--;
  } else if (month > 11) {
    month = 0;
    year++;
  }
  state.currentMonth = month;
  state.currentYear = year;
  renderCalendar();
}

function setupMonthNavigation() {
  document.querySelector("#prev-month").addEventListener("click", () => changeMonth(-1));
  document.querySelector("#next-month").addEventListener("click", () => changeMonth(1));
}

function setupButtons() {
  nextButton.addEventListener("click", () => {
    // Следующего шага (контакты) в этой практике нет — просто сообщаем о выборе.
    alert(`Выбрано: ${formatDate(state.selectedDay, true)}, ${state.selectedTime}. Следующий шаг — контакты.`);
  });
  document.querySelector("#back-button").addEventListener("click", () => {
    history.back();
  });
}

// =========================================================
// 5. ИНИЦИАЛИЗАЦИЯ
// =========================================================

function init() {
  // По умолчанию выбран «сегодня».
  selectDay({ ...TODAY });
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
  setupMonthNavigation();
  setupButtons();
}

document.addEventListener("DOMContentLoaded", init);
