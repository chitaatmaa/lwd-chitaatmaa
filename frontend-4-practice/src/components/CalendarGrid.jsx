// Сетка дней месяца.
// Прошедшие дни и дни соседних месяцев приглушены и не кликаются.
// isDayFull(date) — необязательная функция: true, если на день нет
// свободного времени (такой день приглушён, но кликается).
import {
  WEEKDAYS_SHORT,
  buildCalendarGrid,
  isDateSelectable,
  isSameDate,
} from "../utils/date";

export default function CalendarGrid({ month, year, today, selectedDay, isDayFull, onDayClick }) {
  const weeks = buildCalendarGrid(year, month);

  return (
    <>
      <div className="calendar__weekdays">
        {WEEKDAYS_SHORT.map((label) => (
          <span key={label} className="calendar__weekday">
            {label}
          </span>
        ))}
      </div>

      <div className="calendar__grid">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="calendar__week">
            {week.map((cell, cellIndex) => {
              const key = weekIndex * 7 + cellIndex;

              if (cell.otherMonth || !isDateSelectable(cell.day, month, year, today)) {
                return (
                  <span key={key} className="day day--muted">
                    {cell.day}
                  </span>
                );
              }

              const date = { day: cell.day, month, year };
              let className = "day";
              if (isDayFull && isDayFull(date)) className += " day--full";
              if (isSameDate(date, today)) className += " day--today";
              if (isSameDate(date, selectedDay)) className += " day--selected";

              return (
                <button
                  key={key}
                  className={className}
                  type="button"
                  onClick={() => onDayClick(date)}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}
