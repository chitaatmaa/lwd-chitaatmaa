// Логотип Sadovaya Barbershop: знак и надпись.
// variant="dark" — для светлого фона (шапка), "light" — для тёмного (подвал).
import logoDark from "../assets/logo-dark.svg";
import logoLight from "../assets/logo-light.svg";

export default function Logo({ variant = "dark", as: Tag = "a" }) {
  return (
    <Tag className="logo" href={Tag === "a" ? "#" : undefined}>
      <img className="logo__mark" src={variant === "dark" ? logoDark : logoLight} alt="" />
      <span>
        <span className="logo__accent">Sadovaya</span> Barbershop
      </span>
    </Tag>
  );
}
