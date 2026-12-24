import type { Content } from "../content";
import type { GoToContact } from "../contact";
import "./About.css";

export function About({
  t,
  goToContact,
}: {
  t: Content["about"];
  goToContact: GoToContact;
}) {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about-text">
          <h2 id="about-title">{t.title}</h2>
          {t.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>
            <a href="#contact" onClick={goToContact("project")}>
              {t.hire}
            </a>
          </p>
        </div>
        <dl className="about-tools">
          {t.tools.map(([label, list]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
