// Индикатор шагов записи. current — номер текущего шага.
// Пройденные шаги — ссылки, на них можно вернуться.
const STEPS = ["Мастер", "Услуги", "Время", "Контакты", "Проверка"];

export default function StepIndicator({ current }) {
  return (
    <nav className="steps-bar" aria-label="Шаги записи">
      <ol className="steps">
        {STEPS.map((label, index) => {
          const number = index + 1;
          const isDone = number < current;
          const isCurrent = number === current;

          let className = "steps__item";
          if (isDone) className += " steps__item--done";
          if (isCurrent) className += " steps__item--current";

          const content = (
            <>
              <span className="steps__number">{number}</span>
              <span className="steps__label">{label}</span>
            </>
          );

          return (
            <li key={label} className={className}>
              {isDone ? (
                <a className="steps__link" href="#">
                  {content}
                </a>
              ) : (
                <span className="steps__link" aria-current={isCurrent ? "step" : undefined}>
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
