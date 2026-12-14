// Подвал сайта: логотип, контакты, режим работы.
import Logo from "./Logo";
import mapPinIcon from "../assets/map-pin.svg";
import phoneIcon from "../assets/phone.svg";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__cols">
        <div className="site-footer__col site-footer__col--brand">
          <Logo variant="light" as="span" />
          <p className="site-footer__tagline">Барбершоп на Садовой: стрижки и бритьё</p>
        </div>
        <div className="site-footer__col">
          <h2 className="site-footer__title">КОНТАКТЫ</h2>
          <address className="site-footer__list">
            <span className="site-footer__contact">
              <img className="site-footer__icon" src={mapPinIcon} alt="" />
              ул. Садовая, 15, Москва
            </span>
            <span className="site-footer__contact">
              <img className="site-footer__icon" src={phoneIcon} alt="" />
              <a className="site-footer__phone" href="tel:+74951234567">
                +7 (495) 123-45-67
              </a>
            </span>
          </address>
        </div>
        <div className="site-footer__col">
          <h2 className="site-footer__title">РЕЖИМ РАБОТЫ</h2>
          <div className="site-footer__list">
            <p>Пн–Пт: 9:00–21:00</p>
            <p>Сб–Вс: 10:00–19:00</p>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© 2026. Все права защищены.</p>
        <a className="site-footer__link" href="#">
          Политика конфиденциальности
        </a>
      </div>
    </footer>
  );
}
