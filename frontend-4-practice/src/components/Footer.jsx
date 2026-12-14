// Подвал сайта.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <span className="site-footer__logo">Барбершоп</span>
        <span>© 2026. Все права защищены.</span>
      </div>
      <address className="site-footer__contacts">
        <a className="site-footer__link" href="#">
          +7 (900) 000-00-00
        </a>
        <span>Ежедневно с 10:00 до 18:00</span>
      </address>
    </footer>
  );
}
