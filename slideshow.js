// Slideshow photos — add your images to the /photos folder and list them here.
const PHOTOS = [
  // { src: "photos/photo-1.jpg", alt: "Describe the photo" },
];

// Shown until real photos are added
const PLACEHOLDERS = [
  "linear-gradient(135deg, #2f5d50, #1f2a26)",
  "linear-gradient(135deg, #b8893b, #5a3f1c)",
  "linear-gradient(135deg, #3d5a80, #1b2a3a)",
];

(function () {
  const slidesEl = document.getElementById("slides");
  const dotsEl = document.getElementById("dots");
  const pauseBtn = document.getElementById("pause");
  const items = PHOTOS.length ? PHOTOS : PLACEHOLDERS.map((bg, i) => ({ bg, alt: "Photo " + (i + 1) + " coming soon" }));

  const slides = items.map((item, i) => {
    const s = document.createElement("div");
    s.className = "slide" + (item.src ? "" : " placeholder");
    s.setAttribute("role", "img");
    s.setAttribute("aria-label", item.alt || "");
    s.style.backgroundImage = item.src ? `url("${item.src}")` : item.bg;
    if (!item.src) s.innerHTML = "<span>Photo coming soon</span>";
    slidesEl.appendChild(s);

    const d = document.createElement("button");
    d.setAttribute("aria-label", "Show photo " + (i + 1));
    d.addEventListener("click", () => { go(i); restart(); });
    dotsEl.appendChild(d);
    return s;
  });
  const dots = [...dotsEl.children];

  let current = 0, timer = null, paused = false;
  function go(i) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }
  function restart() {
    clearInterval(timer);
    if (!paused && slides.length > 1) timer = setInterval(() => go(current + 1), 6000);
  }

  document.getElementById("prev").addEventListener("click", () => { go(current - 1); restart(); });
  document.getElementById("next").addEventListener("click", () => { go(current + 1); restart(); });
  pauseBtn.addEventListener("click", () => {
    paused = !paused;
    pauseBtn.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
    pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    restart();
  });

  // Swipe on phones
  let x0 = null;
  const hero = document.querySelector(".hero");
  hero.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) { go(current + (dx < 0 ? 1 : -1)); restart(); }
    x0 = null;
  });

  if (slides.length < 2) { document.getElementById("prev").hidden = true; document.getElementById("next").hidden = true; pauseBtn.hidden = true; }
  go(0);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) restart();
  else { paused = true; pauseBtn.innerHTML = "&#9654;"; }

  // Header and mobile menu
  const bar = document.querySelector(".topbar");
  const onScroll = () => bar.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const nav = document.getElementById("nav"), menuBtn = document.getElementById("menuBtn");
  menuBtn.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
