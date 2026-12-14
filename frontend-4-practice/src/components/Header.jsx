// Шапка сайта: логотип и навигация.
import Logo from "./Logo";

const NAV_LINKS = ["Услуги", "Галерея", "Команда", "Отзывы", "Контакты"];

export default function Header() {
  return (
    <header className="site-header">
      <Logo variant="dark" />
      <nav className="site-nav">
        {NAV_LINKS.map((label) => (
          <a key={label} className="site-nav__link" href="#">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
