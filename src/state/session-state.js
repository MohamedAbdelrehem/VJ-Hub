import { state } from "./store.js";

export function getActiveSession() {
  return state.sessions.find((session) => session.id === state.activeId) || null;
}

export function getActiveBugs() {
  return getActiveSession()?.bugs || [];
}

export function getActiveTeam() {
  return getActiveSession()?.team || [];
}

export function findActiveBug(id) {
  return getActiveBugs().find((bug) => bug.id === id) || null;
}

export function setActiveSession(id) {
  state.activeId = id;
  state.sel.clear();
  state.view = "all";
  state.asgFilter = null;
  state.detId = null;
}

export function ensureActiveSession() {
  if (!state.activeId && state.sessions.length > 0) {
    state.activeId = state.sessions[0].id;
  }
}

export function nextSessionId() {
  return state.sessions.length
    ? Math.max(...state.sessions.map((session) => session.id)) + 1
    : 1;
}

export function nextBugId(session = getActiveSession()) {
  if (!session || session.bugs.length === 0) {
    return 1;
  }

  return Math.max(...session.bugs.map((bug) => bug.id)) + 1;
}

export function addSession(session) {
  state.sessions.push(session);
  if (!state.activeId) {
    state.activeId = session.id;
  }
}

export function addBugToActiveSession(bug) {
  const session = getActiveSession();
  if (!session) {
    return null;
  }

  session.bugs.push(bug);
  return bug;
}

export function updateActiveBug(id, patch) {
  const bug = findActiveBug(id);
  if (!bug) {
    return null;
  }

  Object.assign(bug, patch);
  return bug;
}
