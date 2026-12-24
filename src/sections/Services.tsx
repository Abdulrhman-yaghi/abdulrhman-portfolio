import "./Services.css";

const groups = [
  {
    id: "build",
    title: "Build something new",
    intro: "From a first version to a working product.",
    items: [
      [
        "Web applications",
        "Laravel applications with clear data models, business rules, user roles, and admin dashboards, like Stockroom.",
      ],
      [
        "APIs and integrations",
        "REST APIs with validation and authentication, ready for a web or mobile front end to use.",
      ],
      [
        "Features for existing apps",
        "New features added to an application you already have, written to fit the code that’s there.",
      ],
    ],
  },
  {
    id: "fix",
    title: "Fix what’s broken",
    intro: "You don’t need to know the cause.",
    items: [
      [
        "Application bugs",
        "Unexpected errors or a feature that stopped working. I reproduce the problem and trace it through the code.",
      ],
      [
        "Logins and API requests",
        "Failed requests, validation errors, login problems, and access issues between connected systems.",
      ],
      [
        "SQL and databases",
        "Incorrect results, failed queries, and data relationships that don’t behave as expected.",
      ],
      [
        "Queues and deployments",
        "Laravel jobs that fail, reminders that never run, and configuration issues after a deployment.",
      ],
    ],
  },
];

export function Services() {
  return (
    <section
      className="section services"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="wrap">
        <h2 id="services-title" className="visually-hidden">
          What I can help with
        </h2>
        {groups.map((group) => (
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
