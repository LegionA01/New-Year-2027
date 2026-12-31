/* NEW YEAR MIDNIGHT UNLOCK */

const midnightGate = document.getElementById("midnightGate");

const newYearTime = new Date("2027-01-01T00:00:00+05:30").getTime();

let midnightTimer;

function updateMidnightGate() {
  const now = Date.now();
  const remaining = newYearTime - now;

  if (remaining <= 0) {
    midnightGate.classList.add("gate-open");
    document.body.classList.remove("website-locked");

    clearInterval(midnightTimer);
    return;
  }

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((remaining / (1000 * 60)) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

document.body.classList.add("website-locked");

updateMidnightGate();

midnightTimer = setInterval(updateMidnightGate, 250);

// PREVIEW MODE: the surprise opens immediately. Restore the IST countdown before publishing.

const nicknames = [
  "Pookie", "Wookie", "Cutie", "Patootie", "Gorgeous",
  "Kitten", "Honey", "Bunny", "Sweetie", "Vanilla",
  "Cupcake", "Chocolate", "Ice Cream", "Cherry", "Sunshine",
  "Angel", "Beautiful", "My Happiness", "Little Star", "Lovebug",
  "Snugglebug", "Pumpkin", "Sweetheart", "Pretty Girl", "My Everything"
];

const letter = `Before this year ends, I just want to tell you how grateful I am to God for bringing you into my life. Among all the people I could have met, somehow I got to meet you, and honestly, that's one of the most beautiful things that happened to me in 2026.

I don't know how to explain how deeply I am in love with you. I love you, your beautiful face, your charm, your little things, your presence, and most importantly, that beautiful smile of yours. God knows how much I love seeing you smile. If I could, I would do everything in my power to make sure that smile never fades. I want to see you happy, peaceful, loved and cherished, every single day.

You are the girl I always wanted, the girl I want to share my happiness with, the one I want to hold close, kiss without worrying about the world, travel with, laugh with, fight with, make memories with and come back to at the end of every day. I want to do so many things with you, and I hope life gives us countless opportunities to experience them together.

You inspire me to become better. Whenever I think about my future, I imagine doing something wonderful with you by my side. I know I can achieve so much in life, and having you beside me makes that journey even more meaningful. I don't expect you to solve my problems or make everything perfect. Sometimes, just knowing that you're there is enough to give me strength.

As we enter 2027, my only wish is that you stay happy, healthy and surrounded by love. I wish to be there for your happiest moments, your difficult days, your silly moods and all those little moments that might seem ordinary to everyone else but mean everything to me.

And one thing I want you to know: I don't choose you just because I am in love with you today. I would choose you tomorrow, the day after, and every time life gives me that choice. Not once, not twice, not thrice, but every single time.

I don't know what all the coming year has planned for us, but I genuinely hope it brings us closer and gives us beautiful reasons to smile together.

Thank you for being you. Thank you for coming into my life. Thank you for all those hugs, kisses, surprises, smiles and memories. I wish I could hold you close right now and tell you all of this while looking into your eyes.

I LOVE YOU SO MUCH, MY POOKIE. ❤️

Happy New Year, meri jaan. May 2027 be beautiful for you, for me, and hopefully for us. ❤️😘`;

// Replace these filenames with your own photos. Keep the files in the assets folder.
const photoFiles = [
  "assets/photo-01.jpeg", "assets/photo-02.jpeg", "assets/photo-03.jpeg",
  "assets/photo-04.jpeg", "assets/photo-05.jpeg", "assets/photo-06.jpeg",
  "assets/photo-07.jpeg", "assets/photo-08.jpeg", "assets/photo-09.jpeg",
  "assets/photo-10.jpeg", "assets/photo-11.jpeg", "assets/photo-12.jpeg",
  "assets/photo-13.jpeg"
];

// Add your videos later using these exact filenames in the assets folder.
const videoFiles = ["assets/video-01.mp4", "assets/video-02.mp4"];

const surprise = document.getElementById("surprise");

function createAmbientDetails() {
  const stars = document.getElementById("star-field");
  const leaves = document.getElementById("leaf-field");
  if (!stars || !leaves || stars.childElementCount) return;
  for (let i = 0; i < 72; i++) {
    const star = document.createElement("i"); star.className = "star";
    star.style.setProperty("--x", `${Math.random() * 100}%`);
    star.style.setProperty("--y", `${Math.random() * 100}%`);
    star.style.setProperty("--size", `${1.5 + Math.random() * 2.8}px`);
    star.style.setProperty("--duration", `${2.5 + Math.random() * 5}s`);
    star.style.setProperty("--delay", `${-Math.random() * 7}s`); stars.appendChild(star);
  }
  // Leaves start beside the tree and drift left/down, stopping around 14% of viewport width.
  for (let i = 0; i < 22; i++) {
    const leaf = document.createElement("i"); leaf.className = "leaf";
    leaf.style.setProperty("--start", `${76 + Math.random() * 22}%`);
    leaf.style.setProperty("--top", `${-20 - Math.random() * 100}%`);
    leaf.style.setProperty("--leaf-size", `${8 + Math.random() * 9}px`);
    leaf.style.setProperty("--fall-time", `${11 + Math.random() * 13}s`);
    leaf.style.setProperty("--fall-delay", `${-Math.random() * 24}s`);
    leaf.style.setProperty("--leaf-opacity", `${0.35 + Math.random() * 0.45}`);
    leaf.style.setProperty("--angle", `${Math.random() * 360}deg`); leaves.appendChild(leaf);
  }
}

function showSurprise() {
  surprise.classList.remove("hidden");
  createAmbientDetails();
  renderPhotos();
  startNicknames();
  typeLetter();
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderPhotos() {
  const wall = document.getElementById("photo-wall");
  wall.innerHTML = "";
  const memories = [
    ...photoFiles.map(src => ({ type: "photo", src })),
    ...videoFiles.map((src, index) => ({ type: "video", src, number: index + 1 }))
  ];

  shuffle(memories).forEach((memory, index) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    card.style.setProperty("--rotation", `${(Math.random() * 8 - 4).toFixed(1)}deg`);

    if (memory.type === "photo") {
      const img = document.createElement("img");
      img.src = memory.src;
      img.alt = `Our memory ${index + 1}`;
      img.loading = index < 6 ? "eager" : "lazy";
      img.onerror = () => {
        img.alt = "Replace this placeholder with one of your photos";
        img.style.background = "linear-gradient(135deg,#f5c2d2,#8f3e60)";
      };
      card.append(img);
    } else {
      card.classList.add("video-card");
      const video = document.createElement("video");
      video.className = "memory-video";
      // Autoplay is reliably permitted by browsers only when the video is muted.
      // Keep controls available so she can pause, replay, or unmute it.
      video.controls = true;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("aria-label", `Our video memory ${memory.number}`);
      const source = document.createElement("source");
      source.src = memory.src;
      source.type = "video/mp4";
      video.append(source);

      const placeholder = document.createElement("div");
      placeholder.className = "video-placeholder";
      placeholder.innerHTML = `<span class="video-play-mark">▶</span><strong>VIDEO MEMORY ${String(memory.number).padStart(2, "0")}</strong><small>Add ${memory.src.split("/").pop()} to the assets folder</small>`;
      video.addEventListener("loadeddata", () => {
        video.classList.add("video-ready");
        placeholder.classList.add("placeholder-hidden");
      });
      video.addEventListener("error", () => {
        video.classList.remove("video-ready");
        placeholder.classList.remove("placeholder-hidden");
      });
      card.append(video, placeholder);
    }

    const caption = document.createElement("figcaption");
    caption.className = "caption";
    caption.textContent = memory.type === "video"
      ? "a little moment in motion ♡"
      : ["a favourite memory ♡", "you + me", "little happiness", "forever in my heart"][index % 4];
    card.append(caption);
    wall.append(card);
    addTilt(card);
  });
}

function addTilt(card) {
  const move = (x, y) => {
    const r = card.getBoundingClientRect();
    const dx = (x - r.left) / r.width - .5;
    const dy = (y - r.top) / r.height - .5;
    card.style.transform = `rotateX(${-dy * 8}deg) rotateY(${dx * 9}deg) rotate(${card.style.getPropertyValue("--rotation")}) translateY(-4px)`;
  };
  card.addEventListener("pointermove", e => move(e.clientX, e.clientY));
  card.addEventListener("pointerleave", () => card.style.transform = "");
}

let nicknameTimer;
function startNicknames() {
  const el = document.getElementById("nickname");
  let index = 0;
  const showNext = () => {
    el.style.animation = "none";
    void el.offsetWidth;
    el.textContent = nicknames[index % nicknames.length];
    el.style.animation = "rise 2.4s cubic-bezier(.2,.7,.2,1) both";
    index++;
  };
  showNext();
  nicknameTimer = setInterval(showNext, 2550);
}

function typeLetter() {
  const target = document.getElementById("letter");
  const card = target.closest(".letter-card");

  // One paragraph per page, keeping each page short and readable.
  const pages = letter
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(Boolean);

  let currentPage = 0;
  let showingEnding = false;

  card.classList.add("love-book-card");

  card.innerHTML = `
    <div class="book-cover">
      <div class="cover-stars">✦　✧　⋆　✧　✦</div>
      <div class="cover-flower flower-one">✿</div>
      <div class="cover-flower flower-two">❀</div>

      <div class="cover-heart-wrap">
        <span class="cover-heart">♥</span>
        <span class="cover-heart-glow"></span>
      </div>

      <div class="cover-small-text">A LITTLE PIECE OF MY HEART</div>
      <h2>For My<br><em>Favourite Person</em></h2>
      <div class="cover-divider">♡ ───── ✧ ───── ♡</div>
      <p class="cover-subtitle">A story written with love</p>

      <button class="open-heart-btn" id="openHeartBtn">
        <span class="button-heart">♥</span>
        Open My Heart
        <span class="button-sparkle">✧</span>
      </button>

      <div class="cover-bottom">MADE WITH ALL MY LOVE · 2027</div>
    </div>

    <div class="heart-reveal-overlay" id="heartReveal">
      <div class="reveal-heart">♥</div>
      <div class="reveal-message">A little piece of my heart...</div>
    </div>

    <div class="book-reading hidden" id="bookReading">
      <div class="book-page-decoration page-deco-top">✧　♡　✧</div>
      <div class="page-flower page-flower-left">❀</div>
      <div class="page-flower page-flower-right">✿</div>

      <div class="page-heading" id="pageHeading">My love,</div>
      <div class="page-content" id="pageContent"></div>

      <div class="page-decoration-bottom">
        <span>♡</span>　✧　<span>♡</span>
      </div>

      <div class="page-navigation">
        <button class="book-nav-btn previous-btn" id="previousPage">
          <span>←</span> Previous
        </button>
        <button class="book-nav-btn next-btn" id="nextPage">
          Next <span>→</span>
        </button>
      </div>
    </div>

    <div class="book-ending hidden" id="bookEnding">
      <div class="ending-stars">✧　⋆　✦　⋆　✧</div>
      <div class="ending-heart">♥</div>
      <div class="ending-petals">❀　✿　❀</div>
      <h2>And one last thing...</h2>
      <p>
        No matter where life takes us, I hope we keep finding
        beautiful reasons to smile.
      </p>
      <p class="ending-question">
        You will always be someone very special to me.
      </p>
      <div class="ending-love">I LOVE YOU, MY POOKIE.</div>
      <div class="ending-new-year">Happy New Year, meri jaan. ❤️</div>
      <button class="new-year-trigger" id="newYearTrigger">
        ✨ Click Me ✨
      </button>

      <div class="new-year-celebration hidden" id="newYearCelebration">
        <div class="firework-stage" id="fireworkStage"></div>

        <div class="new-year-message">
          <div class="new-year-sparkles">✧ ✦ ✧</div>
          <div class="new-year-title">Happy New Year</div>
          <div class="new-year-my-love">My Love ❤️</div>
          <div class="new-year-year">2027</div>
          <p>May this year bring you endless smiles, magic and happiness.</p>
          <div class="new-year-signature">With all my love, always. ♡</div>
        </div>
      </div>

      <button class="book-nav-btn previous-btn ending-previous" id="endingPrevious">
        ← Previous
      </button>
    </div>
  `;

  const cover = card.querySelector(".book-cover");
  const reading = card.querySelector("#bookReading");
  const ending = card.querySelector("#bookEnding");
  const overlay = card.querySelector("#heartReveal");
  const content = card.querySelector("#pageContent");
  const heading = card.querySelector("#pageHeading");
  const previous = card.querySelector("#previousPage");
  const next = card.querySelector("#nextPage");

  function renderPage() {
    showingEnding = false;
    reading.classList.remove("hidden");
    ending.classList.add("hidden");

    // Restart the page entrance animation.
    reading.classList.remove("page-enter");
    void reading.offsetWidth;
    reading.classList.add("page-enter");

    heading.textContent = currentPage === 0 ? "My love," : "A little more love...";

    content.textContent = pages[currentPage] || "";

    previous.disabled = currentPage === 0;
    next.innerHTML = currentPage === pages.length - 1
      ? 'One last thing <span>♡</span>'
      : 'Next <span>→</span>';

    // Decorative floating details on every page.
    const decorations = reading.querySelectorAll(".floating-page-detail");
    decorations.forEach(el => el.remove());

    ["✧", "♡", "✿", "⋆", "❀"].forEach((symbol, i) => {
      const detail = document.createElement("span");
      detail.className = "floating-page-detail detail-" + i;
      detail.textContent = symbol;
      reading.appendChild(detail);
    });
  }

  function showEnding() {
    showingEnding = true;
    reading.classList.add("hidden");
    ending.classList.remove("hidden");
    ending.classList.remove("ending-enter");
    void ending.offsetWidth;
    ending.classList.add("ending-enter");
    launchEndingHearts();
  }

  function launchEndingHearts() {
    if (ending.dataset.heartsStarted) return;
    ending.dataset.heartsStarted = "yes";

    for (let i = 0; i < 18; i++) {
      const heart = document.createElement("span");
      heart.className = "ending-floating-heart";
      heart.textContent = ["♥", "♡", "✧"][i % 3];
      heart.style.left = Math.random() * 100 + "%";
      heart.style.animationDelay = Math.random() * 5 + "s";
      heart.style.animationDuration = (5 + Math.random() * 5) + "s";
      ending.appendChild(heart);
    }
  }

  card.querySelector("#openHeartBtn").addEventListener("click", () => {
    overlay.classList.add("heart-reveal-active");

    setTimeout(() => {
      cover.classList.add("cover-opening");
    }, 550);

    setTimeout(() => {
      cover.classList.add("hidden");
      overlay.classList.remove("heart-reveal-active");
      renderPage();
    }, 1700);
  });

  previous.addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage--;
      renderPage();
    }
  });

  next.addEventListener("click", () => {
    if (currentPage < pages.length - 1) {
      currentPage++;
      renderPage();
    } else {
      showEnding();
    }
  });

  card.querySelector("#endingPrevious").addEventListener("click", () => {
    currentPage = pages.length - 1;
    renderPage();
  });

  const newYearTrigger = card.querySelector("#newYearTrigger");
  const celebration = card.querySelector("#newYearCelebration");
  const fireworkStage = card.querySelector("#fireworkStage");

  newYearTrigger.addEventListener("click", () => {
    newYearTrigger.classList.add("trigger-hidden");
    celebration.classList.remove("hidden");
    celebration.classList.add("celebration-active");

    const symbols = ["♥", "♡", "✦", "✧", "✿", "❀", "★", "•"];
    const colours = [
      "#ff8db5", "#ffd166", "#ffb7d5",
      "#ffffff", "#d9a7ff", "#ff7096"
    ];

    // Cute fireworks exploding at random positions.
    function launchFirework() {
      const x = 12 + Math.random() * 76;
      const y = 12 + Math.random() * 65;

      const burst = document.createElement("div");
      burst.className = "cute-firework";
      burst.style.left = x + "%";
      burst.style.top = y + "%";

      for (let i = 0; i < 22; i++) {
        const particle = document.createElement("span");
        const angle = (Math.PI * 2 * i) / 22;
        const distance = 45 + Math.random() * 65;

        particle.className = "firework-particle";
        particle.textContent =
          symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.setProperty("--x", Math.cos(angle) * distance + "px");
        particle.style.setProperty("--y", Math.sin(angle) * distance + "px");
        particle.style.color =
          colours[Math.floor(Math.random() * colours.length)];

        burst.appendChild(particle);
      }

      fireworkStage.appendChild(burst);
      setTimeout(() => burst.remove(), 1600);
    }

    // Initial fireworks and continuous gentle bursts.
    for (let i = 0; i < 9; i++) {
      setTimeout(launchFirework, i * 260);
    }

    const fireworkInterval = setInterval(launchFirework, 650);

    // Stop generating new fireworks after 15 seconds.
    setTimeout(() => clearInterval(fireworkInterval), 15000);
  });
}

// Preview mode: always open immediately.
showSurprise();

/* =====================================
   NATURAL FALLING LEAVES
===================================== */

const leafContainer = document.getElementById("fallingLeaves");

if (leafContainer) {
  const leafShapes = ["🍂", "🍃", "❧", "✿"];

  for (let i = 0; i < 24; i++) {
    const leaf = document.createElement("span");

    leaf.className = "garden-leaf";
    leaf.textContent = leafShapes[
      Math.floor(Math.random() * leafShapes.length)
    ];

    // Start near the tree, on the right side.
    leaf.style.left = (55 + Math.random() * 48) + "%";

    // Give every leaf a slightly different journey.
    leaf.style.animationDuration = (8 + Math.random() * 9) + "s";
    leaf.style.animationDelay = (-Math.random() * 15) + "s";
    leaf.style.fontSize = (12 + Math.random() * 12) + "px";

    leafContainer.appendChild(leaf);
  }
}

/* =====================================
   AUTOMATIC BACKGROUND MUSIC
===================================== */

const backgroundMusic = document.getElementById("bgMusic");

if (backgroundMusic) {
  backgroundMusic.volume = 0.45;

  let musicStarted = false;

  async function startBackgroundMusic() {
    if (musicStarted) return;

    try {
      await backgroundMusic.play();
      musicStarted = true;

      // Remove fallback listeners after successful playback.
      document.removeEventListener("click", startBackgroundMusic);
      document.removeEventListener("touchstart", startBackgroundMusic);
      document.removeEventListener("keydown", startBackgroundMusic);

    } catch (error) {
      // Browser may require the visitor to interact first.
      console.log("Music will start after the first interaction.");
    }
  }

  // Try immediately when the website opens.
  startBackgroundMusic();

  // Fallback for browsers that block autoplay.
  document.addEventListener("click", startBackgroundMusic);
  document.addEventListener("touchstart", startBackgroundMusic);
  document.addEventListener("keydown", startBackgroundMusic);
}
