// Блок со слотами времени на выбранный день.
import { formatDate } from "../utils/date";

export default function TimeSlots({ selectedDay, slots, selectedTime, onTimeClick }) {
  return (
    <section className="panel time-slots">
      <h2 className="panel__title">Свободное время</h2>
      <p className="time-slots__date">
        {selectedDay ? formatDate(selectedDay) : "Выберите день в календаре"}
      </p>

      <div className="time-slots__list">
        {slots.map((slot) =>
          slot.available ? (
            <button
              key={slot.time}
              className={`slot ${slot.time === selectedTime ? "slot--selected" : ""}`}
              type="button"
              onClick={() => onTimeClick(slot.time)}
            >
              {slot.time}
            </button>
          ) : (
            <button key={slot.time} className="slot slot--busy" type="button" disabled>
              {slot.time}
              <span className="slot__note">занято</span>
            </button>
          )
        )}
      </div>

      <div className="time-slots__legend">
        <span className="legend__item">
          <span className="legend__mark"></span>Свободно
        </span>
        <span className="legend__item">
          <span className="legend__mark legend__mark--busy"></span>Занято
        </span>
        <span className="legend__item">
          <span className="legend__mark legend__mark--selected"></span>Выбрано
        </span>
      </div>
    </section>
  );
}
