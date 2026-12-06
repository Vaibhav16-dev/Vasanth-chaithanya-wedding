document.addEventListener("DOMContentLoaded", () => {
  const coverScreen = document.getElementById("cover-screen");
  const invitationContent = document.getElementById("invitation-content");
  const openSealBtn = document.getElementById("open-seal-btn");
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicLabel = document.getElementById("music-label");
  const bgMusic = document.getElementById("bg-music");

  let isPlaying = false;

  function updateMusicUI() {
    musicLabel.textContent = isPlaying ? "Pause music" : "Play music";
  }

  openSealBtn.addEventListener("click", () => {
    coverScreen.classList.add("hidden");
    invitationContent.classList.remove("hidden");
    scrollTopBtn.classList.remove("hidden");
    musicToggleBtn.classList.remove("hidden");
    initScratchCard();

    bgMusic.play().then(() => {
      isPlaying = true;
      updateMusicUI();
    }).catch(() => {
      isPlaying = false;
      updateMusicUI();
    });
  });

  musicToggleBtn.addEventListener("click", async () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    updateMusicUI();
  } else {
    try {
      bgMusic.load();
      await bgMusic.play();
      isPlaying = true;
      updateMusicUI();
    } catch (err) {
      isPlaying = false;
      updateMusicUI();
      alert("Music could not play. Check that assets/music.mp3 is a valid MP3 file.");
    }
  }
});

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Live IST Countdown Timers (Dec 10 & Dec 11, 2026)
  const countdownGrids = document.querySelectorAll(".countdown-grid");
  function updateCountdowns() {
    const now = Date.now();
    countdownGrids.forEach((grid) => {
      const target = new Date(grid.dataset.target).getTime();
      const diff = target - now;

      if (isNaN(target) || diff <= 0) {
        grid.querySelector(".days").textContent = "00";
        grid.querySelector(".hours").textContent = "00";
        grid.querySelector(".minutes").textContent = "00";
        grid.querySelector(".seconds").textContent = "00";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      grid.querySelector(".days").textContent = String(days).padStart(2, "0");
      grid.querySelector(".hours").textContent = String(hours).padStart(2, "0");
      grid.querySelector(".minutes").textContent = String(minutes).padStart(2, "0");
      grid.querySelector(".seconds").textContent = String(seconds).padStart(2, "0");
    });
  }
  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  // Interactive Scratch-to-Reveal Card
  function initScratchCard() {
    const canvas = document.getElementById("scratch-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#e5d3b0");
    grad.addColorStop(0.5, "#f0e2c6");
    grad.addColorStop(1, "#cbb182");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#6e5a44";
    ctx.font = "500 12px Montserrat, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ SCRATCH HERE ✦", canvas.width / 2, canvas.height / 2);

    let scratching = false;

    function scratch(x, y) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - r.left, y: clientY - r.top };
    }

    canvas.addEventListener("mousedown", (e) => {
      scratching = true;
      const p = getPos(e);
      scratch(p.x, p.y);
    });
    window.addEventListener("mouseup", () => (scratching = false));
    canvas.addEventListener("mousemove", (e) => {
      if (!scratching) return;
      const p = getPos(e);
      scratch(p.x, p.y);
    });

    canvas.addEventListener("touchstart", (e) => {
      scratching = true;
      const p = getPos(e);
      scratch(p.x, p.y);
    }, { passive: true });
    window.addEventListener("touchend", () => (scratching = false));
    canvas.addEventListener("touchmove", (e) => {
      if (!scratching) return;
      const p = getPos(e);
      scratch(p.x, p.y);
    }, { passive: true });
  }
});
