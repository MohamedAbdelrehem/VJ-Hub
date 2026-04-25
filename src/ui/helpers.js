import {
  ALL_STATUS,
  AVATAR_COLORS,
  STATUS_CLASS,
  SYSTEM_COLORS,
} from "../config.js";

export function memberLabel(member) {
  return typeof member === "object" ? member.label : member;
}

export function memberInitials(member) {
  const label = memberLabel(member) || "?";
  return label
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function hashColorSeed(text) {
  return [...(text || "")].reduce(
    (hash, char) => (hash << 5) - hash + char.charCodeAt(0),
    0,
  );
}

export function systemColor(system) {
  return SYSTEM_COLORS[system] || "#6b7280";
}

export function memberColor(member, team = []) {
  if (!member) {
    return "#9ca3af";
  }

  if (typeof member === "object") {
    return SYSTEM_COLORS[member.system] ||
      AVATAR_COLORS[Math.abs(hashColorSeed(member.label)) % AVATAR_COLORS.length];
  }

  const teamMember = team.find((item) => item.label === member);
  if (teamMember) {
    return memberColor(teamMember, team);
  }

  return AVATAR_COLORS[Math.abs(hashColorSeed(member)) % AVATAR_COLORS.length];
}

export function systemChip(system) {
  if (!system) {
    return `<span style="color:var(--text3);font-size:11px">-</span>`;
  }

  const color = systemColor(system);
  return `<span style="display:inline-flex;align-items:center;background:${color}15;color:${color};border:1px solid ${color}30;border-radius:4px;padding:2px 8px;font-size:10.5px;font-weight:600;white-space:nowrap">${system}</span>`;
}

export function statusPill(status, id, clickable = true) {
  const statusClass = STATUS_CLASS[status] || "p-open";
  if (!clickable) {
    return `<span class="pill ${statusClass}" style="pointer-events:none"><span class="dot" style="background:currentColor"></span>${status}</span>`;
  }

  const items = ALL_STATUS.map(
    (value) => `<div class="sdd-i" data-chg-status="${value}" data-bug-id="${id}">
      <span class="pill ${STATUS_CLASS[value]}" style="pointer-events:none;padding:2px 7px;font-size:10.5px"><span class="dot" style="background:currentColor"></span>${value}</span>
    </div>`,
  ).join("");

  return `<button class="pill ${statusClass}" data-dd-id="dd${id}"><span class="dot" style="background:currentColor"></span>${status}<div class="sdd" id="dd${id}">${items}</div></button>`;
}

export function priorityMarkup(priority) {
  if (!priority) {
    return `<span style="color:var(--text3)">-</span>`;
  }

  const code = priority === "High" ? "H" : priority === "Mid" ? "M" : "L";
  const icon = priority === "High" ? "^" : priority === "Mid" ? "#" : "v";
  return `<span class="pri ${code}">${icon} ${priority}</span>`;
}

export function assignMarkup(assignee, bugId, team) {
  const color = assignee
    ? memberColor(team.find((member) => memberLabel(member) === assignee) || assignee, team)
    : "#ccc";
  const initials = assignee ? memberInitials(assignee) : "?";
  const items = team
    .map(
      (member) => `<div class="sdd-i${memberLabel(member) === assignee ? " active" : ""}" data-chg-assign="${memberLabel(member).replace(/"/g, "&quot;")}" data-bug-id="${bugId}">
        <div class="mav" style="background:${memberColor(member, team)};margin-right:7px">${memberInitials(member)}</div>
        <div><div style="font-size:12px">${memberLabel(member).split("(")[0].trim()}</div>${member.system ? `<div style="font-size:10px;color:var(--text3)">${member.system}</div>` : ""}</div>
      </div>`,
    )
    .join("");

  return `<button class="asgn-btn" data-dd-id="ad${bugId}">
    <div class="mav" style="background:${color}">${initials}</div>
    <span>${assignee ? assignee.split("(")[0].trim() : "Unassigned"}</span>
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" style="margin-left:2px;opacity:.4"><path d="M1.5 3L4.5 6L7.5 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
    <div class="sdd" id="ad${bugId}" style="min-width:180px">${items}</div>
  </button>`;
}

export function editableCell(id, field, value, extraClass = "") {
  const isComment = field === "comment";
  const display = value
    ? `<span class="ec-val ${isComment ? "" : "ec-mono"}">${!isComment && value.length > 14 ? `${value.slice(0, 14)}...` : value}</span>`
    : `<span class="ec-empty">+ add</span>`;

  return `<div class="ec ${extraClass}" data-edit-cell data-bug-id="${id}" data-field="${field}" title="${value || ""}">
    ${display}
    ${value ? `<button class="cpb ec-cp" data-copy="${value.replace(/"/g, "&quot;")}">copy</button>` : ""}
  </div>`;
}
