import { state } from "../state/store.js";
import { getActiveSession } from "../state/session-state.js";
import { el } from "./dom.js";
import { memberColor, memberInitials } from "./helpers.js";

export function renderDraftMembers() {
  el("ns-team-list").innerHTML = state.nsMems
    .map(
      (member, index) => `<div class="tag-pill">
        <div class="mav" style="background:${memberColor(member, state.nsMems)};width:16px;height:16px;font-size:7px">${memberInitials(member)}</div>
        <span>${member.label}</span>
        ${member.system ? `<span style="font-size:9.5px;color:var(--text3)">${member.system}</span>` : ""}
        <button class="rm-mem" data-remove-mem="${index}" style="background:none;border:none;color:var(--text3);cursor:pointer;font-size:14px;line-height:1;padding:0 0 0 2px">x</button>
      </div>`,
    )
    .join("");
}

export function renderPreview() {
  const title = el("f-title").value;
  const status = el("f-status").value;
  const priority = el("f-priority").value;
  const system = el("f-system").value;
  const assignee = el("f-assign").value;
  const msisdn = el("f-msisdn").value;
  const corr = el("f-corr").value;
  const tx = el("f-tx").value;
  const notes = el("f-notes").value;
  const session = getActiveSession();

  if (!title && !msisdn && !corr) {
    el("prev").innerHTML =
      `<span style="color:var(--text3)">Fill in fields above to preview...</span>`;
    return;
  }

  el("prev").innerHTML = `<span class="lb">Summary:</span> ${title || "-"}
<span class="lb">Status:</span> ${status || "-"}
<span class="lb">Priority:</span> ${priority || "-"}
<span class="lb">System:</span> ${system || "-"}
<span class="lb">Assign To:</span> ${assignee || "-"}
<span class="lb">MSISDN:</span> ${msisdn || "-"}
<span class="lb">Correlation ID:</span> ${corr || "-"}
<span class="lb">TX:</span> ${tx || "-"}
<span class="lb">Session:</span> ${session ? `${session.name} · ${session.sprint}` : "-"}
<span class="lb">Notes:</span> ${notes || "-"}`;
}
