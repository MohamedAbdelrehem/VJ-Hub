import { state } from "../state/store.js";
import { findActiveBug } from "../state/session-state.js";
import { el } from "./dom.js";
import { statusPill, systemChip } from "./helpers.js";

export function closeDetail() {
  el("dp").classList.remove("open");
  state.detId = null;
}

export function openDetail(id) {
  const bug = findActiveBug(id);
  if (!bug) {
    return;
  }

  state.detId = id;
  el("d-key").textContent = bug.jira;
  el("d-title").textContent = bug.title;
  el("d-status").innerHTML = statusPill(bug.status, bug.id, false);
  el("d-pri").textContent = bug.priority || "-";
  el("d-sys").innerHTML = systemChip(bug.system || "");
  el("d-ms").innerHTML = bug.msisdn
    ? `<span class="mcopy">${bug.msisdn}<button class="cpb" data-copy="${bug.msisdn}">copy</button></span>`
    : `<span style="color:var(--text3)">-</span>`;
  el("d-co").innerHTML = bug.corr
    ? `<span class="mcopy">${bug.corr}<button class="cpb" data-copy="${bug.corr}">copy</button></span>`
    : `<span style="color:var(--text3)">-</span>`;
  el("d-tx").innerHTML = bug.tx
    ? `<span class="mcopy">${bug.tx}<button class="cpb" data-copy="${bug.tx}">copy</button></span>`
    : `<span style="color:var(--text3)">-</span>`;
  el("d-as").value = bug.assign || "";
  el("d-ji").innerHTML = bug.jira.startsWith("LOCAL-")
    ? `<span class="jtag">Local draft</span>`
    : `<span class="jtag" data-jira-key="${bug.jira}">Jira ${bug.jira}</span>`;
  el("d-act").innerHTML = [
    `<div class="ai"><span class="at">${bug.date}</span><span class="ax"><strong>${state.me.name || "You"}</strong> tracked this issue.</span></div>`,
    bug.comment
      ? `<div class="ai"><span class="at">note</span><span class="ax">${bug.comment}</span></div>`
      : "",
  ].join("");
  el("dp").classList.add("open");
}
