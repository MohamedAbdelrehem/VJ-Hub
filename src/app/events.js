import { DEFAULT_JIRA_URL } from "../config.js";
import { loginWithPassword, testJiraConnection } from "../services/jira-auth.js";
import {
  addBugToActiveSession,
  addSession,
  getActiveBugs,
  getActiveSession,
  nextBugId,
  nextSessionId,
  setActiveSession,
  updateActiveBug,
} from "../state/session-state.js";
import { state } from "../state/store.js";
import {
  setCurrentUser,
  setJiraConnected,
  setJiraDisconnected,
} from "../state/user-state.js";
import { closeModal, closeModals, el, openModal } from "../ui/dom.js";
import {
  closeDetail,
  closeOpenDropdown,
  openDetail,
  renderCurrentUser,
  renderDraftMembers,
  renderJiraBanner,
  renderPreview,
  renderShell,
  toggleDropdown,
  updateBulkBar,
} from "../ui/renderers.js";

function copyToClipboard(event, value) {
  event.stopPropagation();
  navigator.clipboard.writeText(value).catch(() => {});
  const button = event.target.closest("[data-copy]") || event.target;
  const original = button.textContent;
  button.textContent = "ok";
  window.setTimeout(() => {
    button.textContent = original;
  }, 900);
}

function startInlineEdit(cell, bugId, field, onSave) {
  const bug = getActiveBugs().find((item) => item.id === bugId);
  if (!bug) {
    return;
  }

  const input = document.createElement("input");
  input.className = `ec-input${field === "comment" ? "" : " ec-mono"}`;
  input.value = bug[field] || "";
  input.placeholder = field === "comment" ? "Add note..." : "Value...";
  cell.innerHTML = "";
  cell.appendChild(input);

  input.addEventListener("blur", () => onSave(bugId, field, input.value));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === "Escape") {
      input.blur();
    }
  });

  input.focus();
  input.select();
}

function resetBugForm() {
  ["f-title", "f-msisdn", "f-corr", "f-tx", "f-notes"].forEach((id) => {
    el(id).value = "";
  });
  el("f-status").value = "Open";
  el("f-priority").value = "";
  el("f-system").value = "";
  el("f-assign").value = "";
  renderPreview();
}

function currentDateLabel() {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
}

function switchSession(id) {
  setActiveSession(id);
  closeOpenDropdown();
  renderShell();
}

function setView(element, value) {
  state.view = value;
  state.asgFilter = null;
  document.querySelectorAll(".si[data-view]").forEach((item) => {
    item.classList.toggle("on", item.dataset.view === value);
  });
  document.querySelectorAll("#team-sec .si").forEach((item) => {
    item.classList.remove("on");
  });
  renderShell();
}

function setViewByName(value) {
  state.view = value;
  state.asgFilter = null;
  document.querySelectorAll(".si[data-view]").forEach((item) => {
    item.classList.toggle("on", item.dataset.view === value);
  });
  document.querySelectorAll("#team-sec .si").forEach((item) => {
    item.classList.remove("on");
  });
  renderShell();
}

function setAssigneeFilter(element, value) {
  state.asgFilter = state.asgFilter === value ? null : value;
  document.querySelectorAll("#team-sec .si").forEach((item) => {
    item.classList.remove("on");
  });
  if (state.asgFilter) {
    element.classList.add("on");
  }
  renderShell();
}

function sortBy(element, value) {
  const bugs = getActiveBugs();
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("on"));
  element.classList.add("on");

  if (value === "high") {
    bugs.sort((a, b) => (a.priority === "High" ? 0 : 1) - (b.priority === "High" ? 0 : 1));
  } else if (value === "mid") {
    bugs.sort((a, b) => (a.priority === "Mid" ? 0 : 1) - (b.priority === "Mid" ? 0 : 1));
  } else {
    bugs.sort((a, b) => a.id - b.id);
  }

  renderShell();
}

function toggleSelection(id) {
  if (state.sel.has(id)) {
    state.sel.delete(id);
  } else {
    state.sel.add(id);
  }
  updateBulkBar();
  renderShell();
}

function toggleAll(checked) {
  getActiveBugs().forEach((bug) => {
    if (checked) {
      state.sel.add(bug.id);
      return;
    }
    state.sel.delete(bug.id);
  });
  updateBulkBar();
  renderShell();
}

function clearSelection() {
  state.sel.clear();
  updateBulkBar();
  renderShell();
}

function bulkSet(status) {
  state.sel.forEach((id) => {
    updateActiveBug(id, { status });
  });
  clearSelection();
}

function changeStatus(event, id, status) {
  event.stopPropagation();
  updateActiveBug(id, { status });
  closeOpenDropdown();
  renderShell();
  if (state.detId === id) {
    openDetail(id);
  }
}

function changeAssigneeRow(event, id, assign) {
  event.stopPropagation();
  updateActiveBug(id, { assign });
  closeOpenDropdown();
  renderShell();
  if (state.detId === id) {
    openDetail(id);
  }
}

function saveInlineCell(id, field, value) {
  updateActiveBug(id, { [field]: value.trim() });
  renderShell();
  if (state.detId === id) {
    openDetail(id);
  }
}

function openNewSession() {
  state.nsMems = [];
  ["ns-name", "ns-key", "ns-sprint", "ns-mem-name"].forEach((id) => {
    el(id).value = "";
  });
  el("ns-mem-sys").value = "";
  renderDraftMembers();
  openModal("ov-sess");
  closeOpenDropdown();
}

function addMemberDraft() {
  const name = el("ns-mem-name").value.trim();
  const system = el("ns-mem-sys").value;
  if (!name) {
    el("ns-mem-name").focus();
    return;
  }

  const label = system ? `${name} (${system})` : name;
  state.nsMems.push({ label, system });
  el("ns-mem-name").value = "";
  el("ns-mem-sys").value = "";
  renderDraftMembers();
  el("ns-mem-name").focus();
}

function createSession() {
  const name = el("ns-name").value.trim();
  if (!name) {
    el("ns-name").focus();
    return;
  }

  addSession({
    id: nextSessionId(),
    name,
    key: el("ns-key").value.trim() || "-",
    sprint: el("ns-sprint").value.trim() || "-",
    team: [...state.nsMems],
    bugs: [],
  });

  closeModal("ov-sess");
  renderShell();
}

function openJiraConfig() {
  el("jira-url").value = state.me.jiraUrl || DEFAULT_JIRA_URL;
  el("jira-username").value = state.me.username || "";
  el("jira-password").value = "";
  renderJiraBanner();
  openModal("ov-jira");
}

async function testJira() {
  const jiraUrl = el("jira-url").value.trim();
  const username = el("jira-username").value.trim();
  const password = el("jira-password").value;
  const dot = el("jira-banner-dot");
  const text = el("jira-banner-txt");

  dot.style.background = "var(--retest)";
  text.textContent = "Testing connection...";

  if (!jiraUrl || !username || !password) {
    dot.style.background = "var(--blocked)";
    text.textContent = "Fill in all fields first.";
    return;
  }

  try {
    const result = await testJiraConnection({ jiraUrl, username, password });
    text.textContent = `Connected as ${result.profile.displayName || username}`;
    dot.style.background = "var(--fixed)";
  } catch (error) {
    dot.style.background = "var(--blocked)";
    text.textContent = error.message.includes("fetch")
      ? "Cannot reach Jira. Check VPN or network."
      : error.message;
  }
}

function saveJiraSettings() {
  const jiraUrl = el("jira-url").value.trim();
  const username = el("jira-username").value.trim();
  const password = el("jira-password").value;

  if (!jiraUrl || !username || !password) {
    renderJiraBanner("Please fill in all fields.");
    el("jira-banner-dot").style.background = "var(--blocked)";
    return;
  }

  setCurrentUser({
    jiraUrl,
    username,
    basicToken: btoa(`${username}:${password}`),
  });
  setJiraDisconnected();
  closeModal("ov-jira");
  renderShell();
}

async function doLogin() {
  const username = el("login-username").value.trim();
  const password = el("login-password").value;
  const errorEl = el("login-error");
  const button = el("login-btn");

  if (!username || !password) {
    errorEl.textContent = "Please enter your Jira username and password.";
    return;
  }

  button.disabled = true;
  errorEl.textContent = "";

  try {
    const result = await loginWithPassword({ username, password });
    setCurrentUser({
      name: result.profile.displayName || username,
      displayName: result.profile.displayName || username,
      username,
      jiraUrl: result.jiraUrl,
    });
    setJiraConnected({
      jiraUrl: result.jiraUrl,
      basicToken: result.basicToken,
    });
    closeModal("ov-login");
    renderCurrentUser();
    renderShell();
  } catch (error) {
    setJiraDisconnected();
    errorEl.textContent = error.message.includes("fetch")
      ? "Cannot reach Jira. Check VPN or network."
      : "Login failed. Check your credentials.";
  } finally {
    button.disabled = false;
  }
}

function submitBug() {
  const session = getActiveSession();
  if (!session) {
    openNewSession();
    return;
  }

  const title = el("f-title").value.trim();
  if (!title) {
    el("f-title").focus();
    return;
  }

  const bugId = nextBugId(session);
  const bug = {
    id: bugId,
    title,
    jira: `LOCAL-${bugId}`,
    status: el("f-status").value,
    priority: el("f-priority").value,
    system: el("f-system").value,
    msisdn: el("f-msisdn").value.trim(),
    corr: el("f-corr").value.trim(),
    tx: el("f-tx").value.trim(),
    assign: el("f-assign").value,
    date: currentDateLabel(),
    comment: el("f-notes").value.trim(),
  };

  addBugToActiveSession(bug);
  closeModal("ov-bug");
  resetBugForm();
  renderShell();
}

export function bindEvents() {
  document.addEventListener("click", (event) => {
    if (state.openDD && !state.openDD.contains(event.target)) {
      closeOpenDropdown();
    }
  });

  document.addEventListener("keydown", (event) => {
    const tagName = document.activeElement?.tagName;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tagName)) {
      return;
    }

    if (event.key === "n") {
      if (!getActiveSession()) {
        openNewSession();
        return;
      }
      openModal("ov-bug");
      window.setTimeout(() => el("f-title").focus(), 100);
    }

    if (event.key === "Escape") {
      closeModals();
      closeDetail();
    }
  });

  el("sess-pill").addEventListener("click", (event) => toggleDropdown(event, "sess-dd"));
  el("jira-dot").addEventListener("click", openJiraConfig);
  el("me-av").addEventListener("click", openJiraConfig);
  el("btn-new-sess-top").addEventListener("click", openNewSession);
  el("btn-new-sess-sidebar").addEventListener("click", openNewSession);

  el("sess-dd").addEventListener("click", (event) => event.stopPropagation());
  el("sess-dd-list").addEventListener("mousedown", (event) => {
    const item = event.target.closest("[data-sess-id]");
    if (!item) {
      return;
    }
    switchSession(Number(item.dataset.sessId));
    closeOpenDropdown();
  });
  el("sess-dd-new").addEventListener("mousedown", openNewSession);

  el("sidebar").addEventListener("click", (event) => {
    const viewItem = event.target.closest(".si[data-view]");
    if (viewItem) {
      setView(viewItem, viewItem.dataset.view);
      return;
    }

    const assignItem = event.target.closest("#team-sec .si[data-asg-filter]");
    if (assignItem) {
      setAssigneeFilter(assignItem, assignItem.dataset.asgFilter);
      return;
    }

    const sessionItem = event.target.closest("#sess-list .si[data-sess-id]");
    if (sessionItem) {
      switchSession(Number(sessionItem.dataset.sessId));
    }
  });

  el("q").addEventListener("input", renderShell);
  el("sort-all").addEventListener("click", function onClick() {
    sortBy(this, "none");
  });
  el("sort-high").addEventListener("click", function onClick() {
    sortBy(this, "high");
  });
  el("sort-mid").addEventListener("click", function onClick() {
    sortBy(this, "mid");
  });
  el("btn-add-bug").addEventListener("click", () => {
    if (!getActiveSession()) {
      openNewSession();
      return;
    }
    openModal("ov-bug");
  });

  el("stats").addEventListener("click", (event) => {
    const statEl = event.target.closest("[data-stat-view]");
    if (statEl) {
      setViewByName(statEl.dataset.statView);
    }
  });

  el("bulk-fixed").addEventListener("click", () => bulkSet("Fixed"));
  el("bulk-retest").addEventListener("click", () => bulkSet("Retest"));
  el("bulk-blocked").addEventListener("click", () => bulkSet("Blocked"));
  el("bulk-clear").addEventListener("click", clearSelection);

  el("dp-close").addEventListener("click", closeDetail);
  el("d-as").addEventListener("change", function onChange() {
    if (!state.detId) {
      return;
    }
    updateActiveBug(state.detId, { assign: this.value });
    openDetail(state.detId);
    renderShell();
  });
  el("dp").addEventListener("click", (event) => {
    const copyButton = event.target.closest("[data-copy]");
    if (copyButton) {
      copyToClipboard(event, copyButton.dataset.copy);
      return;
    }

    const jiraTag = event.target.closest("[data-jira-key]");
    if (jiraTag && state.me.jiraUrl) {
      window.open(`${state.me.jiraUrl}/browse/${jiraTag.dataset.jiraKey}`, "_blank");
    }
  });

  el("ov-sess").addEventListener("click", (event) => {
    if (event.target === el("ov-sess")) {
      closeModal("ov-sess");
    }
  });
  el("ns-close").addEventListener("click", () => closeModal("ov-sess"));
  el("ns-cancel").addEventListener("click", () => closeModal("ov-sess"));
  el("ns-create").addEventListener("click", createSession);
  el("ns-add-mem").addEventListener("click", addMemberDraft);
  el("ns-mem-name").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addMemberDraft();
    }
  });
  el("ns-team-list").addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-mem]");
    if (!removeButton) {
      return;
    }
    state.nsMems.splice(Number(removeButton.dataset.removeMem), 1);
    renderDraftMembers();
  });

  el("ov-bug").addEventListener("click", (event) => {
    if (event.target === el("ov-bug")) {
      closeModal("ov-bug");
    }
  });
  el("bug-close").addEventListener("click", () => closeModal("ov-bug"));
  el("bug-cancel").addEventListener("click", () => closeModal("ov-bug"));
  el("submit-btn").addEventListener("click", submitBug);
  ["f-title", "f-msisdn", "f-corr", "f-tx", "f-notes"].forEach((id) => {
    el(id).addEventListener("input", renderPreview);
  });
  ["f-status", "f-priority", "f-system", "f-assign"].forEach((id) => {
    el(id).addEventListener("change", renderPreview);
  });

  el("login-username").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      el("login-password").focus();
    }
  });
  el("login-password").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      doLogin();
    }
  });
  el("login-btn").addEventListener("click", doLogin);

  el("ov-jira").addEventListener("click", (event) => {
    if (event.target === el("ov-jira")) {
      closeModal("ov-jira");
    }
  });
  el("jira-close").addEventListener("click", () => closeModal("ov-jira"));
  el("btn-test-jira").addEventListener("click", testJira);
  el("btn-save-jira").addEventListener("click", saveJiraSettings);

  const tableRoot = el("tb");
  tableRoot.addEventListener("click", (event) => {
    const openModalButton = event.target.closest("[data-open-modal]");
    if (openModalButton) {
      openModal(openModalButton.dataset.openModal);
      return;
    }

    const editCell = event.target.closest("[data-edit-cell]");
    if (editCell) {
      event.stopPropagation();
      startInlineEdit(
        editCell,
        Number(editCell.dataset.bugId),
        editCell.dataset.field,
        saveInlineCell,
      );
      return;
    }

    const dropdownButton = event.target.closest("[data-dd-id]");
    if (dropdownButton) {
      event.stopPropagation();
      toggleDropdown(event, dropdownButton.dataset.ddId);
      return;
    }

    const row = event.target.closest("tr[data-bug-id]");
    if (row) {
      openDetail(Number(row.dataset.bugId));
    }
  });

  tableRoot.addEventListener("mousedown", (event) => {
    const statusItem = event.target.closest("[data-chg-status]");
    if (statusItem) {
      changeStatus(event, Number(statusItem.dataset.bugId), statusItem.dataset.chgStatus);
      return;
    }

    const assignItem = event.target.closest("[data-chg-assign]");
    if (assignItem) {
      changeAssigneeRow(
        event,
        Number(assignItem.dataset.bugId),
        assignItem.dataset.chgAssign,
      );
      return;
    }

    const copyButton = event.target.closest("[data-copy]");
    if (copyButton) {
      copyToClipboard(event, copyButton.dataset.copy);
    }
  });

  tableRoot.addEventListener("change", (event) => {
    const selectAll = event.target.closest("#chkall");
    if (selectAll) {
      toggleAll(selectAll.checked);
      return;
    }

    const checkbox = event.target.closest("input[type=checkbox][data-bug-id]");
    if (checkbox) {
      toggleSelection(Number(checkbox.dataset.bugId));
    }
  });

  resetBugForm();
}
