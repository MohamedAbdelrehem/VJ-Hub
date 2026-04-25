export function el(id) {
  return document.getElementById(id);
}

export function openModal(id) {
  el(id).classList.add("open");
}

export function closeModal(id) {
  el(id).classList.remove("open");
}

export function closeModals() {
  ["ov-bug", "ov-sess", "ov-jira"].forEach(closeModal);
}
