// Нижняя панель: выбранная дата и время, кнопки «Назад» и «Далее».
import { formatDate } from "../utils/date";

export default function BookingBar({ selectedDay, selectedTime, onBack, onNext }) {
  let text = "Дата и время не выбраны";
  if (selectedDay && selectedTime) {
    text = `${formatDate(selectedDay, true)} • ${selectedTime}`;
  } else if (selectedDay) {
    text = `${formatDate(selectedDay, true)} • время не выбрано`;
  }

  return (
    <section className="booking-bar">
      <div className="booking-bar__info">
        <span className="booking-bar__label">Вы выбрали</span>
        <span className="booking-bar__value">{text}</span>
      </div>
      <div className="booking-bar__actions">
        <button className="button button--secondary" type="button" onClick={onBack}>
          Назад
        </button>
        <button
          className="button button--primary"
          type="button"
          disabled={!selectedDay || !selectedTime}
          onClick={onNext}
        >
          Далее
        </button>
      </div>
    </section>
  );
}
