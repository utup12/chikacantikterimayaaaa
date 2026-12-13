// Ganti dengan nomor WhatsApp kamu (format internasional tanpa +, contoh: 6281234567890)
const WHATSAPP_NUMBER = "6281234567890";

const startBtn = document.getElementById("start-btn");
const heroSection = document.getElementById("hero");
const mainContent = document.getElementById("main-content");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = musicToggle.querySelector(".music-label");
const bgMusic = document.getElementById("bg-music");

const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const questionSection = document.getElementById("question-section");
const celebrationSection = document.getElementById("celebration");
const sendWaBtn = document.getElementById("send-wa-btn");
const replyInput = document.getElementById("reply-input");
const autoDateEl = document.getElementById("auto-date");
const flyingBird = document.getElementById("flying-bird");
const envelope = document.getElementById("envelope");

// Isi tanggal otomatis dalam format Indonesia
if (autoDateEl) {
  autoDateEl.textContent = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

let isPlaying = false;
let noHoverCount = 0;

// Kecilkan volume musik secara permanen sebesar 75% (tersisa 25%)
bgMusic.volume = 0.25;

// 1. Buka Surat (Animasi Amplop) & Putar Musik
startBtn.addEventListener("click", () => {
  if (envelope) {
    envelope.classList.add("open");
  }
  mainContent.classList.remove("hidden-content");
  musicToggle.classList.remove("hidden");

  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      musicLabel.textContent = "Musik: Nyala";
    })
    .catch(() => {
      isPlaying = false;
      musicLabel.textContent = "Musik: Mati";
    });

  setTimeout(() => {
    document.querySelector(".timeline-section").scrollIntoView({ behavior: "smooth" });
  }, 550);
});

// 2. Kontrol Musik
musicToggle.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicLabel.textContent = "Musik: Mati";
  } else {
    bgMusic.play();
    isPlaying = true;
    musicLabel.textContent = "Musik: Nyala";
  }
});

// 3. Scroll Reveal & Typewriter Surat
let typewriterStarted = false;
function startTypewriter() {
  if (typewriterStarted) return;
  typewriterStarted = true;
  const targets = Array.from(document.querySelectorAll(".typewriter-target"));
  let pIndex = 0;

  function typeParagraph() {
    if (pIndex >= targets.length) return;
    const el = targets[pIndex];
    const fullText = el.dataset.text || "";
    let charIndex = 0;

    function typeChar() {
      if (charIndex < fullText.length) {
        el.textContent += fullText.charAt(charIndex);
        charIndex += 1;
        setTimeout(typeChar, 22);
      } else {
        pIndex += 1;
        setTimeout(typeParagraph, 350);
      }
    }
    typeChar();
  }
  typeParagraph();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("letter-card")) {
          startTypewriter();
        }
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 4. Tombol "Belum dulu" yang menghindar dengan lembut
function moveNoButton() {
  noHoverCount += 1;
  const maxX = 140;
  const maxY = 60;
  const randomX = Math.floor(Math.random() * (maxX * 2)) - maxX;
  const randomY = Math.floor(Math.random() * (maxY * 2)) - maxY;

  noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

  // Tombol "Ya" sedikit membesar tiap kali tombol "Belum" dihindari
  const scale = Math.min(1 + noHoverCount * 0.08, 1.45);
  yesBtn.style.transform = `scale(${scale})`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// 5. Tombol "Ya" -> Konfeti & Layar Penutup
yesBtn.addEventListener("click", () => {
  questionSection.classList.add("hidden");
  celebrationSection.classList.remove("hidden");
  celebrationSection.scrollIntoView({ behavior: "smooth" });

  if (typeof confetti === "function") {
    confetti({
      particleCount: 110,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#f472b6", "#ec4899", "#fbcfe8", "#ffffff"],
    });
  }
});

// 6. Kirim Balasan ke WhatsApp dengan animasi burung lucu terbang
sendWaBtn.addEventListener("click", () => {
  const customMsg = replyInput.value.trim();
  const text = customMsg
    ? `Hai, aku sudah baca suratnya. ${customMsg}`
    : "Hai, aku sudah baca suratnya. Aku mau :)";
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  if (flyingBird) {
    flyingBird.classList.remove("hidden", "fly-away");
    void flyingBird.offsetWidth;
    flyingBird.classList.add("fly-away");
    setTimeout(() => {
      flyingBird.classList.add("hidden");
      window.open(url, "_blank", "noopener,noreferrer");
    }, 950);
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
});

// 7. Partikel Love-Love Mini Terbang di Latar Belakang
const canvas = document.getElementById("bg-particles");
const ctx = canvas.getContext("2d");
let hearts = [];
const heartColors = [
  "rgba(244, 114, 182, ",
  "rgba(236, 72, 153, ",
  "rgba(251, 207, 232, ",
  "rgba(249, 168, 212, ",
];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createHearts() {
  hearts = Array.from({ length: 36 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 10 + 8,
    speedY: Math.random() * 0.55 + 0.25,
    swayAmp: Math.random() * 0.6 + 0.2,
    swayOffset: Math.random() * Math.PI * 2,
    alpha: Math.random() * 0.45 + 0.25,
    color: heartColors[Math.floor(Math.random() * heartColors.length)],
  }));
}

function drawHeart(x, y, size, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = `${color}${alpha})`;
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
  ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.4, 0, size);
  ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.4, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const time = Date.now() * 0.002;
  hearts.forEach((h) => {
    h.y -= h.speedY;
    h.x += Math.sin(time + h.swayOffset) * h.swayAmp;
    if (h.y < -20) {
      h.y = canvas.height + 20;
      h.x = Math.random() * canvas.width;
    }
    drawHeart(h.x, h.y, h.size, h.color, h.alpha);
  });
  requestAnimationFrame(animateHearts);
}

resizeCanvas();
createHearts();
animateHearts();
window.addEventListener("resize", () => {
  resizeCanvas();
  createHearts();
});
