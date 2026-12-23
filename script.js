
// Create a gentle snowfall effect
const snow = document.querySelector(".snow");

for (let i = 0; i < 30; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = "❄";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = (Math.random() * 10 + 8) + "px";
  flake.style.animationDuration = (Math.random() * 8 + 7) + "s";
  flake.style.animationDelay = Math.random() * 8 + "s";
  snow.appendChild(flake);
}

// Open the letter
const envelope = document.getElementById("envelope");
const openLetter = document.getElementById("openLetter");
const letterHint = document.getElementById("letterHint");

openLetter.addEventListener("click", () => {
  envelope.classList.toggle("open");

  letterHint.textContent = envelope.classList.contains("open")
    ? "A little letter, written just for you ♡"
    : "Tap the envelope to open your letter ♡";
});

// Reveal the gift message
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

giftBox.addEventListener("click", () => {
  giftBox.classList.toggle("opened");
  giftMessage.classList.toggle("show");
});

// Floating hearts
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 15) + "px";
  heart.style.animationDuration = (Math.random() * 2 + 2) + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}

// Final button
document.getElementById("heartButton").addEventListener("click", () => {
  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 100);
  }
});
