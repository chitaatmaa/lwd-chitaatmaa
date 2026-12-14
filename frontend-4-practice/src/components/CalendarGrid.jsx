// Сетка дней месяца. Прошедшие дни приглушены и не кликаются,
// дни соседних месяцев — пустые ячейки.
import {
  WEEKDAYS_SHORT,
  buildCalendarGrid,
  isDateSelectable,
  isSameDate,
} from "../utils/date";

export default function CalendarGrid({ month, year, today, selectedDay, onDayClick }) {
  const weeks = buildCalendarGrid(year, month);

  return (
    <>
      <div className="calendar__weekdays">
        {WEEKDAYS_SHORT.map((label, index) => (
          <span
            key={label}
            className={`calendar__weekday ${index >= 5 ? "calendar__weekday--weekend" : ""}`}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="calendar__grid">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="calendar__week">
            {week.map((cell, cellIndex) => {
              const key = weekIndex * 7 + cellIndex;

              if (cell.otherMonth) {
                return (
                  <div key={key} className="calendar__day calendar__day--other-month">
                    {cell.day}
                  </div>
                );
              }

              const date = { day: cell.day, month, year };
              const selectable = isDateSelectable(cell.day, month, year, today);

              let className = "calendar__day";
              if (!selectable) className += " calendar__day--disabled";
              if (isSameDate(date, today)) className += " calendar__day--today";
              if (isSameDate(date, selectedDay)) className += " calendar__day--selected";

              return (
                <div
                  key={key}
                  className={className}
                  onClick={selectable ? () => onDayClick(date) : undefined}
                >
                  {cell.day}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}
