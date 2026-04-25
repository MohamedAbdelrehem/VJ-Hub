import { initializeApp } from "./app/bootstrap.js";

document.addEventListener("DOMContentLoaded", () => {
  initializeApp().catch((error) => {
    console.error("Failed to initialize VJ Hub", error);
  });
});
