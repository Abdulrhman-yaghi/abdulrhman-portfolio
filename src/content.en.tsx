import type { Content } from "./content";

const boxes = (n: number) => (n === 1 ? "1 box" : `${n} boxes`);

export const en: Content = {
  otherLanguage: { lang: "ar", dir: "rtl", href: "/ar/", label: "العربية" },
  skip: "Skip to content",
  navLabel: "Main navigation",
  nav: {
    services: "Services",
    work: "Work",
    about: "About",
    contact: "Contact",
  },
  sign: {
    title: "I build and fix web applications.",
    text: "I’m a backend developer in Amman, Jordan. I build new features, APIs, and admin dashboards. When something stops working, I find the cause and fix it.",
    project: "Tell me about your project",
    bug: "Something broken? Report a bug",
  },
  services: {
    title: "What I can help with",
    groups: [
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
    ],
  },
  work: {
    title: "Stockroom",
    summary:
      "An inventory dashboard that keeps orders, stock, and sales reports in sync. It’s a personal project, built with Laravel and Filament.",
    demo: "Explore the demo",
    source: "Source code",
    imageAlt:
      "Stockroom dashboard showing sales totals, a chart of recent sales, and the latest orders",
    caption: "The real application, with fictional demo data.",
    detailsTitle: "What I built and tested",
    details: [
      [
        "The goal",
        "Give a small business one place to manage products, customers, orders, and inventory.",
      ],
      [
        "What I built",
        "The dashboard, stock checks, order cancellation, role permissions, activity history, and private CSV reports that run in the background.",
      ],
      [
        "How I tested it",
        "20 PHP tests and four browser tests cover key workflows, permissions, report ownership, rollback, and two processes competing for the last item in SQLite. The full Laravel application runs locally; setup instructions are in the repository. The public preview includes a guide and video.",
      ],
    ],
  },
  shelf: {
    title: "Try to oversell it",
    text: "Two rules matter most in Stockroom: an order can’t take stock that isn’t there, and a cancelled order gives its stock back once. This is a small model of both.",
    statusLabel: "Shelf status",
    order: "Order a box",
    cancel: (id) => `Cancel order ${id}`,
    cancelAgain: (id) => `Cancel order ${id} again`,
    start: "Three boxes in stock. Try to sell a fourth.",
    refused: "Refused. The shelf is empty, so no order was created.",
    confirmed: (id, stock) => `Order ${id} confirmed. ${boxes(stock)} left.`,
    cancelled: (id, stock) =>
      `Order ${id} cancelled. Its box is back, so ${boxes(stock)} in stock.`,
    alreadyCancelled: (id, stock) =>
      `Order ${id} was already cancelled, so nothing goes back twice. Still ${boxes(stock)}.`,
  },
  about: {
    title: "Hi, I’m Abdulrhman.",
    paragraphs: [
      "I’m a backend developer based in Amman, Jordan. My strongest professional experience is in Laravel, with practical Django experience from my bootcamp work.",
      "I enjoy building features that are easy to follow, understanding how an existing system works, and finding the cause when something breaks.",
    ],
    hire: "Hire me for a project or discuss a volunteer opportunity",
    tools: [
      ["Most of my experience", "Laravel, PHP, and REST APIs"],
      [
        "I also work with",
        "Python, Django, JavaScript, SQL, PostgreSQL, and Git",
      ],
      ["Tools I’ve used", "Filament, Docker, and Laravel Passport"],
    ],
  },
  contact: {
    title: "What can I help with?",
    steps: [
      [
        "You tell me what you need",
        "A new project, a feature, or something that broke. A short message is enough.",
      ],
      [
        "I plan it, or trace it",
        "I map out what to build, or reproduce the issue and follow the code, configuration, and data.",
      ],
      ["You see it working", "I test the workflow before handing it over."],
    ],
    waysLabel: "Other ways to reach me",
    linkedin: "Message me on LinkedIn",
    copyEmail: "Copy my email address",
    emailStatusLabel: "Email copy status",
    emailCopied: "Email address copied.",
    emailFailed: (address) => (
      <>Copy wasn’t available. You can write to {address}.</>
    ),
    reasonsTitle: "I’d like to talk about",
    reasons: { project: "A project", bug: "A bug", hello: "Something else" },
    projectText:
      "Tell me what you want to build or improve, your timeline, and any budget you have in mind. Volunteer opportunities are welcome too.",
    helloText:
      "Have a question or an opportunity to share? Send me a message in your own words.",
    reportLabel: "Your bug report",
    reportHint:
      "Edit it here or in your email. Leave out passwords, access tokens, and private client data.",
    reportTemplate:
      "Application / website:\nExpected behavior:\nWhat happens instead:\nSteps to reproduce:\nRecent changes:\nDeadline:",
    reportSubject: "Bug report",
    emailReport: "Email this report",
    emailMe: "Email me",
    gmail: "Open in Gmail instead",
    reportNote:
      "Your report opens as a draft. Nothing is sent until you send it.",
    blankNote:
      "Your email opens as a blank draft. Nothing is sent until you send it.",
    copyReport: "Copy the report instead",
    reportStatusLabel: "Report copy status",
    reportCopied: "Bug report copied.",
    reportCopyFailed:
      "Copy wasn’t available. Select the text and copy it manually.",
  },
  backToTop: "Back to top",
};
