const heartContainer = document.getElementById("heartContainer");
const heart = document.getElementById("heart");
const heartText = document.getElementById("heartText");

const videoOverlay = document.getElementById("videoOverlay");
const videoPlayer = document.getElementById("videoPlayer");

const finalScreen = document.getElementById("finalScreen");
const music = document.getElementById("bgMusic");

music.volume = 0.15;

let i = 0;
let started = false;
let busy = false;

/* ACTIVE VIDEO GUARD */
let activeVideo = null;

/* STAGES */
const stages = [
  { text: "Click one 💙", color: "#ff4d6d", video: "1.mp4" },
  { text: "Click two 💛", color: "#ffd166", video: "2.mp4" },
  { text: "Click three 💜", color: "#7b61ff", video: "3.mp4" },
  { text: "Click four 💚", color: "#00c2ff", video: "4.mp4" },
  { text: "Click five ❤️", color: "#ff006e", video: "5.mp4" },
  { text: "Click six 🧡", color: "#fb5607", video: "6.mp4" },
  { text: "Click seven 💙", color: "#3a86ff", video: "7.mp4" },
  { text: "Click eight 💖", color: "#ff66c4", video: "8.mp4" },
  { text: "Click nine 💚", color: "#06d6a0", video: "9.mp4" },
  { text: "Click ten 💜", color: "#9b5de5", video: "10.mp4" },
  { text: "Click eleven 💛", color: "#ffbe0b", video: "11.mp4" },
  { text: "Final click ✨", color: "#ffffff", video: "12.mp4" }
];

/* MUSIC FADE */
function fadeMusic(target, duration = 700) {
  const start = music.volume;
  const diff = target - start;
  const t0 = performance.now();

  function step(t) {
    const p = Math.min((t - t0) / duration, 1);
    music.volume = start + diff * p;
    if (p < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* LOADING ANIMATION */
function startLoadingSpin() {
  heart.classList.add("spin");
}

function stopLoadingSpin() {
  heart.classList.remove("spin");
}

/* CLICK */
heartContainer.addEventListener("click", async () => {

  if (busy) return;

  const stage = stages[i];
  busy = true;

  /* MUSIC START */
  if (!started) {
    await music.play().catch(() => {});
    started = true;
  }

  /* UI UPDATE */
  heart.style.background = stage.color;
  heartText.textContent = "";

  startLoadingSpin();

  /* STOP OLD VIDEO */
  if (activeVideo) {
    activeVideo.pause();
    activeVideo.currentTime = 0;
    activeVideo.removeAttribute("src");
    activeVideo.load();
  }

  videoOverlay.classList.remove("hidden");

  videoPlayer.pause();
  videoPlayer.currentTime = 0;

  videoPlayer.src = `Videos/${stage.video}`;
  videoPlayer.load();

  activeVideo = videoPlayer;

  /* WAIT FIRST FRAME (KEY FIX) */
  videoPlayer.onloadeddata = () => {

    requestAnimationFrame(() => {

      stopLoadingSpin();

      heartText.textContent = stage.text;

      videoPlayer.play().catch(() => {});

      fadeMusic(0.02, 600);

    });

  };

});

/* END VIDEO */
videoPlayer.addEventListener("ended", () => {

  videoOverlay.classList.add("hidden");

  videoPlayer.pause();
  videoPlayer.currentTime = 0;

  fadeMusic(0.15, 700);

  i++;
  busy = false;

  if (i >= stages.length) {
    heartContainer.style.display = "none";
    finalScreen.classList.remove("hidden");
  }

});