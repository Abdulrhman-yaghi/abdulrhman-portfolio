import type { GoToContact } from "../contact";
import "./Sign.css";

/** The hero: a bilingual shop sign, Arabic name on top, the trade underneath. */
export function Sign({ goToContact }: { goToContact: GoToContact }) {
  return (
    <section className="sign" id="home" aria-labelledby="sign-title">
      <div className="wrap sign-board">
        <p className="sign-name" lang="ar" dir="rtl">
          عبدالرحمن ياغي
        </p>
        <h1 id="sign-title">I build and fix web applications.</h1>
        <div className="sign-side">
          <p>
            I’m a backend developer in Amman, Jordan. I build new features,
            APIs, and admin dashboards. When something stops working, I find the
            cause and fix it.
          </p>
          <div className="actions">
            <a
              className="button"
              href="#contact"
              onClick={goToContact("project")}
            >
              Tell me about your project
            </a>
            <a href="#contact" onClick={goToContact("bug")}>
              Something broken? Report a bug
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
