import { useState } from "react";
import { profile } from "../config";
import type { Content } from "../content";
import type { ContactReason } from "../contact";
import "./Contact.css";

const reasons = ["project", "bug", "hello"] as const;
const mailto = `mailto:${profile.email}`;

/** Only bug reports carry a subject and body; other messages open blank. */
function draftLinks(report?: { subject: string; body: string }) {
  const gmail = new URLSearchParams({ view: "cm", fs: "1", to: profile.email });
  if (!report)
    return { email: mailto, gmail: `https://mail.google.com/mail/?${gmail}` };
  gmail.set("su", report.subject);
  gmail.set("body", report.body);
  // encodeURIComponent, because mail apps show URLSearchParams' "+" literally.
  return {
    email: `${mailto}?subject=${encodeURIComponent(report.subject)}&body=${encodeURIComponent(report.body)}`,
    gmail: `https://mail.google.com/mail/?${gmail}`,
  };
}

export function Contact({
  t,
  reason,
  setReason,
}: {
  t: Content["contact"];
  reason: ContactReason;
  setReason: (reason: ContactReason) => void;
}) {
  const [report, setReport] = useState(t.reportTemplate);
  const [emailStatus, setEmailStatus] = useState<"" | "copied" | "failed">("");
  const [reportStatus, setReportStatus] = useState("");
  const isBug = reason === "bug";
  const links = draftLinks(
    isBug ? { subject: t.reportSubject, body: report } : undefined,
  );
  const profiles = [
    [t.linkedin, profile.linkedin],
    ["GitHub", profile.github],
    ["Upwork", profile.upwork],
    ["Mostaqel", profile.mostaqel],
  ].filter(([, url]) => url);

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
      setReportStatus(t.reportCopied);
    } catch {
      setReportStatus(t.reportCopyFailed);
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
          <h2 id="contact-title">{t.title}</h2>
          <ol className="contact-steps">
            {t.steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <ul className="contact-ways" aria-label={t.waysLabel}>
            {profiles.map(([label, url]) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <button className="link-button" type="button" onClick={copyEmail}>
                {t.copyEmail}
              </button>
              <p role="status" aria-label={t.emailStatusLabel}>
                {emailStatus === "copied" && t.emailCopied}
                {emailStatus === "failed" &&
                  t.emailFailed(
                    <a href={mailto} dir="ltr">
                      {profile.email}
                    </a>,
                  )}
              </p>
            </li>
          </ul>
        </div>

        <div className="ticket">
          <fieldset>
            <legend>{t.reasonsTitle}</legend>
            {reasons.map((value) => (
              <label key={value}>
                <input
                  type="radio"
                  name="contact-reason"
                  value={value}
                  checked={reason === value}
                  onChange={() => setReason(value)}
                />
                {t.reasons[value]}
              </label>
            ))}
          </fieldset>

          {isBug ? (
            <div className="ticket-body">
              <label htmlFor="bug-report">{t.reportLabel}</label>
              <p id="bug-hint">{t.reportHint}</p>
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
              {reason === "project" ? t.projectText : t.helloText}
            </p>
          )}

          <div className="actions">
            <a className="button" href={links.email}>
              {isBug ? t.emailReport : t.emailMe}
            </a>
            <a href={links.gmail} target="_blank" rel="noreferrer">
              {t.gmail}
            </a>
          </div>
          <p className="ticket-note">{isBug ? t.reportNote : t.blankNote}</p>
          {isBug && (
            <>
              <button
                className="link-button"
                type="button"
                onClick={copyReport}
              >
                {t.copyReport}
              </button>
              <p role="status" aria-label={t.reportStatusLabel}>
                {reportStatus}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
