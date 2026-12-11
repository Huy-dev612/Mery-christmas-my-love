// Christmas-Love: menu, navigation, reveal, audio
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const menuToggle = $("#menuToggle");
const navMenu = $("#navMenu");
const header = $("#header");

$("#currentYear").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const opened = navMenu.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(opened));
});

$$(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 35);
}, { passive: true });

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    $$(".nav-link").forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

$$("main section[id]").forEach(section => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$(".reveal").forEach(element => revealObserver.observe(element));


const audio = $("#backgroundMusic");
const musicToggle = $("#musicToggle");
const musicLabel = $("#musicLabel");
const musicNext = $("#musicNext");

const musicList = [
  {
    name: "Christmas Song",
    src: "assets/music/song1.mp3"
  },
  {
    name: "Love Song",
    src: "assets/music/song2.mp3"
  }
];

let currentMusic = 0;

function loadMusic(index) {
  currentMusic = index;
  audio.src = musicList[index].src;
}

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicToggle.classList.add("playing");
      musicLabel.textContent = "Tắt nhạc";
      musicToggle.setAttribute("aria-label", "Tắt nhạc");
    } catch {
      showToast("Không thể phát nhạc. Hãy kiểm tra file trong assets/music nhé.");
    }
  } else {
    audio.pause();
    musicToggle.classList.remove("playing");
    musicLabel.textContent = "Bật nhạc";
    musicToggle.setAttribute("aria-label", "Bật nhạc");
  }
});

musicNext.addEventListener("click", async () => {
  const wasPlaying = !audio.paused;

  loadMusic((currentMusic + 1) % musicList.length);

  if (wasPlaying) {
    try {
      await audio.play();
    } catch {
      showToast("Không thể phát bài nhạc tiếp theo.");
    }
  }

  musicLabel.textContent = wasPlaying ? "Tắt nhạc" : "Bật nhạc";
  musicToggle.classList.toggle("playing", wasPlaying);
});

audio.addEventListener("ended", async () => {
  loadMusic((currentMusic + 1) % musicList.length);

  try {
    await audio.play();
    musicToggle.classList.add("playing");
    musicLabel.textContent = "Tắt nhạc";
  } catch {
    musicToggle.classList.remove("playing");
    musicLabel.textContent = "Bật nhạc";
  }
});

loadMusic(0);


let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}
window.showToast = showToast;
