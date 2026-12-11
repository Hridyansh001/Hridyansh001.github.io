(() => {
  const TRIGGER_WORD = "knull";
  const REVERT_WORD = "venom";
  const CARNAGE_WORD = "carnage";
  let keyBuffer = "";
  let isKnullActive = false;

  const KEY_CODE_MAP = {
    KeyK: "k",
    KeyN: "n",
    KeyU: "u",
    KeyL: "l",
    KeyV: "v",
    KeyE: "e",
    KeyO: "o",
    KeyM: "m",
    KeyC: "c",
    KeyA: "a",
    KeyR: "r",
    KeyG: "g",
  };

  /* ==========================================================================
     1. INJECT KNULL (KING IN BLACK) OBSIDIAN, BONE-WHITE & CRIMSON STYLES
     ========================================================================== */
  const styleEl = document.createElement("style");
  styleEl.id = "knull-easter-egg-styles";
  styleEl.textContent = `
    @keyframes knullAbyssPulse {
      0% { box-shadow: inset 0 0 180px rgba(225, 29, 72, 0.9), inset 0 0 60px #ffffff; }
      100% { box-shadow: inset 0 0 0 rgba(225, 29, 72, 0); }
    }

    @keyframes knullSpiralSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    body.knull-flash::after {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      animation: knullAbyssPulse 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    html.knull-mode,
    html.knull-mode body {
      --bg: #020203;
      --surface: #070709;
      --surface-alt: #0d0d11;
      --border: rgba(255, 255, 255, 0.16);
      --border-strong: rgba(225, 29, 72, 0.65);
      --text: #ffffff;
      --muted: #cbd5e1;
      --accent: #e11d48;
      background:
        radial-gradient(circle at 50% 0%, #170308 0%, #050507 48%, #010102 100%) !important;
      color: #ffffff !important;
      transition: background 0.45s ease, color 0.3s ease;
    }

    /* Subtle Rotating Crimson Abyss Spiral Backdrop */
    #knull-abyss-backdrop {
      position: fixed;
      top: 50%;
      left: 50%;
      width: 680px;
      height: 680px;
      margin-left: -340px;
      margin-top: -340px;
      pointer-events: none;
      z-index: 1;
      opacity: 0;
      transition: opacity 0.5s ease;
    }

    html.knull-mode #knull-abyss-backdrop {
      opacity: 0.14;
      animation: knullSpiralSpin 55s linear infinite;
    }

    html.knull-mode .navbar {
      background: rgba(3, 3, 5, 0.92) !important;
      border-bottom: 1px solid rgba(225, 29, 72, 0.45) !important;
      box-shadow: 0 6px 30px rgba(0, 0, 0, 0.95) !important;
    }

    /* Stark White-Hair Metallic Sheen on Hero Name */
    html.knull-mode .liquid-sheen {
      background: linear-gradient(125deg, #ffffff 18%, #e2e8f0 48%, #94a3b8 68%, #ffffff 92%) !important;
      -webkit-background-clip: text !important;
      background-clip: text !important;
      color: transparent !important;
      filter: drop-shadow(0 0 18px rgba(255, 255, 255, 0.22));
    }

    html.knull-mode .sec-heading {
      color: #ffffff !important;
      text-shadow: 0 0 22px rgba(255, 255, 255, 0.16);
    }

    html.knull-mode .crimson,
    html.knull-mode .dot,
    html.knull-mode .sec-num,
    html.knull-mode .spec-key,
    html.knull-mode .meta-label,
    html.knull-mode .skill-cat,
    html.knull-mode .source-link,
    html.knull-mode .footer-resume-link {
      color: #ff1e42 !important;
    }

    /* Obsidian Symbiote Armor Plates with Crisp White & Crimson Rim */
    html.knull-mode .status-pill,
    html.knull-mode .terminal-card,
    html.knull-mode .about-grid .meta-cell,
    html.knull-mode .dossier-shell,
    html.knull-mode .case-card,
    html.knull-mode .skill-card,
    html.knull-mode .contact-pill,
    html.knull-mode .rag-panel,
    html.knull-mode .resume-window {
      background: linear-gradient(160deg, #09090c 0%, #030304 100%) !important;
      border: 1px solid rgba(255, 255, 255, 0.18) !important;
      box-shadow:
        0 20px 50px rgba(0, 0, 0, 0.96),
        inset 0 1px 0 rgba(255, 255, 255, 0.14),
        0 0 24px rgba(225, 29, 72, 0.14) !important;
    }

    html.knull-mode .case-card {
      border-left: 2.5px solid #e11d48 !important;
    }

    html.knull-mode .terminal-top,
    html.knull-mode .terminal-chips,
    html.knull-mode .rag-panel-head,
    html.knull-mode .rag-input-bar,
    html.knull-mode .resume-bar {
      background: #040406 !important;
      border-color: rgba(255, 255, 255, 0.12) !important;
    }

    html.knull-mode .dossier-screen {
      background: radial-gradient(circle at 25% 20%, rgba(225, 29, 72, 0.18), #030304 74%) !important;
      border-color: rgba(225, 29, 72, 0.45) !important;
    }

    html.knull-mode .dossier-tile.active,
    html.knull-mode .dossier-tile:hover,
    html.knull-mode .t-chip:hover,
    html.knull-mode .r-chip:hover {
      background: rgba(225, 29, 72, 0.22) !important;
      border-color: #ffffff !important;
      color: #ffffff !important;
    }

    /* Bone-White Primary CTA with Obsidian Text & Crimson Edge */
    html.knull-mode .btn-primary,
    html.knull-mode .contact-pill.primary-pill {
      background: #ffffff !important;
      color: #030304 !important;
      border: 1px solid #e11d48 !important;
      font-weight: 700 !important;
      box-shadow: 0 0 24px rgba(255, 255, 255, 0.25) !important;
    }

    html.knull-mode .rag-avatar-badge,
    html.knull-mode .rag-submit-btn,
    html.knull-mode .chat-msg.user {
      background: linear-gradient(135deg, #e11d48, #881337) !important;
      color: #ffffff !important;
    }

    html.knull-mode .btn-secondary,
    html.knull-mode .nav-pill,
    html.knull-mode .pill-group span,
    html.knull-mode .t-chip,
    html.knull-mode .rag-welcome-bubble,
    html.knull-mode .chat-msg.bot {
      background: #09090d !important;
      border-color: rgba(255, 255, 255, 0.18) !important;
      color: #f8fafc !important;
    }

    html.knull-mode .bar-track {
      background: #121217 !important;
    }

    html.knull-mode .bar-track i {
      background: linear-gradient(90deg, #ffffff, #e11d48) !important;
    }

    html.knull-mode .venom-puddle {
      background: radial-gradient(ellipse at center, rgba(225, 29, 72, 0.65) 0%, rgba(0, 0, 0, 0) 74%) !important;
    }

    .knull-term-banner {
      margin-top: 10px;
      padding: 7px 10px;
      background: #050507;
      border-left: 3px solid #ffffff;
      border-right: 3px solid #e11d48;
      color: #f8fafc;
      font-size: 11px;
    }

    /* Floating King in Black HUD Banner */
    #knull-hud-banner {
      position: fixed;
      top: 66px;
      left: 50%;
      transform: translateX(-50%) translateY(-16px);
      z-index: 86;
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 7px 16px;
      border-radius: 999px;
      background: #040406;
      border: 1px solid #ffffff;
      box-shadow: 0 12px 34px rgba(0, 0, 0, 0.96), 0 0 22px rgba(225, 29, 72, 0.45);
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
      color: #ffffff;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }

    html.knull-mode #knull-hud-banner {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
      pointer-events: auto;
    }

    .knull-spiral-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #e11d48;
      box-shadow: 0 0 10px #e11d48, 0 0 0 2px #ffffff;
    }

    #knull-revert-btn {
      background: #ffffff;
      color: #030304;
      border: none;
      border-radius: 999px;
      padding: 3px 10px;
      font-family: inherit;
      font-size: 10px;
      font-weight: 800;
      cursor: pointer;
    }
  `;
  document.head.appendChild(styleEl);

  /* ==========================================================================
     2. BACKGROUND CRIMSON ABYSS SPIRAL SVG
     ========================================================================== */
  function ensureAbyssSpiralBackdrop() {
    if (document.getElementById("knull-abyss-backdrop")) return;
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.id = "knull-abyss-backdrop";
    svg.setAttribute("viewBox", "0 0 400 400");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <path
        d="M200,200 m0,0
           a12,12 0 0,1 24,0
           a24,24 0 0,1 -48,0
           a38,38 0 0,1 76,0
           a54,54 0 0,1 -108,0
           a72,72 0 0,1 144,0
           a92,92 0 0,1 -184,0
           a114,114 0 0,1 228,0
           a138,138 0 0,1 -276,0
           a164,164 0 0,1 328,0"
        fill="none"
        stroke="#e11d48"
        stroke-width="6"
        stroke-linecap="round"
      />
    `;
    document.body.appendChild(svg);
  }

  /* ==========================================================================
     3. GIVE TOP OOZING ABYSS FLUID CRIMSON SPECULAR HIGHLIGHTS
     ========================================================================== */
  const origFill = CanvasRenderingContext2D.prototype.fill;
  CanvasRenderingContext2D.prototype.fill = function (...args) {
    if (isKnullActive && this.canvas && this.canvas.id === "symbiote-canvas") {
      const prev = this.fillStyle;
      if (typeof prev === "string" && prev.startsWith("rgba(255, 255, 255")) {
        this.fillStyle = "rgba(225, 29, 72, 0.55)";
        origFill.apply(this, args);
        this.fillStyle = prev;
        return;
      }
    }
    return origFill.apply(this, args);
  };

  /* ==========================================================================
     4. SWAP FOOTER SPIDER WITH KNULL'S RED DRAGON & SPIRAL CHEST EMBLEM
     ========================================================================== */
  const KNULL_DRAGON_SPIRAL_SVG = `
    <defs>
      <linearGradient id="knull-wing-left" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="rgba(225, 29, 72, 0.65)" />
        <stop offset="100%" stop-color="rgba(225, 29, 72, 0)" />
      </linearGradient>
      <linearGradient id="knull-wing-right" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(225, 29, 72, 0.65)" />
        <stop offset="100%" stop-color="rgba(225, 29, 72, 0)" />
      </linearGradient>
    </defs>

    <!-- Distant Abyss Tendrils -->
    <g fill="none" stroke-width="1.3">
      <path d="M180,44 Q105,36 30,52" stroke="url(#knull-wing-left)" />
      <path d="M165,118 Q95,126 20,112" stroke="url(#knull-wing-left)" />
      <path d="M1020,44 Q1095,36 1170,52" stroke="url(#knull-wing-right)" />
      <path d="M1035,118 Q1105,126 1180,112" stroke="url(#knull-wing-right)" />
    </g>

    <!-- Knull Crimson Symbiote Dragon & Central Spiral Emblem -->
    <g fill="#e11d48" style="filter: drop-shadow(0 0 14px rgba(225, 29, 72, 0.65));">
      <!-- Dragon Horns & Head -->
      <path d="M600,18 L591,42 L582,24 L587,49 L600,56 L613,49 L618,24 L609,42 Z" />

      <!-- Central Diamond Chest Plate -->
      <path d="M600,52 L624,82 L600,122 L576,82 Z" />

      <!-- Jagged Dragon Tail / Necrosword Spire -->
      <path d="M593,118 L600,164 L607,118 L600,132 Z" />

      <!-- Left Symbiote Dragon Wing -->
      <path d="M582,66 L465,16 L245,26 L448,38 L330,66 L478,56 L577,76 Z" />
      <path d="M578,84 L415,92 L185,118 L428,105 L582,94 Z" />

      <!-- Right Symbiote Dragon Wing -->
      <path d="M618,66 L735,16 L955,26 L752,38 L870,66 L722,56 L623,76 Z" />
      <path d="M622,84 L785,92 L1015,118 L772,105 L618,94 Z" />
    </g>

    <!-- Stark White Inner Knull Spiral Core -->
    <path
      d="M600,83 m0,0 a4,4 0 0,1 8,0 a8,8 0 0,1 -16,0 a12,12 0 0,1 24,0 a16,16 0 0,1 -32,0"
      fill="none"
      stroke="#ffffff"
      stroke-width="2.2"
      stroke-linecap="round"
    />
  `;

  function syncChestEmblem(knullOn) {
    const chestSvg = document.querySelector(".venom-chest-svg");
    if (!chestSvg) return;
    if (knullOn) {
      if (!chestSvg.dataset.venomOrigSvg) {
        chestSvg.dataset.venomOrigSvg = chestSvg.innerHTML;
      }
      chestSvg.innerHTML = KNULL_DRAGON_SPIRAL_SVG;
    } else if (chestSvg.dataset.venomOrigSvg) {
      chestSvg.innerHTML = chestSvg.dataset.venomOrigSvg;
    }
  }

  /* ==========================================================================
     5. MUTATE CHIBI MASCOT TO KNULL (WHITE HAIR + BLACK ARMOR + CRIMSON EYES)
     ========================================================================== */
  function syncKnullMascot(knullOn) {
    const mascotSvg = document.querySelector(".venom-svg");
    if (mascotSvg) {
      // Turn eyes glowing crimson-red in Knull mode
      mascotSvg.querySelectorAll(".venom-eye-blink path").forEach((eye) => {
        eye.setAttribute("fill", knullOn ? "#ff1e42" : "#f8fafc");
      });

      // Add or remove stark white Knull hair & crown strands
      let whiteHairGroup = mascotSvg.querySelector("#knull-white-hair");
      if (knullOn && !whiteHairGroup) {
        const svgNS = "http://www.w3.org/2000/svg";
        whiteHairGroup = document.createElementNS(svgNS, "g");
        whiteHairGroup.id = "knull-white-hair";
        whiteHairGroup.innerHTML = `
          <!-- Flowing White Hair Locks Framing Black Armor -->
          <path d="M36,52 C22,64 16,88 22,114 C27,96 31,80 38,68 Z" fill="#f8fafc" />
          <path d="M104,52 C118,64 124,88 118,114 C113,96 109,80 102,68 Z" fill="#f8fafc" />
          <path d="M40,45 C48,26 92,26 100,45 C86,35 54,35 40,45 Z" fill="#ffffff" />
          <!-- Crimson Forehead Spiral Mark -->
          <circle cx="70" cy="44" r="3.2" fill="none" stroke="#ff1e42" stroke-width="1.6" />
        `;
        mascotSvg.appendChild(whiteHairGroup);
      } else if (!knullOn && whiteHairGroup) {
        whiteHairGroup.remove();
      }
    }

    const ragTitle = document.querySelector(".rag-head-left strong");
    const ragBadge = document.querySelector(".rag-avatar-badge");
    const watermark = document.querySelector(".readout-watermark");

    if (ragTitle) ragTitle.textContent = knullOn ? "Knull" : "Venom";
    if (ragBadge) ragBadge.textContent = knullOn ? "K" : "V";
    if (watermark) watermark.textContent = knullOn ? "KNULL" : "VENOM";
  }

  /* ==========================================================================
     6. SWAP KNULL LORE MESSAGES & RESTORE ON REVERT
     ========================================================================== */
  const KNULL_OVERRIDES = [
    {
      selector: ".status-pill span:last-child",
      html: "KING IN BLACK // LIVING ABYSS · HOST HRIDYANSH",
    },
    {
      selector: ".hero-summary",
      html: "Wielding All-Black architectures across backend systems, AI prompt-leakage containment, and algorithmic engines. Before the light existed, there was only the Abyss.",
    },
    {
      selector: ".terminal-title",
      html: "ABYSS-OS // NECROSWORD",
    },
    {
      selector: "#projects .sec-kicker",
      html: '<span class="sec-num">02</span> / LIVING ABYSS',
    },
    {
      selector: "#projects .sec-heading",
      html: "Forged symbiote dragons.",
    },
    {
      selector: "#skills .sec-kicker",
      html: '<span class="sec-num">03</span> / ALL-BLACK',
    },
    {
      selector: "#skills .sec-heading",
      html: "Necrosword mutations.",
    },
    {
      selector: ".rag-sub",
      html: '<i class="online-dot"></i> King in Black · Abyss RAG',
    },
    {
      selector: ".rag-welcome-bubble",
      html: "I am <strong>Knull</strong>, Lord of the Abyss. Command the archive for Hridyansh's resume, coordinates, or forged symbiote strains.",
    },
  ];

  function syncKnullMessages(knullOn) {
    KNULL_OVERRIDES.forEach(({ selector, html }) => {
      const el = document.querySelector(selector);
      if (!el) return;
      if (knullOn) {
        if (!el.dataset.venomOrigHtml) {
          el.dataset.venomOrigHtml = el.innerHTML;
        }
        el.innerHTML = html;
      } else if (el.dataset.venomOrigHtml) {
        el.innerHTML = el.dataset.venomOrigHtml;
      }
    });

    const termOut = document.getElementById("terminal-output");
    if (termOut) {
      const existingBanner = document.getElementById("knull-term-awakened");
      if (knullOn && !existingBanner) {
        const msg = document.createElement("div");
        msg.id = "knull-term-awakened";
        msg.className = "knull-term-banner";
        msg.textContent =
          "[KING_IN_BLACK] All-Black Necrosword unsheathed — the symbiote hive bows to Knull.";
        termOut.appendChild(msg);
        termOut.scrollTop = termOut.scrollHeight;
      } else if (!knullOn && existingBanner) {
        existingBanner.remove();
      }
    }
  }

  /* ==========================================================================
     7. CONTROLLER & GLOBAL KEYSTROKE LISTENER
     ========================================================================== */
  function setKnullMode(enable) {
    // Cleanly disable Carnage mode first if it was active
    if (enable && document.documentElement.classList.contains("carnage-mode")) {
      document.getElementById("carnage-revert-btn")?.click();
    }

    isKnullActive = enable;
    document.documentElement.classList.toggle("knull-mode", enable);
    if (document.body) {
      document.body.classList.toggle("knull-mode", enable);
      if (enable) {
        document.body.classList.remove("knull-flash");
        void document.body.offsetWidth;
        document.body.classList.add("knull-flash");
      }
    }

    syncChestEmblem(enable);
    syncKnullMascot(enable);
    syncKnullMessages(enable);
  }

  function mountKnullController() {
    ensureAbyssSpiralBackdrop();

    if (!document.getElementById("knull-hud-banner")) {
      const banner = document.createElement("div");
      banner.id = "knull-hud-banner";
      banner.innerHTML = `
        <span class="knull-spiral-dot"></span>
        <span>KING IN BLACK // LIVING ABYSS AWAKENED</span>
        <button type="button" id="knull-revert-btn">BANISH ABYSS</button>
      `;
      document.body.appendChild(banner);
      document.getElementById("knull-revert-btn").addEventListener("click", () => {
        setKnullMode(false);
      });
    }

    document.addEventListener(
      "keydown",
      (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const ch = KEY_CODE_MAP[e.code] || (e.key && e.key.length === 1 ? e.key.toLowerCase() : "");
        if (!ch) return;

        keyBuffer = (keyBuffer + ch).slice(-14);

        if (keyBuffer.endsWith(TRIGGER_WORD)) {
          keyBuffer = "";
          setKnullMode(!isKnullActive);
        } else if (isKnullActive && (keyBuffer.endsWith(REVERT_WORD) || keyBuffer.endsWith(CARNAGE_WORD))) {
          keyBuffer = "";
          setKnullMode(false);
        }
      },
      true
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountKnullController);
  } else {
    mountKnullController();
  }
})();