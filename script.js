// Scroll dugme
document.getElementById('scrollDown').addEventListener('click', () => {
  document.querySelector('.invitation').scrollIntoView({ behavior: 'smooth' });
});

// Scroll fade-in efekat
const cards = document.querySelectorAll('.fade-scroll');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});
cards.forEach(card => observer.observe(card));

// Muzika
const song = document.getElementById("song");
const btn = document.getElementById("musicBtn");
btn.addEventListener("click", () => {
  if (song.paused) {
    song.play();
    btn.innerHTML = '<i class="fa-solid fa-pause"></i> Pauziraj muziku';
  } else {
    song.pause();
    btn.innerHTML = '<i class="fa-solid fa-play"></i> Pusti muziku';
  }
});

// Tajmer — koliko je dana prošlo od venčanja
const weddingDate = new Date("June 4, 2022 14:00:00").getTime();
const timer = document.getElementById("timerText");

setInterval(() => {
  const now = new Date().getTime();
  const diff = now - weddingDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  timer.textContent = `${days} dana ljubavi 💕`;
}, 1000);

// 🌸 Efekat latica
const petalsContainer = document.getElementById("petals-container");
const petalEmojis = ["🌸", "🌺", "💮", "🌷", "🌹"];

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (Math.random() * 1.5 + 0.8) + "rem";
  petal.style.animationDuration = (Math.random() * 5 + 5) + "s";
  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 10000);
}

// Stvara nove latice svakih 300ms
setInterval(createPetal, 300);
