/* Left Sidebar Toggle */
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggle-btn");

function isSidebarOpen() {
  return Boolean(sidebar && !sidebar.classList.contains("is-closed"));
}

function closeSidebar() {
  if (!sidebar) return;
  sidebar.classList.add("is-closed");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", "false");
  }
}

if (sidebar && toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const isClosed = sidebar.classList.toggle("is-closed");
    toggleBtn.setAttribute("aria-expanded", String(!isClosed));
  });
}

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  if (isSidebarOpen() && (touchStartX - touchEndX > 50)) {
    closeSidebar();
  }
}, { passive: true });

/* Cautious Two-Step Overlay (Before Memory Wall & Before secret.html) */
(function () {
  const overlay = document.getElementById("caution-overlay");
  const modalText = document.getElementById("caution-modal-text");
  const confirmBtn = document.getElementById("caution-confirm-btn");
  const cancelBtn = document.getElementById("caution-cancel-btn");
  const secretBtn = document.getElementById("obvious-secret-btn");

  if (!overlay || !confirmBtn || !cancelBtn) return;

  let pendingUrl = null;

  function openOverlay({ message, confirmLabel, showCancel, destination }) {
    pendingUrl = destination || null;
    if (modalText && message) {
      modalText.textContent = message;
    }
    confirmBtn.textContent = confirmLabel || "Continue";
    cancelBtn.hidden = !showCancel;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
  }

  function closeOverlay() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    pendingUrl = null;
  }

  openOverlay({
    message: "Everything you read here came direct to me. No jokes (I mean every word of this from start to finish.)",
    confirmLabel: "Enter Memory Wall",
    showCancel: false,
    destination: null
  });

  if (secretBtn) {
    secretBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const secretMsg =
        secretBtn.dataset.cautionMessage ||
        "This page contains word and letter you read here came direct to my hear. Before you proceed please read the Chapters first located on upper left";

      openOverlay({
        message: secretMsg,
        confirmLabel: "Proceed",
        showCancel: true,
        destination: secretBtn.getAttribute("href") || "secret.html"
      });
    });
  }

  confirmBtn.addEventListener("click", () => {
    const next = pendingUrl;
    closeOverlay();
    if (next) {
      window.location.href = next;
    }
  });

  cancelBtn.addEventListener("click", closeOverlay);
})();

/* Moment Card Viewer */
const momentCards = document.querySelectorAll(".moment-card");
const momentViewer = document.getElementById("moment-viewer");
const viewerClose = document.getElementById("viewer-close");
const viewerImg = document.getElementById("viewer-img");
const viewerTitle = document.getElementById("viewer-title");
const viewerSummary = document.getElementById("viewer-summary");
const viewerStory = document.getElementById("viewer-story");

function openMomentViewer(card) {
  if (!momentViewer) return;

  const img = card.querySelector("img");
  const title = card.dataset.title || "";
  const summary = card.dataset.summary || "";
  const story = card.dataset.story || "";

  if (viewerImg && img) {
    viewerImg.src = img.getAttribute("src") || "";
    viewerImg.alt = img.getAttribute("alt") || title;
  }
  if (viewerTitle) viewerTitle.textContent = title;
  if (viewerSummary) viewerSummary.textContent = summary;
  if (viewerStory) viewerStory.textContent = story;

  momentViewer.classList.add("is-open");
  momentViewer.setAttribute("aria-hidden", "false");
}

function closeMomentViewer() {
  if (!momentViewer) return;
  momentViewer.classList.remove("is-open");
  momentViewer.setAttribute("aria-hidden", "true");
}

momentCards.forEach((card) => {
  card.addEventListener("click", () => openMomentViewer(card));
});

if (viewerClose) {
  viewerClose.addEventListener("click", closeMomentViewer);
}

if (momentViewer) {
  momentViewer.addEventListener("click", (e) => {
    if (e.target === momentViewer) {
      closeMomentViewer();
    }
  });
}

/* Secret Page 8-Song Picker */
const secretBgm = document.getElementById("secret-bgm");
const musicToggle = document.getElementById("music-toggle");
const musicPicker = document.getElementById("music-picker");
const musicPlayPause = document.getElementById("music-play-pause");
const musicSongList = document.getElementById("music-song-list");

if (secretBgm && musicToggle && musicPicker && musicSongList) {
  const playlist = [
    { title: "you!", src: "you!.mp3" },
    { title: "'Cause you have to", src: "cause-you-have-to.mp3" },
    { title: "Good girls", src: "good-girls.mp3" },
    { title: "Thru These Tears", src: "these-tears.mp3" },
    { title: "XXL", src: "XXL.mp3" },
    { title: "ILYSB", src: "ILYSB.mp3" },
    { title: "Super far", src: "super-far.mp3" },
    { title: "Paraluman", src: "paraluman.mp3" },
    { title: "I quit drinking", src: "I-quit-drinking.mp3" }
  ];

  let currentIndex = 0;
  secretBgm.volume = 0.5;

  function syncAudioUI() {
    const isPlaying = !secretBgm.paused;
    musicToggle.classList.toggle("is-playing", isPlaying);
    if (musicPlayPause) {
      musicPlayPause.textContent = isPlaying ? "Pause" : "Play";
    }

    const songButtons = musicSongList.querySelectorAll(".music-song-btn");
    songButtons.forEach((btn, idx) => {
      const stateEl = btn.querySelector(".music-song-state");
      const active = idx === currentIndex;
      btn.classList.toggle("is-active", active);
      if (stateEl) {
        stateEl.textContent = active ? (isPlaying ? "Playing" : "Selected") : "";
      }
    });
  }

  function playTrackAt(index, shouldPlay = true) {
    currentIndex = (index + playlist.length) % playlist.length;
    secretBgm.src = playlist[currentIndex].src;
    syncAudioUI();
    if (shouldPlay) {
      secretBgm.play().then(syncAudioUI).catch(() => {});
    }
  }

  playlist.forEach((track, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "music-song-btn";
    btn.innerHTML = `<span>${idx + 1}. ${track.title}</span><span class="music-song-state"></span>`;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      playTrackAt(idx, true);
    });

    li.appendChild(btn);
    musicSongList.appendChild(li);
  });

  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = musicPicker.classList.toggle("is-open");
    musicToggle.setAttribute("aria-expanded", String(isOpen));
    musicPicker.setAttribute("aria-hidden", String(!isOpen));
  });

  if (musicPlayPause) {
    musicPlayPause.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!secretBgm.src) {
        playTrackAt(currentIndex, true);
        return;
      }
      if (secretBgm.paused) {
        secretBgm.play().then(syncAudioUI).catch(() => {});
      } else {
        secretBgm.pause();
        syncAudioUI();
      }
    });
  }

  secretBgm.addEventListener("ended", () => {
    playTrackAt(currentIndex + 1, true);
  });

  document.addEventListener("click", (e) => {
    if (isSidebarOpen()) {
      const clickedInsideSidebar = sidebar.contains(e.target);
      const clickedToggleBtn = toggleBtn && toggleBtn.contains(e.target);
      if (!clickedInsideSidebar && !clickedToggleBtn) {
        closeSidebar();
      }
    }

    if (musicPicker.classList.contains("is-open")) {
      const clickedInsidePicker = musicPicker.contains(e.target);
      const clickedMusicBtn = musicToggle.contains(e.target);
      if (!clickedInsidePicker && !clickedMusicBtn) {
        musicPicker.classList.remove("is-open");
        musicToggle.setAttribute("aria-expanded", "false");
        musicPicker.setAttribute("aria-hidden", "true");
      }
    }
  });

  playTrackAt(0, false);
}

/* Secret Page Plan Cards & Hold-to-Reveal */
document.querySelectorAll(".plan-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    card.setAttribute("aria-expanded", String(isOpen));
  });
});

const holdBtn = document.getElementById("hold-btn");
const holdSecret = document.getElementById("hold-secret");

if (holdBtn && holdSecret) {
  let holdTimer = null;

  const startHold = (e) => {
    e.preventDefault();
    holdBtn.classList.add("is-holding");
    holdTimer = setTimeout(() => {
      holdSecret.classList.add("is-revealed");
      holdBtn.querySelector(".hold-label").textContent = "Unlocked";
    }, 2000);
  };

  const cancelHold = () => {
    clearTimeout(holdTimer);
    if (!holdSecret.classList.contains("is-revealed")) {
      holdBtn.classList.remove("is-holding");
    }
  };

  holdBtn.addEventListener("mousedown", startHold);
  holdBtn.addEventListener("touchstart", startHold, { passive: false });
  holdBtn.addEventListener("mouseup", cancelHold);
  holdBtn.addEventListener("mouseleave", cancelHold);
  holdBtn.addEventListener("touchend", cancelHold);
  holdBtn.addEventListener("touchcancel", cancelHold);
}

/* Blue Lily Drifting Petals Canvas */
(function () {
  const petalCanvas = document.getElementById("flowerPetalCanvas");
  if (!petalCanvas) return;
  const ctx = petalCanvas.getContext("2d");
  const box = petalCanvas.parentElement;

  let w = 0;
  let h = 0;

  function syncSize() {
    w = box.clientWidth;
    h = box.clientHeight;
    petalCanvas.width = w;
    petalCanvas.height = h;
  }

  syncSize();
  window.addEventListener("resize", syncSize);

  const particles = Array.from({ length: 16 }, () => ({
    x: Math.random() * (w || 200),
    y: Math.random() * (h || 200),
    rx: 2 + Math.random() * 3,
    ry: 1.2 + Math.random() * 1.8,
    vy: 0.25 + Math.random() * 0.4,
    drift: 0.4 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    angle: Math.random() * Math.PI * 2
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.y += p.vy;
      p.x += Math.sin(p.phase) * p.drift;
      p.phase += 0.025;
      p.angle += p.spin;

      if (p.y > h + 10) {
        p.y = -8;
        p.x = Math.random() * w;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(138, 186, 255, 0.55)";
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(tick);
  }

  tick();
})();