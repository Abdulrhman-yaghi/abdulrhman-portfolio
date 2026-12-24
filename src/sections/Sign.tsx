import type { Content } from "../content";
import type { GoToContact } from "../contact";
import "./Sign.css";

/** The hero: a bilingual shop sign, Arabic name on top, the trade underneath. */
export function Sign({
  t,
  goToContact,
}: {
  t: Content["sign"];
  goToContact: GoToContact;
}) {
  return (
    <section className="sign" id="home" aria-labelledby="sign-title">
      <div className="wrap sign-board">
        <p className="sign-name" lang="ar" dir="rtl">
          عبدالرحمن ياغي
        </p>
        <h1 id="sign-title">{t.title}</h1>
        <div className="sign-side">
          <p>{t.text}</p>
          <div className="actions">
            <a
              className="button"
              href="#contact"
              onClick={goToContact("project")}
            >
              {t.project}
            </a>
            <a href="#contact" onClick={goToContact("bug")}>
              {t.bug}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
