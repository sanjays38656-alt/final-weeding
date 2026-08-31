window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader").classList.add("hide"), 700);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Countdown: 13 September 2026, 9:30 AM (IST)
const weddingDate = new Date("2026-09-13T09:30:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      '<div style="grid-column:1/-1"><strong>💐 திருமண நாள் வந்துவிட்டது! 💐</strong><span>மனமார்ந்த வாழ்த்துகள்</span></div>';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Optional music button.
// Add a file named music.mp3 in the project folder to enable it.
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  if (!music.querySelector("source")) {
    alert("Music வேண்டுமெனில் project folder-ல் music.mp3 என்ற file-ஐ add செய்யவும்.");
    return;
  }
  if (music.paused) {
    music.play();
    musicBtn.textContent = "❚❚";
  } else {
    music.pause();
    musicBtn.textContent = "♪";
  }
});
