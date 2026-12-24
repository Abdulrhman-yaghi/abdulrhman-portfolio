import { useEffect, useState } from "react";
import type { Content } from "../content";
import type { GoToContact } from "../contact";
import "./Header.css";

const sections = ["services", "work", "about"] as const;

export function Header({
  t,
  goToContact,
}: {
  t: Content;
  goToContact: GoToContact;
}) {
  const other = t.otherLanguage;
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
        <a className="header-name" lang="en" href="#home">
          Abdulrhman Yaghi
        </a>
        <nav className="header-nav" aria-label={t.navLabel}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`} aria-current={current(id)}>
              {t.nav[id]}
            </a>
          ))}
          <a
            href="#contact"
            aria-current={current("contact")}
            onClick={goToContact("hello")}
          >
            {t.nav.contact}
          </a>
        </nav>
        <a
          className="header-language"
          href={other.href}
          hrefLang={other.lang}
          lang={other.lang}
          dir={other.dir}
        >
          {other.label}
        </a>
      </div>
    </header>
  );
}
