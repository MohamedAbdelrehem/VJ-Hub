import { EMPTY_SESSION_TEXT } from "../config.js";
import { getActiveBugs, getActiveSession, getActiveTeam } from "../state/session-state.js";
import { state } from "../state/store.js";
import { el } from "./dom.js";
import { memberColor, memberInitials, memberLabel } from "./helpers.js";
import { renderDraftMembers } from "./render-modals.js";
import { closeDetail } from "./render-detail.js";
import { renderTable } from "./render-table.js";

export function renderCurrentUser() {
  const avatar = el("me-av");
  const jiraDot = el("jira-dot");
  const display = state.me.displayName || state.me.name || "?";
  const initials = display
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  avatar.textContent = initials || "?";
  avatar.title = state.me.username
    ? `${display} (${state.me.username})`
    : "Settings";
  jiraDot.style.background = state.jiraOk ? "#4ade80" : "#fbbf24";
  jiraDot.title = state.jiraOk ? "Connected" : "Not connected";
}

export function renderJiraBanner(message) {
  const dot = el("jira-banner-dot");
  const text = el("jira-banner-txt");

  dot.style.background = state.jiraOk ? "var(--fixed)" : "var(--text3)";
  text.textContent = message ||
    (state.jiraOk
      ? `Connected as ${state.me.username} @ ${state.me.jiraUrl}`
      : "Not connected");
}

export function updateBulkBar() {
  const bar = el("bulk");
  el("bcnt").textContent = `${state.sel.size} selected`;

  if (state.sel.size > 0) {
    bar.classList.add("show");
    return;
  }

  bar.classList.remove("show");
}

export function closeOpenDropdown() {
  if (state.openDD) {
    state.openDD.classList.remove("open");
    state.openDD = null;
  }
}

export function toggleDropdown(event, dropdownId) {
  event.stopPropagation();
  const dropdown = el(dropdownId);

  if (!dropdown) {
    return;
  }

  if (state.openDD && state.openDD !== dropdown) {
    state.openDD.classList.remove("open");
  }

  dropdown.classList.toggle("open");
  state.openDD = dropdown.classList.contains("open") ? dropdown : null;
}

function renderSessionDropdown() {
  el("sess-dd-list").innerHTML = state.sessions
    .map(
      (session) => `<div class="sdd-i" data-sess-id="${session.id}">
        <div>
          <div style="font-size:12px">${session.name}</div>
          <div style="font-size:10px;color:var(--text3)">${session.key || "-"} · ${session.sprint || "-"}</div>
        </div>
      </div>`,
    )
    .join("");
}

function renderSessionSidebar() {
  el("sess-list").innerHTML = state.sessions
    .map(
      (session) => `<div class="si${session.id === state.activeId ? " on" : ""}" data-sess-id="${session.id}">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x=".5" y=".5" width="12" height="12" rx="2" stroke="currentColor"/></svg>
        <span>${session.name}</span>
        <span class="scnt">${session.bugs.length}</span>
      </div>`,
    )
    .join("");
}

function renderTeamSidebar() {
  const bugs = getActiveBugs();
  const team = getActiveTeam();

  el("team-sec").innerHTML =
    `<div class="s-lbl">Team</div>` +
    team
      .map((member) => {
        const label = memberLabel(member);
        const count = bugs.filter((bug) => bug.assign === label).length;
        return `<div class="si${state.asgFilter === label ? " on" : ""}" data-asg-filter="${label}">
          <div class="mav" style="background:${memberColor(member, team)}">${memberInitials(member)}</div>
          <span>${label.split("(")[0].trim()}</span>
          <span class="scnt">${count}</span>
        </div>`;
      })
      .join("");
}

function renderTopbarTeam() {
  const team = getActiveTeam();
  el("tb-team").innerHTML = team
    .map(
      (member) => `<div class="mav" style="background:${memberColor(member, team)}" title="${memberLabel(member)}">${memberInitials(member)}</div>`,
    )
    .join("");
}

function renderAssignDropdowns() {
  const options =
    `<option value="">- Unassigned -</option>` +
    getActiveTeam()
      .map(
        (member) => `<option value="${memberLabel(member)}">${memberLabel(member)}</option>`,
      )
      .join("");

  ["f-assign", "d-as"].forEach((id) => {
    const select = el(id);
    if (select) {
      select.innerHTML = options;
    }
  });
}

export function renderShell() {
  const session = getActiveSession();

  el("tb-sess-name").textContent = session
    ? `${session.name} - ${session.sprint || "-"}`
    : "No active session";
  el("tb-title").textContent = session ? session.name : EMPTY_SESSION_TEXT.title;
  el("tb-sub").textContent = session
    ? `${session.key || "-"} · ${session.sprint || "-"}`
    : EMPTY_SESSION_TEXT.subtitle;
  el("bug-sub").textContent = session
    ? "Creates a local bug draft for the active session."
    : "Create a session before adding bugs.";

  renderSessionDropdown();
  renderSessionSidebar();
  renderTeamSidebar();
  renderTopbarTeam();
  renderAssignDropdowns();
  renderDraftMembers();
  renderCurrentUser();
  renderJiraBanner();
  renderTable();
  updateBulkBar();

  if (!session) {
    closeDetail();
  }
}
