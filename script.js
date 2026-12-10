// Simple dynamic collection time demo
const timeEl = document.getElementById("collection-time");

const t = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
timeEl.textContent = `Collected today at ${t}`;