// Заголовок календаря: месяц и год, стрелки листания.
import { MONTHS_NOMINATIVE } from "../utils/date";

export default function CalendarHeader({ month, year, onPrev, onNext }) {
  return (
    <div className="calendar__header">
      <h2 className="calendar__month">
        {MONTHS_NOMINATIVE[month]} {year}
      </h2>
      <div className="calendar__nav">
        <button
          className="calendar__arrow"
          type="button"
          aria-label="Предыдущий месяц"
          onClick={onPrev}
        >
          ‹
        </button>
        <button
          className="calendar__arrow"
          type="button"
          aria-label="Следующий месяц"
          onClick={onNext}
        >
          ›
        </button>
      </div>
    </div>
  );
}
