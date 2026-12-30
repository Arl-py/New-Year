/* ========== EDIT HERE: name, year, nicknames, quotes, letter ========== */
const CONFIG = {
  recipientName: "Tamanna Tasrin",
  year: "2027",
  nicknames: ["My Happiness ♡", "My Sunshine ☀️", "My Little Star ✨", "My Favourite Human 💜"],
  quotes: [
    "Sweetheart, You make ordinary days feel extraordinary.",
    "May your days be softer, your smile brighter, and your heart lighter."
  ],
  captions: ["My Precious One", "Honey", "My Purple 💜"],
  photos: ["photo1.jpg", "photo2.jpg", "photo3.jpg"],
  messages: [
    "May your happiest moments become memories you can revisit whenever you need a little sunshine.",
    "On difficult days, remember: you are allowed to rest, take things slowly, and begin again.",
    "You don't need a perfect plan. One small step at a time is still progress.",
    "Your presence can make an ordinary day brighter. Never underestimate the good you bring."
  ],
  cardMessage: `I hope this year brings you calm mornings, peaceful nights, and little moments that make you smile without any reason.

No matter what this year holds, I hope you always feel supported, valued and understood.

May happiness find you even on the days when you aren't looking for it, and may life be as beautiful to you as your presence makes mine.`,
  letter: `My Strength,

I LOVE YOU SO MUCH! And I don't even know how many universe exist, but if there are more, then I LOVE YOU IN EVERY UNIVERSE! ♡ You have no idea how special you are to me. Your smile, your little nakhras and our silly conversations mean the world to me. I'll always care about you, your feelings and your happiness. Remember, I'm with you, even on your hardest days.

How could I ever forget the cake shop day, all that fun, meeting Aunty for the first time, and our legendary first meetup at Chapra for a passbook update and Income Certificate! 😂❤️ Here's to a thousand more memories together! You're my favourite personnn, and I never wanna lose this beautiful bond.

My promise for 2027: I'll keep trying to be your favourite person and your dream boy, take care of you, handle your nakhras, value your trust and always do my best to never hurt you. \n"Chahoge tum jaise, ho jaaunga waise, \nChaaho toh waada ye le lo..." ❤️

And if I could write one line just for you: \n“If every star in the universe had a story, \nI'd still choose the one where I get to know you.” ✨ \n\nKeep smiling, My Happiness. You deserve all the love and happiness in the world. I'm with you. Always. In every little moment, through every little change.

Keep being wonderfully you.`,
  signature: "— From Your Sunshine's biggest cheerleader,\nYour Best Friend, Amirul Sha"
};
/* ====================================================================== */

const $ = (id) => document.getElementById(id);
const text = {
  ...CONFIG, name: CONFIG.recipientName, quote0: CONFIG.quotes[0], quote1: CONFIG.quotes[1],
  ...Object.fromEntries(CONFIG.nicknames.map((n, i) => ["nick" + i, n]))
};
document.querySelectorAll("[data-text]").forEach((el) => (el.textContent = text[el.dataset.text]));
$("celebrate").textContent = `Celebrate ${CONFIG.year} ✨`;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("hidden", s.id !== id));
  window.scrollTo(0, 0);
  if (id === "moments" || id === "ticket") createConfetti(id === "ticket" ? 60 : 18);
}
document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => showScreen(b.dataset.go)));

/* Press and hold the heart (touch, mouse or keyboard) */
const heart = $("heart");
let holdTimer = null, unlocked = false;
function beginHold() {
  if (unlocked || heart.classList.contains("ready")) return;
  heart.classList.add("ready");
  $("holdText").textContent = "Keep holding Darling…";
  holdTimer = setTimeout(() => {
    unlocked = true;
    $("holdText").textContent = "You did it Baby! 💜";
    setTimeout(() => showScreen("distract"), 850);
  }, 1400);
}
function cancelHold() {
  if (unlocked || !heart.classList.contains("ready")) return;
  clearTimeout(holdTimer);
  heart.classList.remove("ready");
  $("holdText").textContent = "Almost! Press and hold the heart, Buddy.";
}
heart.addEventListener("pointerdown", beginHold);
["pointerup", "pointerleave", "pointercancel", "keyup", "blur"].forEach((e) => heart.addEventListener(e, cancelHold));
heart.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); beginHold(); } });
heart.addEventListener("contextmenu", (e) => e.preventDefault());

/* Independent dragging with Pointer Events */
let top_ = 10;
function makeDraggable(el, onDrop) {
  let id = null, sx, sy, x = 0, y = 0, bx, by, lastX;
  el.addEventListener("pointerdown", (e) => {
    if (id !== null || e.button > 0) return;
    e.preventDefault();
    id = e.pointerId; el.setPointerCapture(id);
    sx = e.clientX; sy = e.clientY; bx = x; by = y; lastX = sx;
    el.style.zIndex = ++top_;
    el.classList.add("dragging");
  });
  el.addEventListener("pointermove", (e) => {
    if (e.pointerId !== id) return;
    x = bx + e.clientX - sx; y = by + e.clientY - sy;
    const tilt = Math.max(-12, Math.min(12, (e.clientX - lastX) * 1.5));
    lastX = e.clientX;
    el.style.setProperty("--x", x + "px");
    el.style.setProperty("--y", y + "px");
    el.style.rotate = tilt + "deg";
  });
  const end = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    el.classList.remove("dragging");
    el.style.rotate = "";
    const set = (nx, ny) => { x = nx; y = ny; el.style.setProperty("--x", x + "px"); el.style.setProperty("--y", y + "px"); };
    if (onDrop) onDrop({ x, y, set, cancelled: e.type === "pointercancel" });
    else { // keep memory cards inside the screen
      const r = el.getBoundingClientRect(), p = el.parentElement.getBoundingClientRect();
      const dx = Math.max(p.left - r.left, 0) + Math.min(p.right - r.right, 0);
      const dy = Math.max(p.top - r.top, 0) + Math.min(p.bottom - r.bottom, 0);
      set(x + dx, y + dy);
    }
  };
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) => el.addEventListener(t, end));
}

/* Distraction cards, then gift */
let left = 4;
function removeChip(el) {
  if (el.classList.contains("gone")) return;
  el.classList.add("gone");
  el.tabIndex = -1;
  if (--left === 0) $("gift").disabled = false;
}
document.querySelectorAll(".chip").forEach((el) => {
  makeDraggable(el, ({ x, y, set, cancelled }) => {
    const d = Math.hypot(x, y);
    if (!cancelled && d > 95) { set((x / d) * 420, (y / d) * 420); removeChip(el); }
    else set(0, 0);
  });
  el.tabIndex = 0;
  el.addEventListener("keydown", (e) => { if (e.key === "Enter") removeChip(el); });
});
$("gift").addEventListener("click", () => {
  $("gift").disabled = true;
  createConfetti(50);
  setTimeout(() => showScreen("ticket"), 600);
});
$("claim").addEventListener("click", () => {
  $("claim").disabled = true;
  document.querySelector(".ticket").classList.add("claimed");
  setTimeout(() => showScreen("moments"), 700);
});

document.querySelectorAll("[data-message]").forEach((c) =>
  c.addEventListener("click", () => ($("reveal").textContent = CONFIG.messages[c.dataset.message])));

/* Exactly three memory cards, photos come from CONFIG.photos */
[0, 1, 2].forEach((i) => {
  const card = document.createElement("figure");
  card.className = `drag polaroid p${i}`;
  card.style.margin = 0;
  card.innerHTML = `<div>Photo ${i + 1} 💜</div><small></small>`;
  card.querySelector("small").textContent = CONFIG.captions[i];
  $("board").appendChild(card);
  makeDraggable(card);

  if (CONFIG.photos[i]) {
    const img = new Image();
    img.alt = `Memory ${i + 1}`;
    img.draggable = false;
    // only swap the placeholder once the photo has really loaded
    img.onload = () => card.querySelector("div").replaceChildren(img);
    img.src = CONFIG.photos[i];
  }
});

$("cover").addEventListener("click", () => {
  $("book").classList.add("open");
  $("toLetter").classList.remove("hidden");
});

function createConfetti(count = 45) {
  const symbols = ["✦", "♥", "✧", "•"], colours = ["#ff83ce", "#d4a5ff", "#f5dc8a", "#ffffff"];
  for (let i = 0; i < count; i++) {
    const s = document.createElement("i");
    s.className = "spark";
    s.textContent = symbols[Math.floor(Math.random() * 4)];
    s.style.cssText = `left:${Math.random() * 96}vw;color:${colours[i % 4]};font-size:${10 + Math.random() * 15}px;animation-duration:${2 + Math.random() * 3}s`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 5200);
  }
}
$("celebrate").addEventListener("click", (e) => {
  createConfetti(90);
  e.currentTarget.textContent = `A bright year ahead, ${CONFIG.recipientName}! 💜`;
});
