const UNLOCK_RADIUS_METERS = 65;
const OVERRIDE_PASSWORD = "281226";

const HOME_CALL_RIDDLE = `Where ancient guardians keep their watch,
And forgotten kingdoms meet the modern world.
Beneath the earth, iron steeds carry souls,
While above, old stones guard untold tales.

Seek the threshold between two worlds,
Where fate first began to weave our souls.

For every great tale has a beginning. 🏰`;

const FINAL_LETTER_RIDDLE = `To my dearest knight, whose heart I hold,
You turned my ordinary days to gold.
Through ancient streets and skies of rain,
You made me cherish joy and pain.

From timid glances to words unspoken,
From frozen hearts to promises woven.
Every little moment, every place we knew,
Has become a treasured part of me and you.

If time should pass and kingdoms fall,
If seasons change and shadows call,
I'd find you still, through every land,
And choose you once more, to walk hand in hand.

For you are not merely part of my story,
You are my favourite chapter, my sweetest glory.

And if I were given a thousand lifetimes to roam,
In every one, my heart would find its way home — to you.`;

const QUEST_LEVELS = [
  {
    level: 1,
    name: "İçərişəhər Metro",
    lat: 40.36595,
    lng: 49.83160,
    riddle: `A silent guardian with a thousand faces,
Counts the moments, yet never moves.
Its golden hands command no armies,
Yet all who pass remain bound by its rhythm.

Seek the keeper of passing hours,
Where our paths shall cross once more.

For even time bows before destiny. ⏳`
  },
  {
    level: 2,
    name: "Philarmonia Wall Clock",
    lat: 40.36365,
    lng: 49.83285,
    riddle: `Where crowns have fallen, yet stones remain,
And whispers of monarchs haunt the domain.
Beneath the gaze of a kingdom long gone,
A silent little blessing was bestowed upon one.

No lips met lips, yet hearts drew near,
A fleeting touch, still held so dear.

Seek the fortress where time keeps its secrets,
And find the place where affection first left its mark.`
  },
  {
    level: 3,
    name: "Şirvanşahlar Sarayı",
    lat: 40.36656,
    lng: 49.83304,
    riddle: `Where ancient passages guard secrets untold,
And silent stones remember stories of old.
A heart once gathered courage to speak,
Yet time stole the words it longed to release.

Seek the gate where a confession lay concealed,
A promise left unspoken, a truth unrevealed.

For some words are merely waiting for their destined hour.`
  },
  {
    level: 4,
    name: "Murad Qapısı",
    lat: 40.36602,
    lng: 49.83383,
    riddle: `Where merchants gather and treasures gleam,
Amongst a thousand things, lives a favourite scene.
A knight dressed in splendour, forever in my eyes,
And a maiden in borrowed comfort, beneath oversized disguise.

Beside a looking glass, a moment was caught,
A picture more precious than gold ever bought.

Seek the place where reflections keep,
A memory that my heart shall always keep.`
  },
  {
    level: 5,
    name: "Central Bazaar İçərişəhər",
    lat: 40.36555,
    lng: 49.83637,
    riddle: `Where a lonely maiden stands in stone,
Guarding a thousand years alone.
Beneath the heavens, the skies once wept,
While words grew deeper than secrets kept.

Two souls stood still beneath the rain,
And spoke of things beyond the ordinary plain.
A captured moment, forever framed,
A photograph no passing years can tame.

Seek the guardian who witnessed our tears,
And holds a memory dear through all the years.`
  },
  {
    level: 6,
    name: "Qız Qalası",
    lat: 40.36618,
    lng: 49.83725,
    riddle: `Where royal gardens once welcomed the night,
And leaves danced softly beneath the moonlight.
After a day worthy of a tale,
Two souls found rhythm along a hidden trail.

No orchestra played, no kingdom cheered,
Yet the sweetest melody appeared.
Seek the garden where our footsteps swayed,
And where our first dance was quietly made.

For some dances need no music, only two hearts. 🌙❤️`
  },
  {
    level: 7,
    name: "Xan Bağı",
    lat: 40.36802,
    lng: 49.83696,
    riddle: `Where autumn shadows embrace the night,
And wandering souls find warmth in twilight.
Beneath its trees, two hearts laid bare,
Revealing the truths they were afraid to share.

It witnessed tears no stranger could see,
And a night of disguises, wild and free.
Seek the garden that holds both sorrow and delight,
Where Halloween met confessions beneath the night.

For some places hold the feelings words cannot contain. 🎃🖤`
  },
  {
    level: 8,
    name: "Sabir Bağı",
    lat: 40.36879,
    lng: 49.83480,
    riddle: `Where ancient empires sleep behind glass,
And mighty conquerors watch time pass.
A king who once dreamed the world to claim,
Was meant to witness the birth of a flame.

Two souls, not yet bound by love's decree,
Stood where history guards its memory.
A heart had words it longed to reveal,
But some confessions take time to become real.

Seek the halls where a conqueror reigns,
Where an unspoken confession still remains.

Even Alexander could not command the perfect moment. 👑❤️`
  },
  {
    level: 9,
    name: "Tarix Muzeyi",
    lat: 40.36950,
    lng: 49.84012,
    riddle: `Within an ancient quarter, where narrow paths entwine,
A hidden little corner witnessed fate's design.
At last, the words that once lay veiled,
Were spoken where courage finally prevailed.

One heart confessed what it had kept inside,
The other stood frozen, unable to reply.
Not from sorrow, fear, or fright,
But joy too great to set words alight.

Audentes fortuna iuvat —
Fortune favours those who dare.

Seek the place where silence became a confession,
And a frozen heart found its sweetest possession.`
  },
  {
    level: 10,
    name: "Our Tower",
    lat: 40.36580,
    lng: 49.83172,
    riddle: `Within a realm where moments are bought,
And time itself is all that is sought.
Two souls, surrounded by their trusted few,
Shared a beginning neither quite knew.

Amongst laughter, friendship, and playful delight,
A hidden story began that night.
A written relic remains in its keep,
A little memory the walls still sleep.

Seek the haven where our first chapter was played,
And find the words our younger selves once laid.

For some memories fade, but ink remembers forever.`
  },
  {
    level: 11,
    name: "Concept Anticafe (\"Bohem\")",
    lat: 40.36816,
    lng: 49.83198,
    riddle: `Where weary travellers gather to dine,
And earthly delights await in line.
Lay down your armour, let hunger cease,
For the next chapter begins with a feast.

Even knights must pause their quests to break bread. 🍷🏰`
  },
  {
    level: 12,
    name: "Baqur Restaurant",
    lat: 40.36463,
    lng: 49.83456,
    riddle: `Where weary knights lay down their swords,
And treasures await without a hoard.
A final chamber holds secrets unseen,
Wrapped in mysteries, waiting between.

Here lies no dragon, no crown to claim,
But little tokens bearing my name.
Unveil what fate has brought your way,
And let the final chapter begin today.

For the greatest treasures are not found, but given by the heart.`
  },
  {
    level: 13,
    name: "Vista Mood Anticafe",
    lat: 40.36777,
    lng: 49.83398,
    riddle: `You have arrived at the final chamber of our quest, my dearest knight. Every step through the ancient walls has led you here.`
  }
];

const state = {
  started: false,
  unlockedCount: 0,
  userCoords: null,
  userAccuracy: null,
  watchId: null
};

// =========================================================
// AMBIENT FLOATING GOLDEN EMBERS & STARDUST
// =========================================================
const ambientCanvas = document.getElementById("ambient-canvas");
const ambientCtx = ambientCanvas.getContext("2d");
let embers = [];

function initEmbers() {
  ambientCanvas.width = window.innerWidth;
  ambientCanvas.height = window.innerHeight;
  const count = Math.min(60, Math.floor(window.innerWidth / 22));
  embers = Array.from({ length: count }, () => ({
    x: Math.random() * ambientCanvas.width,
    y: Math.random() * ambientCanvas.height,
    r: 1 + Math.random() * 2.3,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -0.25 - Math.random() * 0.55,
    alpha: 0.25 + Math.random() * 0.65,
    gold: Math.random() > 0.3
  }));
}

function animateEmbers() {
  ambientCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);

  for (const p of embers) {
    p.x += p.vx;
    p.y += p.vy;

    if (p.y < -10) {
      p.y = ambientCanvas.height + 10;
      p.x = Math.random() * ambientCanvas.width;
    }
    if (p.x < -10) p.x = ambientCanvas.width + 10;
    if (p.x > ambientCanvas.width + 10) p.x = -10;

    ambientCtx.beginPath();
    ambientCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ambientCtx.fillStyle = p.gold
      ? `rgba(255, 232, 173, ${p.alpha})`
      : `rgba(255, 92, 112, ${p.alpha * 0.85})`;
    ambientCtx.fill();
  }

  requestAnimationFrame(animateEmbers);
}

initEmbers();
animateEmbers();

// =========================================================
// PITCH BLACK TORCH / FLASHLIGHT CANVAS
// =========================================================
const introOverlay = document.getElementById("intro-overlay");
const flashlightCanvas = document.getElementById("flashlight-canvas");
const ctx = flashlightCanvas.getContext("2d");
const startQuestBtn = document.getElementById("start-quest-btn");
const quickStartBtn = document.getElementById("quick-start-btn");
const questApp = document.getElementById("quest-app");
const heartsScreenCanvas = document.getElementById("hearts-screen-canvas");

const pointer = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  active: false
};

function resizeAllCanvases() {
  flashlightCanvas.width = window.innerWidth;
  flashlightCanvas.height = window.innerHeight;
  if (heartsScreenCanvas) {
    heartsScreenCanvas.width = window.innerWidth;
    heartsScreenCanvas.height = window.innerHeight;
  }
  initEmbers();
  drawFlashlight();
}

function drawFlashlight() {
  if (state.started) return;

  const w = flashlightCanvas.width;
  const h = flashlightCanvas.height;

  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, w, h);

  if (pointer.active) {
    const radius = Math.min(w, h) * 0.26;
    const gradient = ctx.createRadialGradient(
      pointer.x,
      pointer.y,
      radius * 0.1,
      pointer.x,
      pointer.y,
      radius
    );
    gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
    gradient.addColorStop(0.55, "rgba(0, 0, 0, 0.75)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function updatePointer(clientX, clientY) {
  pointer.x = clientX;
  pointer.y = clientY;
  pointer.active = true;
  drawFlashlight();
}

introOverlay.addEventListener("pointermove", (e) => updatePointer(e.clientX, e.clientY));
introOverlay.addEventListener("pointerdown", (e) => updatePointer(e.clientX, e.clientY));
introOverlay.addEventListener(
  "touchmove",
  (e) => {
    if (e.touches.length > 0) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  },
  { passive: true }
);
introOverlay.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length > 0) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  },
  { passive: true }
);

window.addEventListener("resize", resizeAllCanvases);
resizeAllCanvases();

// =========================================================
// MEDIEVAL CARTOGRAPHER MAP & LIVE GPS MARKER
// =========================================================
let realmMap = null;
let knightMarker = null;
let accuracyCircle = null;
let stopLayerGroup = null;
let trailPolyline = null;
const centerGpsBtn = document.getElementById("center-gps-btn");

function initMedievalMap() {
  if (realmMap || typeof L === "undefined") return;

  realmMap = L.map("medieval-map", {
    center: [40.3666, 49.8348],
    zoom: 16,
    zoomControl: true
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(realmMap);

  stopLayerGroup = L.layerGroup().addTo(realmMap);
  updateMapStopsAndTrail();
}

function updateMapStopsAndTrail() {
  if (!realmMap || !stopLayerGroup) return;

  stopLayerGroup.clearLayers();
  if (trailPolyline) {
    realmMap.removeLayer(trailPolyline);
    trailPolyline = null;
  }

  const unlockedCoords = [];

  QUEST_LEVELS.forEach((item, index) => {
    const isUnlocked = index < state.unlockedCount;
    if (!isUnlocked) return;

    const coord = [item.lat, item.lng];
    unlockedCoords.push(coord);

    const iconHtml = `
      <div class="realm-pin unlocked">
        <span>${item.level}</span>
      </div>
    `;

    const pinIcon = L.divIcon({
      html: iconHtml,
      className: "",
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    const marker = L.marker(coord, { icon: pinIcon }).addTo(stopLayerGroup);
    marker.bindPopup(`<strong>Level ${item.level}: ${item.name}</strong>`);
  });

  if (unlockedCoords.length >= 2) {
    trailPolyline = L.polyline(unlockedCoords, {
      color: "#b45309",
      weight: 4,
      dashArray: "7 7",
      opacity: 0.9
    }).addTo(realmMap);
  }
}

function updateKnightOnMap(centerView = false) {
  if (!realmMap || !state.userCoords) return;

  const latLng = [state.userCoords.lat, state.userCoords.lng];

  if (!knightMarker) {
    const knightIcon = L.divIcon({
      html: `
        <div class="knight-gps-pin">
          <div class="knight-gps-ring"></div>
          <div class="knight-gps-core"></div>
        </div>
      `,
      className: "",
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    knightMarker = L.marker(latLng, { icon: knightIcon, zIndexOffset: 500 })
      .addTo(realmMap)
      .bindPopup("<strong>You (Knight's Live GPS)</strong>");
  } else {
    knightMarker.setLatLng(latLng);
  }

  const radiusVal = state.userAccuracy ? Math.min(Math.max(state.userAccuracy, 12), 120) : 25;
  if (!accuracyCircle) {
    accuracyCircle = L.circle(latLng, {
      radius: radiusVal,
      color: "#0284c7",
      fillColor: "#38bdf8",
      fillOpacity: 0.16,
      weight: 1.5
    }).addTo(realmMap);
  } else {
    accuracyCircle.setLatLng(latLng).setRadius(radiusVal);
  }

  if (centerView) {
    realmMap.setView(latLng, Math.max(realmMap.getZoom(), 16), { animate: true });
  }
}

centerGpsBtn.addEventListener("click", () => {
  if (!realmMap) return;
  realmMap.invalidateSize();
  if (state.userCoords) {
    updateKnightOnMap(true);
  } else {
    requestGpsOnce();
  }
});

// =========================================================
// LEVEL UNLOCK CELEBRATION & CONFETTI BURST
// =========================================================
const celebrationOverlay = document.getElementById("celebration-overlay");
const celebrationTitle = document.getElementById("celebration-title");
const celebrationPlace = document.getElementById("celebration-place");
const continueQuestBtn = document.getElementById("continue-quest-btn");
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");

let confettiPieces = [];
let confettiAnimId = null;

function launchCelebration(levelObj) {
  celebrationTitle.textContent = `Level ${levelObj.level} Unsealed!`;
  celebrationPlace.textContent = levelObj.name;
  celebrationOverlay.classList.remove("hidden");

  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const colors = ["#ffe8ad", "#e8b954", "#ff4d6d", "#c42742", "#7effdb", "#38bdf8"];
  confettiPieces = Array.from({ length: 140 }, () => ({
    x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 150,
    y: confettiCanvas.height * 0.45,
    vx: (Math.random() - 0.5) * 14,
    vy: -5 - Math.random() * 11,
    size: 5 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    isHeart: Math.random() > 0.7
  }));

  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

  function tickConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    for (const c of confettiPieces) {
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.26;
      c.vx *= 0.99;
      c.rotation += c.vRot;

      confettiCtx.save();
      confettiCtx.translate(c.x, c.y);
      confettiCtx.rotate(c.rotation);
      confettiCtx.fillStyle = c.color;

      if (c.isHeart) {
        confettiCtx.font = `${Math.round(c.size * 2.1)}px serif`;
        confettiCtx.fillText("♥", -c.size / 2, c.size / 2);
      } else {
        confettiCtx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.65);
      }

      confettiCtx.restore();
    }

    confettiAnimId = requestAnimationFrame(tickConfetti);
  }

  tickConfetti();
}

continueQuestBtn.addEventListener("click", () => {
  celebrationOverlay.classList.add("hidden");
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
  if (realmMap) {
    setTimeout(() => realmMap.invalidateSize(), 60);
  }
});

// =========================================================
// FULL-SCREEN HEARTS STORM FOR FINAL LETTER
// =========================================================
const heartsCtx = heartsScreenCanvas.getContext("2d");
const heartGlyphs = ["❤️", "💖", "💕", "💗", "💘", "💝"];
let screenHearts = [];
let heartsAnimId = null;

function createHeartParticle(randomY = false) {
  return {
    x: Math.random() * heartsScreenCanvas.width,
    y: randomY ? Math.random() * heartsScreenCanvas.height : heartsScreenCanvas.height + 30,
    size: 16 + Math.random() * 26,
    vy: 1.1 + Math.random() * 2.4,
    swaySpeed: 0.015 + Math.random() * 0.025,
    swayAmp: 0.6 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    rotation: (Math.random() - 0.5) * 0.45,
    glyph: heartGlyphs[Math.floor(Math.random() * heartGlyphs.length)],
    opacity: 0.65 + Math.random() * 0.35
  };
}

function startFullScreenHearts() {
  heartsScreenCanvas.width = window.innerWidth;
  heartsScreenCanvas.height = window.innerHeight;

  const totalHearts = Math.min(145, Math.max(75, Math.floor(window.innerWidth / 10)));
  screenHearts = Array.from({ length: totalHearts }, () => createHeartParticle(true));

  if (heartsAnimId) cancelAnimationFrame(heartsAnimId);

  function renderHearts() {
    heartsCtx.clearRect(0, 0, heartsScreenCanvas.width, heartsScreenCanvas.height);

    for (const h of screenHearts) {
      h.phase += h.swaySpeed;
      h.y -= h.vy;
      h.x += Math.sin(h.phase) * h.swayAmp;

      if (h.y < -45) {
        const fresh = createHeartParticle(false);
        Object.assign(h, fresh);
      }

      heartsCtx.save();
      heartsCtx.globalAlpha = h.opacity;
      heartsCtx.translate(h.x, h.y);
      heartsCtx.rotate(h.rotation + Math.sin(h.phase) * 0.14);
      heartsCtx.font = `${Math.round(h.size)}px serif`;
      heartsCtx.textAlign = "center";
      heartsCtx.textBaseline = "middle";
      heartsCtx.fillText(h.glyph, 0, 0);
      heartsCtx.restore();
    }

    heartsAnimId = requestAnimationFrame(renderHearts);
  }

  renderHearts();
}

function stopFullScreenHearts() {
  if (heartsAnimId) {
    cancelAnimationFrame(heartsAnimId);
    heartsAnimId = null;
  }
  heartsCtx.clearRect(0, 0, heartsScreenCanvas.width, heartsScreenCanvas.height);
}

// =========================================================
// QUEST FLOW, GPS, PASSWORD BYPASS & FINAL LETTER
// =========================================================
const progressBadge = document.getElementById("progress-badge");
const journeyPercent = document.getElementById("journey-percent");
const journeyFill = document.getElementById("journey-fill");
const knightRunner = document.getElementById("knight-runner");

const gpsStatusDot = document.querySelector(".status-dot");
const gpsStatusText = document.getElementById("gps-status-text");
const refreshGpsBtn = document.getElementById("refresh-gps-btn");
const openPassBtn = document.getElementById("open-pass-btn");

const activeTrialTag = document.getElementById("active-trial-tag");
const activeTrialHeading = document.getElementById("active-trial-heading");
const activeTrialRiddle = document.getElementById("active-trial-riddle");
const finaleCtaWrap = document.getElementById("finale-cta-wrap");
const openFinaleLetterBtn = document.getElementById("open-finale-letter-btn");
const gpsReadout = document.getElementById("gps-readout");
const activeTargetName = document.getElementById("active-target-name");
const activeDistance = document.getElementById("active-distance");
const gpsFeedback = document.getElementById("gps-feedback");
const levelsContainer = document.getElementById("levels-container");

const passwordModal = document.getElementById("password-modal");
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const passwordError = document.getElementById("password-error");
const cancelPassBtn = document.getElementById("cancel-pass-btn");

const finaleModal = document.getElementById("finale-modal");
const finaleLetterText = document.getElementById("finale-letter-text");
const closeFinaleBtn = document.getElementById("close-finale-btn");

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function unlockNextLevel(methodLabel) {
  if (state.unlockedCount >= QUEST_LEVELS.length) return;
  const unlockedItem = QUEST_LEVELS[state.unlockedCount];
  state.unlockedCount += 1;
  gpsFeedback.textContent = `${methodLabel} Level ${state.unlockedCount} (${unlockedItem.name}) is now unsealed!`;
  renderQuest();
  launchCelebration(unlockedItem);
}

function evaluateProximity() {
  if (state.unlockedCount >= QUEST_LEVELS.length) return;
  if (!state.userCoords) return;

  const target = QUEST_LEVELS[state.unlockedCount];
  const dist = haversineMeters(
    state.userCoords.lat,
    state.userCoords.lng,
    target.lat,
    target.lng
  );
  activeDistance.textContent = `${Math.round(dist)} m`;

  if (dist <= UNLOCK_RADIUS_METERS) {
    unlockNextLevel("GPS confirmed arrival!");
  }
}

function applyGpsFix(pos, shouldCenter = false) {
  state.userCoords = {
    lat: pos.coords.latitude,
    lng: pos.coords.longitude
  };
  state.userAccuracy = pos.coords.accuracy || null;
  gpsStatusDot.className = "status-dot unlocked-pulse";
  gpsStatusText.textContent = `Live GPS: ${state.userCoords.lat.toFixed(5)}, ${state.userCoords.lng.toFixed(5)}`;
  updateKnightOnMap(shouldCenter);
  evaluateProximity();
  renderActiveTrial();
}

function requestGpsOnce() {
  if (!navigator.geolocation) {
    gpsStatusDot.className = "status-dot locked-pulse";
    gpsStatusText.textContent = "Geolocation not supported. Use Bypass with Password if needed.";
    return;
  }

  gpsStatusDot.className = "status-dot";
  gpsStatusText.textContent = "Locating knight via GPS...";

  navigator.geolocation.getCurrentPosition(
    (pos) => applyGpsFix(pos, true),
    (err) => {
      gpsStatusDot.className = "status-dot locked-pulse";
      gpsStatusText.textContent = `GPS unavailable (${err.message}). You can use Bypass with Password.`;
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

function startWatchingGps() {
  if (!navigator.geolocation || state.watchId !== null) return;
  state.watchId = navigator.geolocation.watchPosition(
    (pos) => applyGpsFix(pos, false),
    () => {},
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 2500 }
  );
}

function updateJourneyCharacters() {
  const pct = Math.round((state.unlockedCount / QUEST_LEVELS.length) * 100);
  const clampedTrack = Math.min(92, pct);
  progressBadge.textContent = `${state.unlockedCount} / ${QUEST_LEVELS.length} Unlocked`;
  journeyPercent.textContent = pct === 100 ? "Reunited at Last ❤️" : `${pct}% Reunited`;
  journeyFill.style.width = `${pct}%`;
  knightRunner.style.left = `${clampedTrack}%`;
}

function renderActiveTrial() {
  updateJourneyCharacters();

  if (state.unlockedCount >= QUEST_LEVELS.length) {
    const finale = QUEST_LEVELS[QUEST_LEVELS.length - 1];
    activeTrialTag.textContent = "QUEST COMPLETE";
    activeTrialHeading.textContent = `Level 13 — ${finale.name}`;
    activeTrialRiddle.textContent = finale.riddle;
    finaleCtaWrap.classList.remove("hidden");
    gpsReadout.classList.add("hidden");
    gpsFeedback.textContent = "Press the button above to open your final scroll.";
    openPassBtn.classList.add("hidden");
    return;
  }

  finaleCtaWrap.classList.add("hidden");
  gpsReadout.classList.remove("hidden");

  const nextLevel = QUEST_LEVELS[state.unlockedCount];
  activeTrialTag.textContent =
    state.unlockedCount === 0
      ? "THE CALL FROM HOME"
      : `LEVEL ${state.unlockedCount} UNLOCKED • NEXT RIDDLE`;

  activeTrialHeading.textContent =
    state.unlockedCount === 0
      ? "Riddle for Level 1"
      : `Riddle for Level ${nextLevel.level}`;

  activeTrialRiddle.textContent =
    state.unlockedCount === 0
      ? HOME_CALL_RIDDLE
      : QUEST_LEVELS[state.unlockedCount - 1].riddle;

  activeTargetName.textContent = `Level ${nextLevel.level} (Locked)`;

  if (state.userCoords) {
    const d = haversineMeters(
      state.userCoords.lat,
      state.userCoords.lng,
      nextLevel.lat,
      nextLevel.lng
    );
    activeDistance.textContent = `${Math.round(d)} m`;
    gpsFeedback.textContent =
      d <= UNLOCK_RADIUS_METERS
        ? `Within ${UNLOCK_RADIUS_METERS}m! Unlocking Level ${nextLevel.level}...`
        : `${Math.round(d)}m away from Level ${nextLevel.level}. Follow the realm map or bypass with the secret code if GPS fails.`;
  } else {
    activeDistance.textContent = "-- m";
    gpsFeedback.textContent = `Level ${nextLevel.level} and its name remain locked until GPS senses your arrival (or use Bypass with Password).`;
  }
}

function renderLevelsGrid() {
  levelsContainer.innerHTML = "";

  QUEST_LEVELS.forEach((item, index) => {
    const isUnlocked = index < state.unlockedCount;
    const card = document.createElement("article");
    card.className = `level-card ${isUnlocked ? "unlocked" : "locked"}`;
    card.style.animationDelay = `${index * 0.04}s`;

    if (!isUnlocked) {
      card.innerHTML = `
        <div class="level-top">
          <span class="level-num">Level ${item.level}</span>
          <span class="seal-pill locked">Locked</span>
        </div>
        <div class="hidden-fog">
          Name &amp; riddle locked.<br />
          Arrive at this location to unlock.
        </div>
      `;
    } else {
      card.innerHTML = `
        <div>
          <div class="level-top" style="margin-bottom: 10px;">
            <span class="level-num">Level ${item.level}</span>
            <span class="seal-pill unlocked">Unlocked</span>
          </div>
          <h4 class="level-title">${item.name}</h4>
          <blockquote class="level-riddle">"${item.riddle}"</blockquote>
        </div>
        <p class="level-coords">${item.lat.toFixed(5)}, ${item.lng.toFixed(5)}</p>
      `;
    }

    levelsContainer.appendChild(card);
  });
}

function renderQuest() {
  renderActiveTrial();
  renderLevelsGrid();
  updateMapStopsAndTrail();
}

function beginQuest() {
  if (state.started) return;
  state.started = true;
  introOverlay.classList.add("hidden");
  questApp.classList.remove("hidden");
  initMedievalMap();
  renderQuest();
  setTimeout(() => {
    if (realmMap) realmMap.invalidateSize();
  }, 80);
  requestGpsOnce();
  startWatchingGps();
}

// =========================================================
// PASSWORD MODAL EVENTS
// =========================================================
function openPasswordModal() {
  if (state.unlockedCount >= QUEST_LEVELS.length) return;
  passwordInput.value = "";
  passwordError.classList.add("hidden");
  passwordModal.classList.remove("hidden");
  setTimeout(() => passwordInput.focus(), 50);
}

function closePasswordModal() {
  passwordModal.classList.add("hidden");
}

openPassBtn.addEventListener("click", openPasswordModal);
cancelPassBtn.addEventListener("click", closePasswordModal);

passwordModal.addEventListener("click", (e) => {
  if (e.target === passwordModal) closePasswordModal();
});

passwordForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = passwordInput.value.trim();
  if (entered === OVERRIDE_PASSWORD) {
    closePasswordModal();
    unlockNextLevel("Secret passkey accepted!");
  } else {
    passwordError.classList.remove("hidden");
    passwordInput.select();
  }
});

// =========================================================
// FINAL LOVE LETTER MODAL EVENTS
// =========================================================
openFinaleLetterBtn.addEventListener("click", () => {
  finaleLetterText.textContent = FINAL_LETTER_RIDDLE;
  finaleModal.classList.remove("hidden");
  startFullScreenHearts();
});

closeFinaleBtn.addEventListener("click", () => {
  finaleModal.classList.add("hidden");
  stopFullScreenHearts();
});

finaleModal.addEventListener("click", (e) => {
  if (e.target === finaleModal) {
    finaleModal.classList.add("hidden");
    stopFullScreenHearts();
  }
});

startQuestBtn.addEventListener("click", beginQuest);
quickStartBtn.addEventListener("click", beginQuest);
refreshGpsBtn.addEventListener("click", requestGpsOnce);