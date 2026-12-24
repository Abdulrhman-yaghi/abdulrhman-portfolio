import type { Content } from "../content";
import "./Services.css";

export function Services({ t }: { t: Content["services"] }) {
  return (
    <section
      className="section services"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="wrap">
        <h2 id="services-title" className="visually-hidden">
          {t.title}
        </h2>
        {t.groups.map((group) => (
          <div className="service-group" key={group.id}>
            <div>
              <h3>{group.title}</h3>
              <p>{group.intro}</p>
            </div>
            <dl>
              {group.items.map(([name, text]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
