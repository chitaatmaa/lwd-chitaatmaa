// Нижняя панель: выбранные дата и время и кнопка «Далее».
import { formatDate } from "../utils/date";

export default function BookingBar({ selectedDay, selectedTime, onNext }) {
  let text = "Дата и время не выбраны";
  if (selectedDay && selectedTime) {
    text = `${formatDate(selectedDay)} · ${selectedTime}`;
  } else if (selectedDay) {
    text = `${formatDate(selectedDay)} · выберите время`;
  }

  return (
    <div className="booking-bar">
      <p className="booking-bar__summary">{text}</p>
      <button
        className="button button--primary"
        type="button"
        disabled={!selectedDay || !selectedTime}
        onClick={onNext}
      >
        Далее
      </button>
    </div>
  );
}
