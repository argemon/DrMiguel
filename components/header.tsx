"use client";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../lib/profile";
import { ContactLink } from "./contact-link";
const links = [
  ["Sobre", "sobre"],
  ["Abordagem", "abordagem"],
  ["Atendimento", "atendimento"],
  ["Dúvidas", "duvidas"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          ref.current?.focus();
        }
      }}
    >
      <div className="wrap head">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">
            M<span>A</span>
          </span>
          <span>
            {profile.name}
            <small>{profile.registration}</small>
          </span>
        </a>
        <nav id="menu" aria-label="Seções" className={open ? "open" : ""}>
          {links.map(([label, id]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <ContactLink kind="header-cta">Conversar no WhatsApp</ContactLink>
        <button
          ref={ref}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
