const promises = [
  "I promise to annoy you, but never ignore you 😌",
  "I promise to make you smile even in your bad days",
  "I promise to protect your peace, even from myself 🫂",
  "I promise to stay… especially when it’s hard 🤍",
  "I promise to fight only to fix things, not break us 🥺",
  "I promise my intentions with you are pure and long-term ✨",
  "I promise to always love you till my last breath and never leave u even after death 🧿❤️"
];

let current = 0;
let rainStarted = false;

function startFactory() {
  document.getElementById("s1").classList.add("hidden");
  document.getElementById("s2").classList.remove("hidden");
}

function nextPromise() {
  const card = document.getElementById("promiseCard");

  if (current < promises.length) {
    card.innerText = promises[current];
    card.classList.remove("fade-in", "sparkle");
    void card.offsetWidth;
    card.classList.add("fade-in", "sparkle");
    current++;
  } else {
    document.getElementById("s2").classList.add("hidden");
    document.getElementById("finalScreen").classList.remove("hidden");
  }
}

/* 💚 YES → stay on same screen + disable only YES */
function acceptPromises() {
  if (!rainStarted) {
    rainStarted = true;

    // Disable only YES button
    const yesBtn = event.target;
    yesBtn.disabled = true;
    yesBtn.classList.add("opacity-60");

    startHeartRain();
  }
}

/* 💖 ALWAYS → change screen + show message */
function meanIt() {
  document.getElementById("finalScreen").classList.add("hidden");
  document.getElementById("acceptedScreen").classList.remove("hidden");

  startHeartRain();
}

/* Heart rain */
function startHeartRain() {
  const interval = setInterval(() => {
    for (let i = 0; i < 8; i++) {
      const heart = document.createElement("div");
      heart.innerText = "💖";
      heart.className = "fixed top-[-20px] text-2xl pointer-events-none";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animation = "fall 4s linear";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    }
  }, 300);

  setTimeout(() => clearInterval(interval), 7000);
}

/* Animations */
const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
  to { transform: translateY(110vh); opacity: 0; }
}
`;
document.head.appendChild(style);
