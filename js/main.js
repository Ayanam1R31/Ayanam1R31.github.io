document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Full-screen header video: browsers only autoplay muted, so offer a sound toggle.
const header = document.querySelector(".site-header");
const setHeaderHeight = () =>
  document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
setHeaderHeight();
new ResizeObserver(setHeaderHeight).observe(header);

const heroVideo = document.querySelector(".video-hero-media");
const soundButton = document.querySelector(".video-sound");

if (heroVideo && soundButton) {
  soundButton.addEventListener("click", () => {
    heroVideo.muted = !heroVideo.muted;
    if (!heroVideo.muted) heroVideo.play();
    soundButton.textContent = heroVideo.muted ? "Sound on" : "Sound off";
    soundButton.setAttribute("aria-pressed", String(!heroVideo.muted));
  });
}
