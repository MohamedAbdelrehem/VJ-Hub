import { DEFAULT_JIRA_URL } from "../config.js";

export const state = {
  me: {
    name: "",
    displayName: "",
    username: "",
    role: "",
    system: "",
    jiraUrl: DEFAULT_JIRA_URL,
    basicToken: "",
  },
  jiraOk: false,
  sessions: [],
  activeId: null,
  sel: new Set(),
  view: "all",
  asgFilter: null,
  openDD: null,
  detId: null,
  nsMems: [],
};
