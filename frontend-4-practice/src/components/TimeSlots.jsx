// Карточка «Доступное время»: слоты выбранного дня с сервера.
// Пока слоты грузятся — «Загрузка слотов…»,
// если запрос упал — сообщение об ошибке и кнопка «Повторить»,
// если свободных слотов нет — «Нет свободного времени».
export default function TimeSlots({ slots, selectedTime, loading, error, onTimeClick, onRetry }) {
  let content;
  if (loading) {
    content = (
      <div className="status">
        <p>Загрузка слотов…</p>
      </div>
    );
  } else if (error) {
    content = (
      <div className="status status--error">
        <p className="status__title">Не удалось загрузить время</p>
        <p>{error}</p>
        <button className="button button--secondary" type="button" onClick={onRetry}>
          Повторить
        </button>
      </div>
    );
  } else if (!slots.some((slot) => slot.available)) {
    content = (
      <div className="status">
        <p className="status__title">Нет свободного времени</p>
        <p>На этот день всё занято. Выберите другую дату.</p>
      </div>
    );
  } else {
    content = (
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
              <span className="slot__note">Занято</span>
            </button>
          )
        )}
      </div>
    );
  }

  return (
    <section className="card time-slots">
      <h2 className="card__title">Доступное время</h2>
      {content}
    </section>
  );
}
