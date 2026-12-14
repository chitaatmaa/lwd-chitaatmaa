// Шапка сайта: логотип, навигация, кнопка записи.
const NAV_LINKS = ["Услуги", "Мастера", "Отзывы", "Контакты"];

export default function Header() {
  return (
    <header className="site-header">
      <a className="site-header__logo" href="#">
        Барбершоп
      </a>
      <nav className="site-nav">
        {NAV_LINKS.map((label) => (
          <a key={label} className="site-nav__link" href="#">
            {label}
          </a>
        ))}
      </nav>
      <button className="site-header__cta" type="button">
        Записаться
      </button>
    </header>
  );
}
