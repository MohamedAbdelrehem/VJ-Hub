export const DEFAULT_JIRA_URL = "https://jira.vf-eg.internal.vodafone.com";

export const STATUS_CLASS = {
  Open: "p-open",
  Fixed: "p-fixed",
  Hold: "p-hold",
  Retest: "p-retest",
  Blocked: "p-blocked",
  "Out of scope": "p-scope",
  Question: "p-question",
};

export const ALL_STATUS = Object.keys(STATUS_CLASS);

export const SYSTEM_COLORS = {
  Tibco: "#2563eb",
  PE: "#7c3aed",
  USSD: "#059669",
  "Cash Tribe": "#d97706",
  Charging: "#db2777",
  QA: "#16a34a",
  PO: "#0891b2",
  Backend: "#4f46e5",
  Frontend: "#0284c7",
};

export const AVATAR_COLORS = [
  "#e60000",
  "#2563eb",
  "#7c3aed",
  "#059669",
  "#d97706",
  "#db2777",
  "#0891b2",
  "#4f46e5",
];

export const EMPTY_SESSION_TEXT = {
  title: "No session selected",
  subtitle: "Create a session to start tracking bugs and Jira data.",
  cta: "Create Session",
};
