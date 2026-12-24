import type { GoToContact } from "../contact";
import "./About.css";

const tools = [
  ["Most of my experience", "Laravel, PHP, and REST APIs"],
  ["I also work with", "Python, Django, JavaScript, SQL, PostgreSQL, and Git"],
  ["Tools I’ve used", "Filament, Docker, and Laravel Passport"],
];

export function About({ goToContact }: { goToContact: GoToContact }) {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about-text">
          <h2 id="about-title">Hi, I’m Abdulrhman.</h2>
          <p>
            I’m a backend developer based in Amman, Jordan. My strongest
            professional experience is in Laravel, with practical Django
            experience from my bootcamp work.
          </p>
          <p>
            I enjoy building features that are easy to follow, understanding how
            an existing system works, and finding the cause when something
            breaks.
          </p>
          <p>
            <a href="#contact" onClick={goToContact("project")}>
              Hire me for a project or discuss a volunteer opportunity
            </a>
          </p>
        </div>
        <dl className="about-tools">
          {tools.map(([label, list]) => (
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
