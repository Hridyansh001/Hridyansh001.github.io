const LINKS = {
  email: "hridyanshthakran@gmail.com",
  github: "https://github.com/Hridyansh001",
  linkedin: "https://www.linkedin.com/in/hridyansh-t-279350398/",
  leetcode: "https://leetcode.com/u/HridyanshThakran/",
};

/* ============================================================================
   1. GLOSSY VISCOUS OOZING SYMBIOTE TOP CEILING
   ============================================================================ */
const ceilingCanvas = document.getElementById("symbiote-canvas");
const ctx = ceilingCanvas.getContext("2d");
let cWidth = 0;
const cHeight = 165;
let tendrils = [];
let fallingDrops = [];
let ceilingPhase = 0;

// Smooth multi-harmonic ceiling film height at any X coordinate
function getCeilingBaseY(x, t) {
  return (
    11 +
    Math.sin(x * 0.0085 + t * 0.7) * 4.2 +
    Math.cos(x * 0.021 - t * 0.45) * 2.6 +
    Math.sin(x * 0.047 + t * 0.9) * 1.3
  );
}

function createTendril(x) {
  const heavy = Math.random() < 0.38;
  return {
    x,
    rootHalfW: heavy ? 18 + Math.random() * 14 : 10 + Math.random() * 10,
    headRadius: heavy ? 5.2 + Math.random() * 2.8 : 2.8 + Math.random() * 2.2,
    len: 8 + Math.random() * 22,
    maxLen: heavy ? 68 + Math.random() * 44 : 36 + Math.random() * 34,
    growSpeed: heavy ? 0.14 + Math.random() * 0.16 : 0.08 + Math.random() * 0.14,
    phase: Math.random() * Math.PI * 2,
    idleAmp: 3 + Math.random() * 5,
    canPinch: heavy && Math.random() < 0.75,
    recoilVel: 0,
    state: "ooze", // "ooze" | "recoil"
  };
}

function setupSymbioteCeiling() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cWidth = window.innerWidth;
  ceilingCanvas.width = cWidth * dpr;
  ceilingCanvas.height = cHeight * dpr;
  ceilingCanvas.style.height = `${cHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Clustered, irregular spacing instead of uniform grid intervals
  tendrils = [];
  fallingDrops = [];
  let cursorX = 28;
  while (cursorX < cWidth - 28) {
    tendrils.push(createTendril(cursorX));
    const cluster = Math.random() < 0.42;
    cursorX += cluster ? 26 + Math.random() * 24 : 58 + Math.random() * 55;
  }
}

function drawViscousTendril(d, baseY) {
  const tipY = baseY + d.len;
  const stretchRatio = Math.min(1, Math.max(0, (d.len - 12) / (d.maxLen - 12)));

  // Neck thins progressively as gravity stretches the droplet downward
  const rootW = d.rootHalfW * (1 - stretchRatio * 0.18);
  const headR = d.headRadius * (0.72 + stretchRatio * 0.34);
  const neckW = Math.max(1.35, headR * (0.78 - stretchRatio * 0.56));
  const neckY = baseY + d.len * (0.58 + stretchRatio * 0.14);
  const headCenterY = Math.max(baseY + headR * 0.6, tipY - headR);

  // 1. Main pitch-black viscous silhouette (continuous bezier envelope)
  ctx.fillStyle = "#030305";
  ctx.beginPath();
  ctx.moveTo(d.x - rootW * 1.35, baseY - 2);
  ctx.bezierCurveTo(
    d.x - rootW * 0.75,
    baseY + 2,
    d.x - neckW * 1.35,
    neckY - d.len * 0.16,
    d.x - neckW,
    neckY
  );
  ctx.bezierCurveTo(
    d.x - neckW * 0.85,
    neckY + (headCenterY - neckY) * 0.55,
    d.x - headR,
    headCenterY - headR * 0.55,
    d.x - headR,
    headCenterY
  );
  ctx.arc(d.x, headCenterY, headR, Math.PI, 0, true);
  ctx.bezierCurveTo(
    d.x + headR,
    headCenterY - headR * 0.55,
    d.x + neckW * 0.85,
    neckY + (headCenterY - neckY) * 0.55,
    d.x + neckW,
    neckY
  );
  ctx.bezierCurveTo(
    d.x + neckW * 1.35,
    neckY - d.len * 0.16,
    d.x + rootW * 0.75,
    baseY + 2,
    d.x + rootW * 1.35,
    baseY - 2
  );
  ctx.closePath();
  ctx.fill();

  // 2. Wet-ink specular highlight along the stretching neck & bulb
  if (d.len > 14 && headR > 2.6) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
    ctx.beginPath();
    const hlTopY = baseY + d.len * 0.28;
    const hlBotY = headCenterY + headR * 0.45;
    const hlLeft = d.x - neckW * 0.48;
    const bulbLeft = d.x - headR * 0.56;

    ctx.moveTo(hlLeft, hlTopY);
    ctx.quadraticCurveTo(bulbLeft, headCenterY, d.x - headR * 0.22, hlBotY);
    ctx.quadraticCurveTo(bulbLeft + 1.5, headCenterY, hlLeft + 1.2, hlTopY);
    ctx.closePath();
    ctx.fill();
  }
}

function drawSymbioteCeiling() {
  ctx.clearRect(0, 0, cWidth, cHeight);
  ceilingPhase += 0.016;

  // 1. Continuous undulating viscous ceiling pool
  ctx.fillStyle = "#030305";
  ctx.beginPath();
  ctx.moveTo(-10, -8);
  for (let x = -10; x <= cWidth + 10; x += 14) {
    ctx.lineTo(x, getCeilingBaseY(x, ceilingPhase));
  }
  ctx.lineTo(cWidth + 10, -8);
  ctx.closePath();
  ctx.fill();

  // Subtle wet sheen ridge along the pooled ceiling meniscus
  ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
  ctx.beginPath();
  for (let x = 0; x <= cWidth; x += 16) {
    const y = getCeilingBaseY(x, ceilingPhase) - 3.2;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  for (let x = cWidth; x >= 0; x -= 16) {
    ctx.lineTo(x, getCeilingBaseY(x, ceilingPhase) - 1.6);
  }
  ctx.closePath();
  ctx.fill();

  // 2. Update & render each gravity-stretched tendril
  tendrils.forEach((d) => {
    const baseY = getCeilingBaseY(d.x, ceilingPhase);

    if (d.state === "recoil") {
      // Elastic snap-back after a droplet pinches off
      d.len += d.recoilVel;
      d.recoilVel *= 0.84;
      if (d.len <= 8 || Math.abs(d.recoilVel) < 0.15) {
        d.len = Math.max(7, d.len);
        d.recoilVel = 0;
        d.state = "ooze";
        d.maxLen = (d.canPinch ? 66 : 36) + Math.random() * 42;
      }
    } else if (d.canPinch) {
      // Gravity accelerates elongation as the droplet grows heavier
      const gravityBoost = 1 + Math.pow(d.len / d.maxLen, 2.2) * 2.4;
      d.len += d.growSpeed * gravityBoost;

      if (d.len >= d.maxLen) {
        // Pinch off a teardrop and recoil the remaining tendril
        const dropR = d.headRadius * 0.85;
        fallingDrops.push({
          x: d.x,
          y: baseY + d.len - dropR,
          vy: 0.75,
          r: dropR,
          alpha: 1,
        });
        d.len *= 0.42;
        d.recoilVel = -2.8;
        d.state = "recoil";
      }
    } else {
      // Slow viscous breathing bulge for non-detaching tendrils
      d.phase += 0.014;
      d.len = 12 + d.idleAmp + Math.sin(d.phase) * d.idleAmp;
    }

    drawViscousTendril(d, baseY);
  });

  // 3. Render pinched-off falling teardrops with velocity stretch
  for (let i = fallingDrops.length - 1; i >= 0; i--) {
    const drop = fallingDrops[i];
    drop.vy += 0.11; // gravity acceleration
    drop.y += drop.vy;
    if (drop.y > cHeight - 36) {
      drop.alpha -= 0.055;
    }

    if (drop.alpha <= 0 || drop.y > cHeight + 12) {
      fallingDrops.splice(i, 1);
      continue;
    }

    const stretchY = Math.min(2.3, 1 + drop.vy * 0.16);
    const squeezeX = 1 / Math.sqrt(stretchY);

    ctx.save();
    ctx.globalAlpha = Math.max(0, drop.alpha);
    ctx.translate(drop.x, drop.y);
    ctx.scale(squeezeX, stretchY);

    // Teardrop profile (tapered tail + rounded bottom)
    ctx.fillStyle = "#030305";
    ctx.beginPath();
    ctx.moveTo(0, -drop.r * 1.65);
    ctx.bezierCurveTo(drop.r * 0.9, -drop.r * 0.5, drop.r, drop.r * 0.2, 0, drop.r);
    ctx.bezierCurveTo(-drop.r, drop.r * 0.2, -drop.r * 0.9, -drop.r * 0.5, 0, -drop.r * 1.65);
    ctx.closePath();
    ctx.fill();

    // Wet specular glint on falling droplet
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    ctx.beginPath();
    ctx.ellipse(-drop.r * 0.28, drop.r * 0.12, drop.r * 0.18, drop.r * 0.42, -0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  requestAnimationFrame(drawSymbioteCeiling);
}

window.addEventListener("resize", setupSymbioteCeiling);
setupSymbioteCeiling();
drawSymbioteCeiling();

/* ============================================================================
   2. CURSOR-REACTIVE LIVING SYMBIOTE FILAMENTS (SUBTLE BACKGROUND TENDRILS)
   ============================================================================ */
const webCanvas = document.getElementById("tendril-web-canvas");
const wCtx = webCanvas.getContext("2d");
let wWidth = 0;
let wHeight = 0;
const pointer = { x: -999, y: -999, active: false };
let nodes = [];

function setupTendrilWeb() {
  wWidth = window.innerWidth;
  wHeight = window.innerHeight;
  webCanvas.width = wWidth;
  webCanvas.height = wHeight;

  const nodeCount = Math.min(26, Math.max(14, Math.floor((wWidth * wHeight) / 55000)));
  nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * wWidth,
    y: Math.random() * wHeight,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    r: 1.2 + Math.random() * 1.4,
  }));
}

window.addEventListener("mousemove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
});

window.addEventListener("mouseleave", () => {
  pointer.active = false;
});

function animateTendrilWeb() {
  wCtx.clearRect(0, 0, wWidth, wHeight);

  nodes.forEach((n) => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > wWidth) n.vx *= -1;
    if (n.y < 0 || n.y > wHeight) n.vy *= -1;

    // Draw subtle symbiote filament toward nearby cursor
    if (pointer.active) {
      const dx = pointer.x - n.x;
      const dy = pointer.y - n.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 175) {
        const alpha = (1 - dist / 175) * 0.26;
        wCtx.strokeStyle = `rgba(225, 29, 72, ${alpha.toFixed(3)})`;
        wCtx.lineWidth = 1.1;
        wCtx.beginPath();
        wCtx.moveTo(n.x, n.y);
        wCtx.quadraticCurveTo(
          n.x + dx * 0.5 + dy * 0.14,
          n.y + dy * 0.5 - dx * 0.14,
          pointer.x,
          pointer.y
        );
        wCtx.stroke();
      }
    }

    wCtx.fillStyle = "rgba(255, 255, 255, 0.08)";
    wCtx.beginPath();
    wCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    wCtx.fill();
  });

  requestAnimationFrame(animateTendrilWeb);
}

window.addEventListener("resize", setupTendrilWeb);
setupTendrilWeb();
animateTendrilWeb();

/* ============================================================================
   3. CHIBI VENOM EYE TRACKING
   ============================================================================ */
const venomEyes = document.getElementById("venom-eyes");
const venomDock = document.getElementById("venom-dock");

window.addEventListener("mousemove", (e) => {
  if (!venomEyes || !venomDock) return;
  const rect = venomDock.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = Math.max(-5, Math.min(5, (e.clientX - cx) / 85));
  const dy = Math.max(-4, Math.min(4, (e.clientY - cy) / 85));
  venomEyes.style.transform = `translate(${dx}px, ${dy}px)`;
});

/* ============================================================================
   4. INTERACTIVE HERO TERMINAL COMMANDS
   ============================================================================ */
const terminalOutput = document.getElementById("terminal-output");
const terminalInput = document.getElementById("terminal-input");

const TERMINAL_COMMANDS = {
  help: "Commands: neofetch · strains · mutations · cat contact.txt · resume · ask venom · clear",
  strains:
    "01 ShadowGuard (Spring Boot/PostgreSQL) · 02 Aegis Logistics (FastAPI/pgvector) · 03 CaseVault · 04 PhishRadar · 05 HiveMind(ALBERT) · 06 Plant Generalization (C++)",
  mutations:
    "Languages: C, C++, Java, Python, JS, TS, SQL | Frameworks: Spring Boot, FastAPI, React, Node.js | DB: PostgreSQL (pgvector), MySQL | DSA: LeetCode 200+ Solved",
  "cat contact.txt": `email: ${LINKS.email} | github: github.com/Hridyansh001 | linkedin: linkedin.com/in/hridyansh-t-279350398 | leetcode: leetcode.com/u/HridyanshThakran`,
};

function runTerminalCommand(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return;

  if (cmd === "clear") {
    terminalOutput.innerHTML = `<div class="term-muted">Buffer cleared. Type 'help' for commands.</div>`;
    return;
  }

  if (cmd === "resume") {
    openResumeModal();
  } else if (cmd === "ask venom") {
    toggleRagPanel(true);
  }
  else if (cmd === "avengers" || cmd === "assemble") {
    openAvengersModal();
  }
  const reply =
    cmd === "resume"
      ? "Opening HridyanshThakran-Resume.pdf viewer..."
      : cmd === "ask venom"
      ? "Summoning Venom Symbiote RAG assistant..."
      : cmd === "avengers" || cmd === "assemble"
      ? "Initializing Stark HUD // Avengers Initiative protocol..."
      : TERMINAL_COMMANDS[cmd] || `command not found: ${cmd}. Try 'help'.`;

  const entry = document.createElement("div");
  entry.className = "term-log-entry";
  entry.innerHTML = `<div><span class="crimson">host@venom:~$</span> ${rawCmd}</div><div class="term-muted" style="margin-top:3px;">${reply}</div>`;
  terminalOutput.appendChild(entry);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

document.getElementById("terminal-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = terminalInput.value;
  terminalInput.value = "";
  runTerminalCommand(val);
});

document.querySelectorAll(".t-chip").forEach((btn) => {
  btn.addEventListener("click", () => runTerminalCommand(btn.dataset.cmd));
});

document.getElementById("focus-term-btn").addEventListener("click", () => terminalInput.focus());

window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    terminalInput.focus();
  }
});

/* ============================================================================
   5. INTERACTIVE ABOUT HOST DOSSIER SELECTOR
   ============================================================================ */
const DOSSIER_RECORDS = {
  profile: {
    index: "1/4",
    fields: [
      ["1. DESIGNATION", "HRIDYANSH THAKRAN"],
      ["2. INSTITUTION", "AMITY UNIVERSITY NOIDA ('28)"],
      ["3. LOCATION", "NOIDA, UTTAR PRADESH"],
      ["4. CORE STACK", "JAVA · PYTHON · C++ · SQL"],
    ],
  },
  education: {
    index: "2/4",
    fields: [
      ["1. B.TECH CSE (2024–28)", "AMITY UNIVERSITY NOIDA · 8.99 CGPA"],
      ["2. CLASS XII CBSE (2024)", "GENIUS PUBLIC SCHOOL · 82.6%"],
      ["3. CLASS X CBSE (2022)", "AMITY INTL. SCHOOL NOIDA · 90.2%"],
      ["4. STATUS", "UNDERGRAD"],
    ],
  },
  milestones: {
    index: "3/4",
    fields: [
      ["1. CERTIFICATION", "NVIDIA DEEP LEARNING (MAR 2026)"],
      ["2. HACKATHON", "SIH 2026 INTERNAL ROUND CLEARED"],
      ["3. LEETCODE", "200+ PROBLEMS SOLVED"],
      ["4. RESEARCH", "HiveMind (ALBERT NLP)"],
    ],
  },
  links: {
    index: "4/4",
    fields: [
      ["1. GITHUB", "GITHUB.COM/HRIDYANSH001"],
      ["2. LINKEDIN", "IN/HRIDYANSH-T-279350398"],
      ["3. LEETCODE", "U/HRIDYANSHTHAKRAN"],
      ["4. EMAIL", "HRIDYANSHTHAKRAN@GMAIL.COM"],
    ],
  },
};

const dossierReadout = document.getElementById("dossier-readout");
document.querySelectorAll(".dossier-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    document.querySelectorAll(".dossier-tile").forEach((t) => t.classList.remove("active"));
    tile.classList.add("active");
    const rec = DOSSIER_RECORDS[tile.dataset.record];
    if (!rec) return;
    dossierReadout.innerHTML = `
      <div class="readout-head">SYMBIOTE RECORD //// <span class="crimson">${rec.index}</span></div>
      ${rec.fields
        .map(
          ([k, v]) => `
        <div class="readout-field">
          <span class="r-key">${k}</span>
          <span class="r-val">${v}</span>
        </div>`
        )
        .join("")}
      <div class="readout-watermark">VENOM</div>
    `;
  });
});

/* ============================================================================
   6. CLIENT-SIDE TF-IDF + COSINE SIMILARITY RAG ENGINE
   ============================================================================ */
const RAG_CHUNKS = [
  {
    id: "CHUNK-RESUME",
    action: "resume",
    text: "resume cv curriculum vitae education amity university noida btech cse 2024 2028 cgpa 8.99 class xii genius public school 82.6 class x amity international 90.2",
    reply:
      "Hridyansh Thakran is a B.Tech CSE undergrad at Amity University, Noida (2024–2028, CGPA 8.99). Open the formatted Resume Sheet below to inspect or print as PDF.",
  },
  {
    id: "CHUNK-LINKS",
    action: "links",
    text: "linkedin github leetcode email contact social profile link url connect Hridyansh001 HridyanshThakran hridyanshthakran@gmail.com",
    reply:
      "Here are Hridyansh's verified profile coordinates across LinkedIn, GitHub, LeetCode, and direct email.",
  },
  {
    id: "CHUNK-STRAINS",
    action: "projects",
    text: "strains projects shadowguard aegis logistics CaseVault phishradar HiveMind reasoning plant generalization spring boot fastapi postgresql pgvector leaflet albert",
    reply:
      "Hridyansh has bonded 6 core strains: ShadowGuard (AI prompt DLP with Spring Boot & PostgreSQL), Aegis Logistics (FastAPI, pgvector & Leaflet), CaseVault (Spring Boot & MySQL), PhishRadar, HiveMind (ALBERT), and Plant Generalization (C++).",
  },
  {
    id: "CHUNK-MUTATIONS",
    action: "skills",
    text: "mutations skills tech stack languages c c++ java python javascript typescript sql spring boot fastapi react node express postgresql pgvector mysql docker linux nvidia deep learning sih 2026 smart india hackathon leetcode 100",
    reply:
      "Lethal mutations include C, C++, Java, Python, JavaScript, TypeScript, and SQL across Spring Boot, FastAPI, React.js, PostgreSQL (pgvector), and MySQL—backed by 200+ LeetCode problems, an NVIDIA Deep Learning certification, and clearing the SIH 2026 internal round.",
  },
  {
    id: "CHUNK-AVENGERS",
    action: "avengers",
    text: "avengers initiative stark protocol iron man jarvis shield assemble hero dossier",
    reply:
      "Stark Industries override detected. Opening Hridyansh's Avengers Initiative tactical dossier and Arc Reactor core.",
  },
];

const STOP = new Set(["the", "is", "show", "me", "and", "or", "a", "an", "to", "for", "of", "in", "his", "my", "what"]);

function tokenize(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
}

const tokenizedChunks = RAG_CHUNKS.map((c) => ({ ...c, tokens: tokenize(c.text) }));
const docFreq = new Map();
tokenizedChunks.forEach((c) => new Set(c.tokens).forEach((t) => docFreq.set(t, (docFreq.get(t) || 0) + 1)));

function toVector(tokens) {
  const tf = new Map();
  tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));
  const vec = new Map();
  let norm = 0;
  tf.forEach((cnt, term) => {
    const idf = Math.log((tokenizedChunks.length + 1) / ((docFreq.get(term) || 0) + 1)) + 1;
    const w = (cnt / Math.max(1, tokens.length)) * idf;
    vec.set(term, w);
    norm += w * w;
  });
  const mag = Math.sqrt(norm) || 1;
  vec.forEach((v, k) => vec.set(k, v / mag));
  return vec;
}

const indexedChunks = tokenizedChunks.map((c) => ({ ...c, vec: toVector(c.tokens) }));

function retrieveBestChunk(query) {
  const t0 = performance.now();
  const qVec = toVector(tokenize(query));
  let best = { chunk: indexedChunks[0], score: 0 };

  indexedChunks.forEach((chunk) => {
    let dot = 0;
    qVec.forEach((val, term) => {
      if (chunk.vec.has(term)) dot += val * chunk.vec.get(term);
    });
    if (dot > best.score) best = { chunk, score: dot };
  });

  return { ...best, ms: Math.max(0.3, performance.now() - t0).toFixed(1) };
}

/* ============================================================================
   7. RAG DRAWER & RESUME MODAL HANDLERS
   ============================================================================ */
const ragPanel = document.getElementById("rag-panel");
const ragMessages = document.getElementById("rag-messages");
const ragInput = document.getElementById("rag-input");
const resumeModal = document.getElementById("resume-modal");

function openResumeModal() {
  resumeModal.classList.add("open");
  resumeModal.setAttribute("aria-hidden", "false");
}

function closeResumeModal() {
  resumeModal.classList.remove("open");
  resumeModal.setAttribute("aria-hidden", "true");
}

["nav-resume-btn", "hero-resume-btn", "footer-resume-btn"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("click", openResumeModal);
});

document.getElementById("close-resume-btn").addEventListener("click", closeResumeModal);
resumeModal.addEventListener("click", (e) => {
  if (e.target === resumeModal) closeResumeModal();
});
document.getElementById("print-resume-btn").addEventListener("click", () => window.print());

function toggleRagPanel(forceState) {
  const next = typeof forceState === "boolean" ? forceState : !ragPanel.classList.contains("open");
  ragPanel.classList.toggle("open", next);
  ragPanel.setAttribute("aria-hidden", String(!next));
  if (next) ragInput.focus();
}

document.getElementById("venom-mascot-btn").addEventListener("click", () => toggleRagPanel());
document.getElementById("nav-venom-btn").addEventListener("click", () => toggleRagPanel(true));
document.getElementById("rag-close-btn").addEventListener("click", () => toggleRagPanel(false));

function buildRagActionButtons(action) {
  if (action === "resume") {
    return `<div class="rag-link-row"><button type="button" class="rag-inline-btn" data-open-cv="1">Open Resume Sheet</button></div>`;
  }
  if (action === "links") {
    return `
      <div class="rag-link-row">
        <a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer" class="rag-inline-btn">LinkedIn ↗</a>
        <a href="${LINKS.github}" target="_blank" rel="noopener noreferrer" class="rag-inline-btn">GitHub ↗</a>
        <a href="${LINKS.leetcode}" target="_blank" rel="noopener noreferrer" class="rag-inline-btn">LeetCode ↗</a>
      </div>`;
  }
  if (action === "projects") {
    return `<div class="rag-link-row"><a href="#projects" class="rag-inline-btn" data-scroll-sec="1">Jump to Bonded Strains ↓</a></div>`;
  }
  if (action === "skills") {
    return `<div class="rag-link-row"><a href="#skills" class="rag-inline-btn" data-scroll-sec="1">View Lethal Mutations ↓</a></div>`;
  }
  if (action === "avengers") {
    return `<div class="rag-link-row"><button type="button" class="rag-inline-btn" data-open-avengers="1">Launch Avengers HUD</button></div>`;
  }
  return "";
}

function submitRagQuery(question) {
  const q = question.trim();
  if (!q) return;

  const uMsg = document.createElement("div");
  uMsg.className = "chat-msg user";
  uMsg.textContent = q;
  ragMessages.appendChild(uMsg);

  const { chunk, score, ms } = retrieveBestChunk(q);
  const bMsg = document.createElement("div");
  bMsg.className = "chat-msg bot";

  if (score < 0.06) {
    bMsg.innerHTML = `
      <div class="rag-meta-bar"><span>COSINE: 0.000</span><span>${ms} ms</span></div>
      <div>No matching node found. Ask us to <strong>show the resume</strong>, <strong>show LinkedIn</strong>, <strong>show bonded strains</strong>, or <strong>lethal mutations</strong>.</div>
    `;
  } else {
    bMsg.innerHTML = `
      <div class="rag-meta-bar"><span>${chunk.id} · sim ${score.toFixed(3)}</span><span>${ms} ms</span></div>
      <div>${chunk.reply}</div>
      ${buildRagActionButtons(chunk.action)}
    `;
  }

  ragMessages.appendChild(bMsg);
  ragMessages.scrollTop = ragMessages.scrollHeight;

  bMsg.querySelectorAll("[data-open-cv]").forEach((btn) => btn.addEventListener("click", openResumeModal));

  bMsg.querySelectorAll("[data-scroll-sec]").forEach((link) => link.addEventListener("click", () => toggleRagPanel(false)));
  bMsg.querySelectorAll("[data-open-avengers]").forEach((btn) =>
    btn.addEventListener("click", () => {
      toggleRagPanel(false);
      openAvengersModal();
    })
  );
}

document.getElementById("rag-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = ragInput.value;
  ragInput.value = "";
  submitRagQuery(q);
});

document.querySelectorAll(".r-chip").forEach((chip) => {
  chip.addEventListener("click", () => submitRagQuery(chip.dataset.q));
});

/* ============================================================================
   8. AVENGERS INITIATIVE MODAL & ARC REACTOR INTERACTION
   ============================================================================ */
const avengersModal = document.getElementById("avengers-modal");
const reactorBtn = document.getElementById("arc-reactor-btn");
const reactorStatus = document.getElementById("reactor-status");

function openAvengersModal() {
  avengersModal.classList.add("open");
  avengersModal.setAttribute("aria-hidden", "false");
}

function closeAvengersModal() {
  avengersModal.classList.remove("open");
  avengersModal.setAttribute("aria-hidden", "true");
}

document.getElementById("nav-avengers-btn").addEventListener("click", openAvengersModal);
document.getElementById("close-avengers-btn").addEventListener("click", closeAvengersModal);
avengersModal.addEventListener("click", (e) => {
  if (e.target === avengersModal) closeAvengersModal();
});

document.getElementById("avengers-open-resume").addEventListener("click", () => {
  closeAvengersModal();
  openResumeModal();
});

const REACTOR_MODES = [
  { label: "ARC CORE: 100% NOMINAL", overdrive: false },
  { label: "MARK-85 OVERDRIVE: 3.2 GJ/S", overdrive: true },
  { label: "JARVIS DIAGNOSTICS: ONLINE", overdrive: false },
];
let reactorIdx = 0;

reactorBtn.addEventListener("click", () => {
  reactorIdx = (reactorIdx + 1) % REACTOR_MODES.length;
  const mode = REACTOR_MODES[reactorIdx];
  reactorStatus.textContent = mode.label;
  reactorBtn.classList.toggle("overdrive", mode.overdrive);
});