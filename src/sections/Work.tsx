import { profile } from "../config";
import { Shelf } from "./Shelf";
import "./Work.css";

export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="project">
          <div className="project-text">
            <h2 id="work-title">Stockroom</h2>
            <p className="project-summary">
              An inventory dashboard that keeps orders, stock, and sales reports
              in sync. It’s a personal project, built with Laravel and Filament.
            </p>
            <div className="actions">
              {profile.stockroomPreview && (
                <a
                  className="button"
                  href={profile.stockroomPreview}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore the demo
                </a>
              )}
              {profile.projects.stockroom && (
                <a
                  href={profile.projects.stockroom}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source code
                </a>
              )}
            </div>
          </div>
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}stockroom-dashboard.png`}
              width="1440"
              height="1241"
              alt="Stockroom dashboard showing sales totals, a chart of recent sales, and the latest orders"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              The real application, with fictional demo data.
            </figcaption>
          </figure>
        </div>

        <Shelf />

        <details className="project-details">
          <summary>What I built and tested</summary>
          <dl>
            <dt>The goal</dt>
            <dd>
              Give a small business one place to manage products, customers,
              orders, and inventory.
            </dd>
            <dt>What I built</dt>
            <dd>
              The dashboard, stock checks, order cancellation, role permissions,
              activity history, and private CSV reports that run in the
              background.
            </dd>
            <dt>How I tested it</dt>
            <dd>
              20 PHP tests and four browser tests cover key workflows,
              permissions, report ownership, rollback, and two processes
              competing for the last item in SQLite. The full Laravel
              application runs locally; setup instructions are in the
              repository. The public preview includes a guide and video.
            </dd>
          </dl>
        </details>
      </div>
    </section>
  );
}
