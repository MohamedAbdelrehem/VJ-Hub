import { loadSessionsFromJira } from "../services/jira-read.js";
import { ensureActiveSession } from "../state/session-state.js";
import { state } from "../state/store.js";
import { el, openModal } from "../ui/dom.js";
import { renderShell } from "../ui/renderers.js";
import { bindEvents } from "./events.js";

export async function initializeApp() {
  state.sessions = await loadSessionsFromJira();
  ensureActiveSession();
  bindEvents();
  renderShell();
  openModal("ov-login");
  window.setTimeout(() => el("login-username").focus(), 300);
}
