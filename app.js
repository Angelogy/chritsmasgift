/* =====================================================================
   Personalization Config — Change YOUR_NAME to your real name!
   ===================================================================== */
const CONFIG = {
  girlfriendName: "Lai kimmuygech",
  fromName: "Your Name", // <-- Replace with your name!
  monthsTogether: 9,
};

/* =====================================================================
   Content Data: Sweet Notes, Open-When Cards, Coupons, Jar Notes
   ===================================================================== */
const LOVE_NOTES = [
  {
    category: "sweet",
    accent: "accent-pink",
    emoji: "🍓",
    tag: "Sweet",
    title: "My Favorite Person",
    body: "Out of every person in the whole world, my heart still chooses you every single morning and every single night.",
  },
  {
    category: "exam",
    accent: "accent-cyan",
    emoji: "📚",
    tag: "Exam Luck",
    title: "You're Going to Pass!",
    body: "I know how hard you've been studying, baby. Walk into that exam room with confidence — you are smart, prepared, and totally unstoppable!",
  },
  {
    category: "months",
    accent: "accent-gold",
    emoji: "🥂",
    tag: "9 Months",
    title: "Thank You for 9 Months",
    body: "Nine months of laughter, late-night talks, cute smiles, and loving each other more every day. Thank you for being mine.",
  },
  {
    category: "caring",
    accent: "accent-violet",
    emoji: "🫶",
    tag: "Caring",
    title: "Don't Forget to Rest",
    body: "Please drink enough water, eat properly, and give your cute brain some rest. Your health and happiness matter more than anything.",
  },
  {
    category: "sweet",
    accent: "accent-gold",
    emoji: "☀️",
    tag: "Cute",
    title: "That Smile Though",
    body: "Your smile is literally my favorite view. One tiny smile from you can instantly turn my worst day into my best day.",
  },
  {
    category: "exam",
    accent: "accent-pink",
    emoji: "🍀",
    tag: "Exam Luck",
    title: "Lucky Star Charm",
    body: "Sending you 100% good luck, calm energy, and clear memory for every single question on your test. You've got this, Lai kimmuygech!",
  },
  {
    category: "caring",
    accent: "accent-cyan",
    emoji: "🧣",
    tag: "Caring",
    title: "I'm Always Here For You",
    body: "Whenever life feels heavy or stressful, remember you never have to carry it alone. My shoulder and my arms are always open for you.",
  },
  {
    category: "months",
    accent: "accent-pink",
    emoji: "🎀",
    tag: "9 Months",
    title: "Best Gift of the Year",
    body: "If Santa asked what I want this Christmas, I'd just hug you tighter — because having you for the past 9 months is already my favorite gift.",
  },
  {
    category: "sweet",
    accent: "accent-violet",
    emoji: "🧸",
    tag: "Sweet",
    title: "So Proud of You",
    body: "I'm proud of the way you keep trying, keep glowing, and stay so kind-hearted. Never doubt how wonderful you truly are.",
  },
  {
    category: "exam",
    accent: "accent-gold",
    emoji: "✨",
    tag: "Wishes",
    title: "Everything You See & Want",
    body: "I wish that every dream you see in your heart finds its way to you — great grades, bright opportunities, happy surprises, and endless blessings.",
  },
  {
    category: "caring",
    accent: "accent-pink",
    emoji: "🍵",
    tag: "Caring",
    title: "Be Gentle With Yourself",
    body: "You don't have to be perfect every second. You are allowed to take breaks, breathe softly, and just be proud of how far you've come.",
  },
  {
    category: "months",
    accent: "accent-cyan",
    emoji: "🌙",
    tag: "9 Months",
    title: "9 Months Down, Forever To Go",
    body: "Thank you for every sweet 'good morning', every 'good night', every silly joke, and every moment of patience. I can't wait for many more Christmases together.",
  },
  {
    category: "sweet",
    accent: "accent-cyan",
    emoji: "🦋",
    tag: "Cute",
    title: "Still Give Me Butterflies",
    body: "Even after 9 months, seeing your name pop up on my phone still gives me the cutest butterflies ever.",
  },
  {
    category: "exam",
    accent: "accent-violet",
    emoji: "🎯",
    tag: "Exam Luck",
    title: "Celebrate After Your Exam!",
    body: "As soon as your exam is over, let's celebrate! You deserve treats, hugs, laughs, and a super happy reward day.",
  },
  {
    category: "caring",
    accent: "accent-gold",
    emoji: "🤍",
    tag: "Lovely",
    title: "Safe With Me",
    body: "You are loved on your happy days, your sleepy days, your busy days, and even your grumpy days. Always, completely, unconditionally.",
  },
  {
    category: "months",
    accent: "accent-violet",
    emoji: "🎶",
    tag: "9 Months",
    title: "My Favorite Memories",
    body: "Every little memory we made over the last 9 months is tucked safely inside my heart like a glowing fairy light.",
  },
];

const OPEN_WHEN_CARDS = [
  {
    icon: "📖",
    title: "Open when you're studying",
    back: "Take a sip of water, stretch your shoulders, and remember how smart you are! I'm rooting for you so hard right now — you're gonna crush that exam! 💪🍀",
  },
  {
    icon: "🥺",
    title: "Open when you miss me",
    back: "Close your eyes for 3 seconds and feel a big warm hug from me. Text me right away because I probably miss you even more! ❤️",
  },
  {
    icon: "😴",
    title: "Open when you feel tired",
    back: "You've done enough for today, cutie. It's okay to rest and recharge. I'm so proud of you — sweet dreams and softest comfort for you! 🌙",
  },
  {
    icon: "🎄",
    title: "Open on Christmas morning",
    back: "MERRY CHRISTMAS, Lai kimmuygech! May today sparkle with love, warmth, yummy food, happy laughs, and every wish your heart desires! 🎁✨",
  },
  {
    icon: "💖",
    title: "Open when you need confidence",
    back: "You are gorgeous, brilliant, kind, and capable of achieving everything you see in your dreams. Don't shrink — shine bright, my star! 🌟",
  },
  {
    icon: "🥂",
    title: "Open to celebrate 9 months",
    back: "Happy 9 months together! Thank you for being my favorite adventure, my best friend, and the love of my life. Love u always! 🥰",
  },
];

const SURPRISE_COUPONS = [
  {
    coverIcon: "🎀",
    coverTitle: "Surprise Gift #1",
    badge: "Love Coupon • Unlimited",
    title: "Unlimited Warm Hugs & Kisses",
    desc: "Redeemable anytime, anywhere — especially after your exam or whenever you want extra coziness! 🤗",
  },
  {
    coverIcon: "🧋",
    coverTitle: "Surprise Gift #2",
    badge: "Love Coupon • Sweet Treat",
    title: "Your Favorite Drink & Snack Date",
    desc: "Boba, iced coffee, matcha, or dessert — your choice, my treat! You deserve all the yummy things! 🍰",
  },
  {
    coverIcon: "🎬",
    coverTitle: "Surprise Gift #3",
    badge: "Love Coupon • Cozy Night",
    title: "Movie Night (You Pick!)",
    desc: "Any movie or show you want to watch, zero complaints, maximum cuddles and snacks! 🍿",
  },
  {
    coverIcon: "🌸",
    coverTitle: "Surprise Gift #4",
    badge: "Love Coupon • Special",
    title: "Post-Exam Celebration Date",
    desc: "Once you finish your exam, we're going out to celebrate how hard you worked and how proud I am of you! 🎉",
  },
  {
    coverIcon: "💆‍♀️",
    coverTitle: "Surprise Gift #5",
    badge: "Love Coupon • Caring",
    title: "Stress-Free Pamper Day",
    desc: "Extra patience, gentle words, helping with anything you need, and treating you like the princess you are! 👑",
  },
  {
    coverIcon: "✨",
    coverTitle: "Surprise Gift #6",
    badge: "Love Coupon • Golden Ticket",
    title: "One Free Wish Granted",
    desc: "Tell me anything your cute heart wants to do together, and consider it already planned! 💫",
  },
];

const JAR_NOTES = [
  "I love how your voice makes everything feel calm and happy. 🎧💗",
  "You are literally the cutest human I have ever met. 🥺✨",
  "Thank you for loving me for 9 wonderful months! 🥂❤️",
  "You are going to pass your exam with AMAZING results! 📚🍀",
  "May you get every single thing your heart wishes for this year! 🌟",
  "Your laugh is my favorite sound in the entire universe. 😂💕",
  "I love you more than hot cocoa loves marshmallows! ☕🤍",
  "Every day with you feels like a cozy little Christmas miracle. 🎄",
  "You make me want to be the sweetest, best version of myself. 🫶",
  "Never forget: someone out here is super, hopelessly in love with you! 💌",
  "Even on boring days, talking to you makes everything sparkle. ✨",
  "I'm sending you a giant virtual forehead kiss right now! 😘",
];

const TREE_GIFTS = [
  "Gift #1: A huge box packed with 9 months of happy memories & infinite hugs! 🎁❤️",
  "Gift #2: A glowing Exam-Success Charm — calm mind, sharp memory, A+ energy! 📚🍀",
  "Gift #3: My wish that every single dream you see comes true — and a secret ticket to the Hologram Flower Garden! 🌸✨",
];

/* =====================================================================
   Init Personalization
   ===================================================================== */
function applyPersonalization() {
  document.querySelectorAll(".js-gf-name").forEach((el) => {
    el.textContent = CONFIG.girlfriendName;
  });
  document.querySelectorAll(".js-from-name").forEach((el) => {
    el.textContent = CONFIG.fromName;
  });
  document.title = `Merry Christmas, ${CONFIG.girlfriendName} ✨🎄`;
}

/* =====================================================================
   Gentle Web Audio Music Box ("We Wish You a Merry Christmas" motif)
   ===================================================================== */
const MusicBox = (() => {
  let ctx = null;
  let playing = false;
  let timer = null;
  let step = 0;

  const NOTES = {
    G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33,
    E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
  };

  // Sweet music-box melody sequence
  const MELODY = [
    ["G4", 1], ["C5", 1], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5],
    ["A4", 1], ["A4", 1], ["A4", 1],
    ["D5", 1], ["D5", 0.5], ["E5", 0.5], ["D5", 0.5], ["C5", 0.5],
    ["B4", 1], ["G4", 1], ["G4", 1],
    ["E5", 1], ["E5", 0.5], ["F5", 0.5], ["E5", 0.5], ["D5", 0.5],
    ["C5", 1], ["A4", 1], ["G4", 0.5], ["G4", 0.5],
    ["A4", 1], ["D5", 1], ["B4", 1], ["C5", 2],
  ];

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function chime(freq = 880, dur = 0.55, vol = 0.08) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const overtone = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    overtone.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    overtone.start(now);
    osc.stop(now + dur + 0.05);
    overtone.stop(now + dur + 0.05);
  }

  function playSparkle() {
    if (!ctx || ctx.state !== "running") return;
    chime(1046.5, 0.35, 0.05);
    setTimeout(() => chime(1318.5, 0.42, 0.04), 70);
    setTimeout(() => chime(1568, 0.55, 0.035), 140);
  }

  function tick() {
    if (!playing) return;
    const [name, beats] = MELODY[step % MELODY.length];
    chime(NOTES[name], 0.9, 0.065);
    step++;
    timer = setTimeout(tick, beats * 420);
  }

  function toggle(btn) {
    ensureCtx();
    playing = !playing;
    if (playing) {
      btn.classList.add("playing");
      btn.querySelector(".music-state").textContent = "Music On";
      tick();
    } else {
      clearTimeout(timer);
      btn.classList.remove("playing");
      btn.querySelector(".music-state").textContent = "Music Off";
    }
  }

  return { toggle, chime, playSparkle, ensureCtx };
})();

/* =====================================================================
   Sparkle / Heart Burst Particles
   ===================================================================== */
const fxLayer = document.getElementById("fx-layer");

function spawnBurst(x, y, count = 14, emojis = ["💖", "✨", "❄️", "💗", "🌟", "🎄"]) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx-particle";
    el.textContent = emojis[i % emojis.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const dist = 55 + Math.random() * 115;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 30;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.setProperty("--dx", `${dx}px`);
    el.style.setProperty("--dy", `${dy}px`);
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 90}deg`);
    el.style.setProperty("--dur", `${0.85 + Math.random() * 0.55}s`);
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1450);
  }
}

/* =====================================================================
   Snowfall Background Canvas
   ===================================================================== */
const Snow = (() => {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  let flakes = [];
  let boost = false;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function makeFlake(randomY = true) {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -10,
      r: 1.2 + Math.random() * 3.1,
      vy: 0.45 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.6,
      alpha: 0.3 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    };
  }

  function init() {
    resize();
    flakes = Array.from({ length: 85 }, () => makeFlake(true));
    window.addEventListener("resize", resize);
    requestAnimationFrame(loop);
  }

  function setBoost(on) {
    boost = on;
    const target = on ? 185 : 85;
    while (flakes.length < target) flakes.push(makeFlake(false));
    if (flakes.length > target) flakes.length = target;
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    const speedMult = boost ? 1.85 : 1;
    for (const f of flakes) {
      f.phase += 0.015;
      f.y += f.vy * speedMult;
      f.x += f.vx + Math.sin(f.phase) * 0.35;
      if (f.y > h + 10) {
        f.y = -8;
        f.x = Math.random() * w;
      }
      if (f.x > w + 10) f.x = -8;
      if (f.x < -10) f.x = w + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 248, 252, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }

  return { init, setBoost, isBoost: () => boost };
})();

/* =====================================================================
   Page Routing
   ===================================================================== */
function switchPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.querySelectorAll(".nav-tab").forEach((t) => {
    const active = t.dataset.page === pageId;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "flowers" && window.HologramGarden) {
    setTimeout(() => window.HologramGarden.activate(), 60);
  }
}

/* =====================================================================
   Render Notes, Flip Cards, Coupons
   ===================================================================== */
function renderNotes(filter = "all") {
  const grid = document.getElementById("notes-grid");
  const list = filter === "all" ? LOVE_NOTES : LOVE_NOTES.filter((n) => n.category === filter);
  grid.innerHTML = list
    .map(
      (n, idx) => `
      <article class="note-card ${n.accent}" style="animation-delay:${idx * 0.035}s">
        <div class="note-top">
          <span class="note-emoji">${n.emoji}</span>
          <span class="note-tag">${n.tag}</span>
        </div>
        <h4 class="note-title">${n.title}</h4>
        <p class="note-body">${n.body}</p>
      </article>`
    )
    .join("");
}

function renderOpenWhen() {
  const grid = document.getElementById("open-when-grid");
  grid.innerHTML = OPEN_WHEN_CARDS.map(
    (c) => `
    <div class="flip-card" role="button" tabindex="0" aria-label="${c.title}">
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <div class="flip-ico">${c.icon}</div>
          <h4>${c.title}</h4>
          <span>Tap to flip 💌</span>
        </div>
        <div class="flip-face flip-back">
          ${c.back}
        </div>
      </div>
    </div>`
  ).join("");

  grid.querySelectorAll(".flip-card").forEach((card) => {
    const flip = (e) => {
      card.classList.toggle("flipped");
      const r = card.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 8, ["💗", "✨", "🌸"]);
      MusicBox.playSparkle();
    };
    card.addEventListener("click", flip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flip(e);
      }
    });
  });
}

function renderCoupons() {
  const grid = document.getElementById("coupon-grid");
  grid.innerHTML = SURPRISE_COUPONS.map(
    (c) => `
    <div class="coupon-card" role="button" tabindex="0" aria-label="Unwrap ${c.coverTitle}">
      <div class="coupon-cover">
        <div class="coupon-cover-ico">${c.coverIcon}</div>
        <strong>${c.coverTitle}</strong>
        <span>Tap to unwrap ✨</span>
      </div>
      <div class="coupon-inside">
        <span class="c-badge">${c.badge}</span>
        <h4>${c.title}</h4>
        <p>${c.desc}</p>
      </div>
    </div>`
  ).join("");

  grid.querySelectorAll(".coupon-card").forEach((card) => {
    const unwrap = () => {
      if (card.classList.contains("unwrapped")) return;
      card.classList.add("unwrapped");
      const r = card.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 18, ["🎉", "💖", "✨", "🎁", "🌟"]);
      MusicBox.playSparkle();
    };
    card.addEventListener("click", unwrap);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        unwrap();
      }
    });
  });
}

/* =====================================================================
   Tree Interactions
   ===================================================================== */
function showTreeToast(msg) {
  const toast = document.getElementById("tree-toast");
  toast.textContent = msg;
  toast.classList.remove("pop");
  void toast.offsetWidth;
  toast.classList.add("pop");
}

function bindTreeEvents() {
  const tree = document.getElementById("christmas-tree");
  const lightsBtn = document.getElementById("toggle-lights-btn");
  const shakeBtn = document.getElementById("shake-tree-btn");
  const snowBtn = document.getElementById("snow-boost-btn");

  lightsBtn.addEventListener("click", () => {
    const on = tree.classList.toggle("lights-on");
    lightsBtn.textContent = on ? "💡 Lights: On" : "💡 Lights: Off";
    showTreeToast(on ? "Fairy lights glowing just for you! ✨" : "Soft cozy moonlight mode 🌙");
    MusicBox.playSparkle();
  });

  shakeBtn.addEventListener("click", () => {
    tree.classList.remove("shaking");
    void tree.offsetWidth;
    tree.classList.add("shaking");
    const r = tree.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top + r.height * 0.42, 24, ["❄️", "✨", "💖", "⭐", "🎄"]);
    showTreeToast("Whoaa! So much Christmas magic & love just for Lai kimmuygech! ✨💖");
    MusicBox.playSparkle();
  });

  snowBtn.addEventListener("click", () => {
    const next = !Snow.isBoost();
    Snow.setBoost(next);
    snowBtn.textContent = next ? "❄️ Soft Snow" : "❄️ More Snow";
    showTreeToast(next ? "Let it snow, let it snow, let it snow! ❄️" : "Gentle snowfall restored 🌨️");
  });

  tree.querySelectorAll(".ornament, .tree-star").forEach((el) => {
    el.addEventListener("click", (e) => {
      const wish = el.dataset.wish || "Sending you sweet Christmas love! 💖";
      showTreeToast(wish);
      spawnBurst(e.clientX, e.clientY, 14, ["✨", "💖", "🌟", "💗"]);
      MusicBox.playSparkle();
    });
  });

  tree.querySelectorAll(".tree-gift").forEach((el) => {
    el.addEventListener("click", (e) => {
      const idx = Number(el.dataset.gift || 0);
      showTreeToast(TREE_GIFTS[idx]);
      spawnBurst(e.clientX, e.clientY, 20, ["🎁", "🎉", "💖", "✨"]);
      MusicBox.playSparkle();
    });
  });
}

/* =====================================================================
   Wish Lanterns & Jar Notes & Exam Luck
   ===================================================================== */
function bindExtraInteractions() {
  // Intro gift box reveal
  const intro = document.getElementById("intro-overlay");
  const openBtn = document.getElementById("open-gift-btn");
  openBtn.addEventListener("click", (e) => {
    openBtn.classList.add("opening");
    const r = openBtn.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 34, ["💖", "✨", "🎄", "❄️", "🎁", "🌟", "🌸"]);
    MusicBox.ensureCtx();
    MusicBox.playSparkle();
    setTimeout(() => intro.classList.add("hidden"), 480);
  });

  // Navigation tabs & goto buttons
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchPage(tab.dataset.page));
  });
  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchPage(btn.dataset.goto));
  });

  // Music toggle
  document.getElementById("music-toggle").addEventListener("click", (e) => {
    MusicBox.toggle(e.currentTarget);
  });

  // Sticker boops
  document.getElementById("sticker-bunny-card").addEventListener("click", (e) => {
    spawnBurst(e.clientX, e.clientY, 16, ["🐰", "🤍", "💖", "✨"]);
    showTreeToast("Bunny sends Lai kimmuygech a giant squishy Christmas hug! 🤍🎁");
    MusicBox.playSparkle();
  });
  document.getElementById("sticker-couple-card").addEventListener("click", (e) => {
    spawnBurst(e.clientX, e.clientY, 16, ["🧸", "🐱", "💗", "✨"]);
    showTreeToast("Happy 9 months of cozy cuddles and sweet laughs together! 🥹💞");
    MusicBox.playSparkle();
  });

  // Magic burst button
  document.getElementById("magic-burst-btn").addEventListener("click", (e) => {
    spawnBurst(e.clientX, e.clientY, 26, ["💖", "✨", "🌸", "⭐", "🎄", "💗"]);
    const msgs = [
      "You are the cutest gift in my entire life! 🎁💖",
      "Good luck on your exam — you've got this, baby! 🍀📚",
      "Thank you for 9 magical months together! 🥂✨",
      "I love you more than words can fit on a screen! 💗",
    ];
    showTreeToast(msgs[Math.floor(Math.random() * msgs.length)]);
    MusicBox.playSparkle();
  });

  // Notes filter
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderNotes(chip.dataset.filter);
    });
  });

  // Exam luck booster
  let luckCount = 0;
  document.getElementById("exam-luck-btn").addEventListener("click", (e) => {
    luckCount++;
    document.getElementById("luck-counter").textContent = `Luck sent: ${luckCount}x 🍀`;
    spawnBurst(e.clientX, e.clientY, 22, ["🍀", "📚", "✨", "⭐", "💯", "💖"]);
    MusicBox.playSparkle();
  });

  // Jar of love notes
  let jarIdx = -1;
  document.getElementById("pull-jar-btn").addEventListener("click", (e) => {
    jarIdx = (jarIdx + 1) % JAR_NOTES.length;
    const display = document.getElementById("jar-note-display");
    display.textContent = JAR_NOTES[jarIdx];
    display.classList.remove("bounce");
    void display.offsetWidth;
    display.classList.add("bounce");
    spawnBurst(e.clientX, e.clientY, 12, ["💗", "✨", "🫙", "🌸"]);
    MusicBox.playSparkle();
  });

  // Wish lantern release
  const wishInput = document.getElementById("wish-input");
  const wishSky = document.getElementById("wish-sky");
  function releaseWish() {
    const text = wishInput.value.trim();
    if (!text) {
      wishInput.focus();
      wishInput.placeholder = "Type a wish first, cutie ✨";
      return;
    }
    const hint = wishSky.querySelector(".wish-sky-hint");
    if (hint) hint.style.display = "none";

    const lantern = document.createElement("div");
    lantern.className = "wish-lantern";
    lantern.textContent = `🏮 ${text}`;
    lantern.style.left = `${16 + Math.random() * 68}%`;
    lantern.style.setProperty("--sway", `${(Math.random() > 0.5 ? 1 : -1) * (14 + Math.random() * 24)}px`);
    wishSky.appendChild(lantern);
    setTimeout(() => lantern.remove(), 11200);

    const r = wishSky.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top + r.height * 0.75, 16, ["✨", "🏮", "⭐", "💖"]);
    MusicBox.playSparkle();
    wishInput.value = "";
    wishInput.placeholder = "Make another wish ✨";
  }

  document.getElementById("release-wish-btn").addEventListener("click", releaseWish);
  wishInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") releaseWish();
  });
}

/* =====================================================================
   Boot
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyPersonalization();
  Snow.init();
  renderNotes("all");
  renderOpenWhen();
  renderCoupons();
  bindTreeEvents();
  bindExtraInteractions();
});
