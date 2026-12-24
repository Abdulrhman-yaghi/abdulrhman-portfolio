import { useState } from "react";
import { profile } from "../config";
import type { ContactReason } from "../contact";
import "./Contact.css";

const template =
  "Application / website:\nExpected behavior:\nWhat happens instead:\nSteps to reproduce:\nRecent changes:\nDeadline:";
const reasons = [
  ["project", "A project"],
  ["bug", "A bug"],
  ["hello", "Something else"],
] as const;
const profiles = [
  ["Message me on LinkedIn", profile.linkedin],
  ["GitHub", profile.github],
  ["Upwork", profile.upwork],
  ["Mostaqel", profile.mostaqel],
].filter(([, url]) => url);
const mailto = `mailto:${profile.email}`;

/** Only bug reports carry a subject and body; other messages open blank. */
function draftLinks(report?: string) {
  const gmail = new URLSearchParams({ view: "cm", fs: "1", to: profile.email });
  if (report === undefined)
    return { email: mailto, gmail: `https://mail.google.com/mail/?${gmail}` };
  gmail.set("su", "Bug report");
  gmail.set("body", report);
  // encodeURIComponent, because mail apps show URLSearchParams' "+" literally.
  return {
    email: `${mailto}?subject=${encodeURIComponent("Bug report")}&body=${encodeURIComponent(report)}`,
    gmail: `https://mail.google.com/mail/?${gmail}`,
  };
}

export function Contact({
  reason,
  setReason,
}: {
  reason: ContactReason;
  setReason: (reason: ContactReason) => void;
}) {
  const [report, setReport] = useState(template);
  const [emailStatus, setEmailStatus] = useState<"" | "copied" | "failed">("");
  const [reportStatus, setReportStatus] = useState("");
  const isBug = reason === "bug";
  const links = draftLinks(isBug ? report : undefined);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailStatus("copied");
    } catch {
      setEmailStatus("failed");
    }
  }
  async function copyReport() {
    try {
      await navigator.clipboard.writeText(report);
      setReportStatus("Bug report copied.");
    } catch {
      setReportStatus(
        "Copy wasn’t available. Select the text and copy it manually.",
      );
    }
  }

  return (
    <section
      className="section contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap contact-row">
        <div>
          <h2 id="contact-title">What can I help with?</h2>
          <ol className="contact-steps">
            <li>
              <h3>You tell me what you need</h3>
              <p>
                A new project, a feature, or something that broke. A short
                message is enough.
              </p>
            </li>
            <li>
              <h3>I plan it, or trace it</h3>
              <p>
                I map out what to build, or reproduce the issue and follow the
                code, configuration, and data.
              </p>
            </li>
            <li>
              <h3>You see it working</h3>
              <p>I test the workflow before handing it over.</p>
            </li>
          </ol>
          <ul className="contact-ways" aria-label="Other ways to reach me">
            {profiles.map(([label, url]) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <button className="link-button" type="button" onClick={copyEmail}>
                Copy my email address
              </button>
              <p role="status" aria-label="Email copy status">
                {emailStatus === "copied" && "Email address copied."}
                {emailStatus === "failed" && (
                  <>
                    Copy wasn’t available. You can write to{" "}
                    <a href={mailto}>{profile.email}</a>.
                  </>
                )}
              </p>
            </li>
          </ul>
        </div>

        <div className="ticket">
          <fieldset>
            <legend>I’d like to talk about</legend>
            {reasons.map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="contact-reason"
                  value={value}
                  checked={reason === value}
                  onChange={() => setReason(value)}
                />
                {label}
              </label>
            ))}
          </fieldset>

          {isBug ? (
            <div className="ticket-body">
              <label htmlFor="bug-report">Your bug report</label>
              <p id="bug-hint">
                Edit it here or in your email. Leave out passwords, access
                tokens, and private client data.
              </p>
              <textarea
                id="bug-report"
                aria-describedby="bug-hint"
                value={report}
                onChange={(event) => setReport(event.target.value)}
                spellCheck
                rows={8}
              />
            </div>
          ) : (
            <p className="ticket-body">
              {reason === "project"
                ? "Tell me what you want to build or improve, your timeline, and any budget you have in mind. Volunteer opportunities are welcome too."
                : "Have a question or an opportunity to share? Send me a message in your own words."}
            </p>
          )}

          <div className="actions">
            <a className="button" href={links.email}>
              {isBug ? "Email this report" : "Email me"}
            </a>
            <a href={links.gmail} target="_blank" rel="noreferrer">
              Open in Gmail instead
            </a>
          </div>
          <p className="ticket-note">
            {isBug
              ? "Your report opens as a draft. Nothing is sent until you send it."
              : "Your email opens as a blank draft. Nothing is sent until you send it."}
          </p>
          {isBug && (
            <>
              <button
                className="link-button"
                type="button"
                onClick={copyReport}
              >
                Copy the report instead
              </button>
              <p role="status" aria-label="Report copy status">
                {reportStatus}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
