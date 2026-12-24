export type ContactReason = "project" | "bug" | "hello";
/** Returns a click handler that picks the ticket's reason before jumping to it. */
export type GoToContact = (reason: ContactReason) => () => void;
