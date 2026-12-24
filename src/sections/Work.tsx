import { profile } from "../config";
import type { Content } from "../content";
import { Shelf } from "./Shelf";
import "./Work.css";

export function Work({ t }: { t: Content }) {
  const { work } = t;
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="project">
          <div className="project-text">
            <h2 id="work-title">{work.title}</h2>
            <p className="project-summary">{work.summary}</p>
            <div className="actions">
              {profile.stockroomPreview && (
                <a
                  className="button"
                  href={profile.stockroomPreview}
                  target="_blank"
                  rel="noreferrer"
                >
                  {work.demo}
                </a>
              )}
              {profile.projects.stockroom && (
                <a
                  href={profile.projects.stockroom}
                  target="_blank"
                  rel="noreferrer"
                >
                  {work.source}
                </a>
              )}
            </div>
          </div>
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}stockroom-dashboard.png`}
              width="1440"
              height="1241"
              alt={work.imageAlt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{work.caption}</figcaption>
          </figure>
        </div>

        <Shelf t={t.shelf} />

        <details className="project-details">
          <summary>{work.detailsTitle}</summary>
          <dl>
            {work.details.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
