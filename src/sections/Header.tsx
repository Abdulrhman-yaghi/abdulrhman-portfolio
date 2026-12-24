import { useEffect, useState } from "react";
import type { GoToContact } from "../contact";
import "./Header.css";

const links = [
  ["services", "Services"],
  ["work", "Work"],
  ["about", "About"],
] as const;

export function Header({ goToContact }: { goToContact: GoToContact }) {
  const [active, setActive] = useState("");

  // Mark the link for the section in the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["home", "services", "work", "about", "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  const current = (id: string) => (active === id ? "true" : undefined);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-name" href="#home">
          Abdulrhman Yaghi
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current(id)}>
              {label}
            </a>
          ))}
          <a
            href="#contact"
            aria-current={current("contact")}
            onClick={goToContact("hello")}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
