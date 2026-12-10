// Simple dynamic collection time demo
const timeEl = document.getElementById("collection-time");
const now = new Date();
const hours = now.getHours().toString().padStart(2, "0");
const mins = now.getMinutes().toString().padStart(2, "0");

timeEl.textContent = `Collected today at ${hours}:${mins} a.m.`;