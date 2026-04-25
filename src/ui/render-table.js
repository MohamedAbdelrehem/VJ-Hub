import { EMPTY_SESSION_TEXT } from "../config.js";
import { getActiveBugs, getActiveSession, getActiveTeam } from "../state/session-state.js";
import { state } from "../state/store.js";
import { el } from "./dom.js";
import {
  assignMarkup,
  editableCell,
  priorityMarkup,
  statusPill,
  systemChip,
} from "./helpers.js";

function filteredBugs() {
  const bugs = getActiveBugs();
  const query = (el("q")?.value || "").toLowerCase();

  return bugs.filter((bug) => {
    if (state.view !== "all" && bug.status.toLowerCase() !== state.view) {
      return false;
    }

    if (state.asgFilter && bug.assign !== state.asgFilter) {
      return false;
    }

    if (!query) {
      return true;
    }

    return [bug.title, bug.msisdn, bug.corr, bug.jira, bug.system]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query));
  });
}

function renderEmptyState() {
  const session = getActiveSession();
  const title = session ? "This session has no bugs yet" : EMPTY_SESSION_TEXT.title;
  const subtitle = session
    ? "Use Add Bug to create the first tracked issue for this session."
    : EMPTY_SESSION_TEXT.subtitle;
  const cta = session ? "Add Bug" : EMPTY_SESSION_TEXT.cta;
  const target = session ? "ov-bug" : "ov-sess";

  return `<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:24px">
    <div style="max-width:360px;text-align:center;display:flex;flex-direction:column;gap:10px">
      <div style="font-family:'Syne',sans-serif;font-size:18px;font-weight:700">${title}</div>
      <div style="font-size:12px;color:var(--text3);line-height:1.6">${subtitle}</div>
      <div>
        <button class="btn btn-p" data-open-modal="${target}">${cta}</button>
      </div>
    </div>
  </div>`;
}

export function renderStats() {
  const bugs = getActiveBugs();
  const count = (status) => bugs.filter((bug) => bug.status === status).length;

  el("c-all").textContent = bugs.length;
  el("c-open").textContent = count("Open");
  el("c-blocked").textContent = count("Blocked");
  el("c-retest").textContent = count("Retest");
  el("c-hold").textContent = count("Hold");
  el("s-total").textContent = bugs.length;
  el("s-open").textContent = count("Open");
  el("s-blocked").textContent = count("Blocked");
  el("s-retest").textContent = count("Retest");
  el("s-hold").textContent = count("Hold");
  el("s-fixed").textContent = count("Fixed");
}

export function renderTable() {
  const session = getActiveSession();
  const team = getActiveTeam();
  const visibleBugs = filteredBugs();

  if (!session || session.bugs.length === 0) {
    el("tb").innerHTML = renderEmptyState();
    renderStats();
    return;
  }

  el("tb").innerHTML = `<table>
    <thead>
      <tr>
        <th class="tc"><input id="chkall" type="checkbox"></th>
        <th class="tn">#</th>
        <th>Issue</th>
        <th>Status</th>
        <th>Priority</th>
        <th>System</th>
        <th>Assignee</th>
        <th>MSISDN</th>
        <th>Correlation</th>
        <th>TX</th>
        <th>Notes</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      ${visibleBugs
        .map(
          (bug) => `<tr data-bug-id="${bug.id}" class="${state.detId === bug.id ? "sel" : ""}">
            <td class="tc"><input type="checkbox" data-bug-id="${bug.id}" ${state.sel.has(bug.id) ? "checked" : ""}></td>
            <td class="tn">${bug.id}</td>
            <td><div class="bname">${bug.title}</div><div class="bkey">${bug.jira}</div></td>
            <td>${statusPill(bug.status, bug.id, true)}</td>
            <td>${priorityMarkup(bug.priority)}</td>
            <td>${systemChip(bug.system)}</td>
            <td>${assignMarkup(bug.assign, bug.id, team)}</td>
            <td>${editableCell(bug.id, "msisdn", bug.msisdn)}</td>
            <td>${editableCell(bug.id, "corr", bug.corr)}</td>
            <td>${editableCell(bug.id, "tx", bug.tx)}</td>
            <td>${editableCell(bug.id, "comment", bug.comment, "cmt-cell")}</td>
            <td><span class="ts">${bug.date}</span></td>
          </tr>`,
        )
        .join("")}
    </tbody>
  </table>`;

  renderStats();
}
