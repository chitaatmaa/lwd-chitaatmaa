// Индикатор шагов записи. current — номер текущего шага.
const STEPS = ["Мастер", "Услуга", "Дата и время", "Контакты", "Подтверждение"];

export default function StepIndicator({ current }) {
  return (
    <ol className="steps">
      {STEPS.map((label, index) => {
        const number = index + 1;
        let className = "steps__item";
        if (number < current) className += " steps__item--done";
        if (number === current) className += " steps__item--current";

        return (
          <li key={label} className={className}>
            <span className="steps__number">{number}</span>
            <span className="steps__label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
