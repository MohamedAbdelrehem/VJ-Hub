import { state } from "./store.js";

export function setCurrentUser(payload) {
  state.me = {
    ...state.me,
    ...payload,
  };
}

export function setJiraConnected({ jiraUrl, basicToken }) {
  state.me.jiraUrl = jiraUrl;
  state.me.basicToken = basicToken;
  state.jiraOk = true;
}

export function setJiraDisconnected() {
  state.jiraOk = false;
}
