(() => {
  const TRIGGER_WORD = "carnage";
  const REVERT_WORD = "venom";
  let keyBuffer = "";
  let isCarnageActive = false;

  const KEY_CODE_MAP = {
    KeyC: "c",
    KeyA: "a",
    KeyR: "r",
    KeyN: "n",
    KeyG: "g",
    KeyE: "e",
    KeyV: "v",
    KeyO: "o",
    KeyM: "m",
  };

  /* ==========================================================================
     1. INJECT DARK-RED + BLACK WEBBING STYLESHEET
     ========================================================================== */
  const styleEl = document.createElement("style");
  styleEl.id = "carnage-easter-egg-styles";
  styleEl.textContent = `
    @keyframes carnageFlash {
      0% { box-shadow: inset 0 0 180px rgba(220, 20, 60, 0.98); }
      100% { box-shadow: inset 0 0 0 rgba(220, 20, 60, 0); }
    }

    @keyframes carnageGlitch {
      0%, 92%, 100% { transform: translate(0, 0); text-shadow: none; }
      94% { transform: translate(-2px, 1px); text-shadow: 2px 0 #050001, -2px 0 #ff1e38; }
      96% { transform: translate(2px, -1px); text-shadow: -2px 0 #050001, 2px 0 #ff1e38; }
      98% { transform: translate(-1px, 0); }
    }

    body.carnage-flash::after {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      animation: carnageFlash 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    html.carnage-mode,
    html.carnage-mode body {
      --bg: #180104;
      --surface: #260207;
      --surface-alt: #36030a;
      --border: rgba(5, 0, 1, 0.82);
      --border-strong: rgba(255, 36, 66, 0.55);
      --text: #fff2f4;
      --muted: #f2aeb8;
      --accent: #ff1a3c;
      background:
        radial-gradient(circle at 50% 12%, #6e000e 0%, #3d0007 48%, #160003 100%) !important;
      color: #fff2f4 !important;
      transition: background 0.45s ease, color 0.3s ease;
    }

    /* Full-Viewport Black Carnage Webbing Layer */
    #carnage-webbing-overlay {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 2;
      opacity: 0;
      transition: opacity 0.45s ease;
    }

    html.carnage-mode #carnage-webbing-overlay {
      opacity: 1;
    }

    html.carnage-mode .navbar {
      background: rgba(24, 1, 5, 0.9) !important;
      border-bottom: 2px solid #050001 !important;
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.75) !important;
    }

    html.carnage-mode .liquid-sheen {
      background: linear-gradient(135deg, #ffffff 12%, #ff2442 46%, #8b0000 78%, #120002 100%) !important;
      -webkit-background-clip: text !important;
      background-clip: text !important;
      color: transparent !important;
      animation: carnageGlitch 4.5s infinite;
    }

    html.carnage-mode .sec-heading {
      animation: carnageGlitch 6s infinite;
    }

    html.carnage-mode .crimson,
    html.carnage-mode .dot,
    html.carnage-mode .sec-num,
    html.carnage-mode .spec-key,
    html.carnage-mode .meta-label,
    html.carnage-mode .skill-cat,
    html.carnage-mode .source-link,
    html.carnage-mode .footer-resume-link {
      color: #ff3352 !important;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
    }

    /* Dark-Red Armor Plates with Black Symbiote Webbing Pattern */
    html.carnage-mode .status-pill,
    html.carnage-mode .terminal-card,
    html.carnage-mode .about-grid .meta-cell,
    html.carnage-mode .dossier-shell,
    html.carnage-mode .case-card,
    html.carnage-mode .skill-card,
    html.carnage-mode .contact-pill,
    html.carnage-mode .rag-panel,
    html.carnage-mode .resume-window {
      background-color: rgba(46, 2, 9, 0.92) !important;
      background-image:
        radial-gradient(circle at 100% 0%, rgba(5, 0, 1, 0.85) 0%, transparent 46%),
        radial-gradient(circle at 0% 100%, rgba(5, 0, 1, 0.85) 0%, transparent 46%),
        repeating-linear-gradient(125deg, rgba(5, 0, 1, 0.28) 0px, rgba(5, 0, 1, 0.28) 2px, transparent 2px, transparent 22px) !important;
      border: 1.5px solid #050001 !important;
      box-shadow:
        0 18px 46px rgba(0, 0, 0, 0.9),
        inset 0 0 0 1px rgba(255, 36, 66, 0.24) !important;
    }

    html.carnage-mode .terminal-top,
    html.carnage-mode .terminal-chips,
    html.carnage-mode .rag-panel-head,
    html.carnage-mode .rag-input-bar,
    html.carnage-mode .resume-bar {
      background: #140003 !important;
      border-color: #050001 !important;
    }

    html.carnage-mode .dossier-screen {
      background: radial-gradient(circle at 25% 20%, rgba(165, 0, 24, 0.42), #140003 75%) !important;
      border-color: #050001 !important;
    }

    html.carnage-mode .dossier-tile.active,
    html.carnage-mode .dossier-tile:hover,
    html.carnage-mode .t-chip:hover,
    html.carnage-mode .r-chip:hover {
      background: #8b0000 !important;
      border-color: #ff2442 !important;
      color: #ffffff !important;
    }

    html.carnage-mode .btn-primary,
    html.carnage-mode .contact-pill.primary-pill,
    html.carnage-mode .rag-avatar-badge,
    html.carnage-mode .rag-submit-btn,
    html.carnage-mode .chat-msg.user {
      background: linear-gradient(135deg, #b8001c, #59000d) !important;
      border: 1px solid #050001 !important;
      color: #ffffff !important;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.75) !important;
    }

    html.carnage-mode .btn-secondary,
    html.carnage-mode .nav-pill,
    html.carnage-mode .pill-group span,
    html.carnage-mode .t-chip,
    html.carnage-mode .rag-welcome-bubble,
    html.carnage-mode .chat-msg.bot {
      background: #1c0105 !important;
      border-color: rgba(5, 0, 1, 0.9) !important;
      color: #ffe4e8 !important;
    }

    html.carnage-mode .bar-track {
      background: #0d0002 !important;
    }

    html.carnage-mode .bar-track i {
      background: linear-gradient(90deg, #050001, #dc143c, #ff2442) !important;
    }

    html.carnage-mode .venom-chest-symbol {
      fill: #050001 !important;
      stroke: #ff2442 !important;
      stroke-width: 1.5px;
      filter: drop-shadow(0 0 14px rgba(220, 20, 60, 0.65));
    }

    html.carnage-mode .venom-puddle {
      background: radial-gradient(ellipse at center, rgba(5, 0, 1, 0.92) 0%, rgba(139, 0, 0, 0) 74%) !important;
    }

    .carnage-err-log {
      margin-top: 10px;
      padding: 7px 10px;
      background: rgba(5, 0, 1, 0.78);
      border-left: 3px solid #ff2442;
      color: #ff6b81;
      font-size: 11px;
    }

    #carnage-hud-banner {
      position: fixed;
      top: 66px;
      left: 50%;
      transform: translateX(-50%) translateY(-16px);
      z-index: 85;
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 7px 16px;
      border-radius: 999px;
      background: #140003;
      border: 1.5px solid #ff2442;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.92), 0 0 22px rgba(220, 20, 60, 0.45);
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
      color: #ffe4e8;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }

    html.carnage-mode #carnage-hud-banner {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
      pointer-events: auto;
    }

    .carnage-pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #ff2442;
      box-shadow: 0 0 10px #ff2442;
    }

    #carnage-revert-btn {
      background: #8b0000;
      color: #ffffff;
      border: 1px solid #050001;
      border-radius: 999px;
      padding: 3px 10px;
      font-family: inherit;
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
    }
  `;
  document.head.appendChild(styleEl);

  /* ==========================================================================
     2. ORGANIC BLACK WEBBING SVG OVERLAY
     ========================================================================== */
  function ensureBlackWebbingOverlay() {
    if (document.getElementById("carnage-webbing-overlay")) return;
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.id = "carnage-webbing-overlay";
    svg.setAttribute("viewBox", "0 0 1440 900");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <g fill="none" stroke="#050001" stroke-linecap="round" opacity="0.88">
        <!-- Top-Left & Top-Right Jagged Symbiote Webbing -->
        <path d="M-20,0 Q140,110 290,40 T580,120" stroke-width="6" />
        <path d="M90,0 Q190,170 80,310 T160,560" stroke-width="4.5" />
        <path d="M0,140 Q180,190 340,130 T620,220" stroke-width="3" />
        <path d="M1460,0 Q1300,130 1140,60 T860,150" stroke-width="6" />
        <path d="M1350,0 Q1240,190 1370,340 T1280,610" stroke-width="4.5" />
        <path d="M1440,170 Q1250,210 1090,150 T820,250" stroke-width="3" />

        <!-- Cross-Webbing Silk Strands -->
        <path d="M40,60 C160,90 220,180 180,290" stroke-width="2.2" />
        <path d="M160,20 C240,120 310,140 420,95" stroke-width="2" />
        <path d="M1400,70 C1280,100 1220,190 1260,300" stroke-width="2.2" />
        <path d="M1280,25 C1200,125 1130,145 1020,100" stroke-width="2" />

        <!-- Bottom Corner Black Tendril Anchor Webs -->
        <path d="M-20,900 Q170,760 350,840 T680,770" stroke-width="5.5" />
        <path d="M110,900 Q210,720 95,590" stroke-width="3.5" />
        <path d="M1460,900 Q1270,760 1090,840 T760,770" stroke-width="5.5" />
        <path d="M1330,900 Q1230,720 1345,590" stroke-width="3.5" />
      </g>
    `;
    document.body.appendChild(svg);
  }

  /* ==========================================================================
     3. RECOLOR OOZING TOP SYMBIOTE CANVAS TO DARK-RED + BLOOD HIGHLIGHTS
     ========================================================================== */
  const origFill = CanvasRenderingContext2D.prototype.fill;
  const origFillRect = CanvasRenderingContext2D.prototype.fillRect;

  CanvasRenderingContext2D.prototype.fill = function (...args) {
    if (isCarnageActive && this.canvas && this.canvas.id === "symbiote-canvas") {
      const prev = this.fillStyle;
      if (prev === "#030305") {
        this.fillStyle = "#7a0010";
        origFill.apply(this, args);
        this.fillStyle = prev;
        return;
      }
      if (typeof prev === "string" && prev.startsWith("rgba(255, 255, 255")) {
        this.fillStyle = "rgba(255, 65, 90, 0.45)";
        origFill.apply(this, args);
        this.fillStyle = prev;
        return;
      }
    }
    return origFill.apply(this, args);
  };

  CanvasRenderingContext2D.prototype.fillRect = function (...args) {
    if (isCarnageActive && this.canvas && this.canvas.id === "symbiote-canvas" && this.fillStyle === "#030305") {
      const prev = this.fillStyle;
      this.fillStyle = "#7a0010";
      origFillRect.apply(this, args);
      this.fillStyle = prev;
      return;
    }
    return origFillRect.apply(this, args);
  };

  /* ==========================================================================
     4. SWAP STANDARD WEBPAGE MESSAGES WITH CARNAGE ERROR & OVERRIDE COPY
     ========================================================================== */
  const OVERRIDE_MESSAGES = [
    {
      selector: ".status-pill span:last-child",
      html: "ERR_HOST_BREACH // CLETUS-01 · CONTAINMENT FAILED",
    },
    {
      selector: ".hero-summary",
      html: "<strong>[CRITICAL SYMBIOTE OVERRIDE // 0x616]:</strong> Neural firewall compromised. Host consciousness submerged. Maximum Carnage protocol executing across all backend &amp; security nodes.",
    },
    {
      selector: ".terminal-title",
      html: "CARNAGE-ERR // KERNEL PANIC",
    },
    {
      selector: "#projects .sec-kicker",
      html: '<span class="sec-num">ERR 02</span> / CONTAINMENT BREACH',
    },
    {
      selector: "#projects .sec-heading",
      html: "Mutated &amp; unbound strains.",
    },
    {
      selector: "#skills .sec-kicker",
      html: '<span class="sec-num">ERR 03</span> / LETHAL OVERRIDE',
    },
    {
      selector: "#skills .sec-heading",
      html: "Unstable Carnage mutations.",
    },
    {
      selector: "#contact .sec-kicker",
      html: '<span class="sec-num">ERR 04</span> / SIGNAL HIJACKED',
    },
    {
      selector: "#contact .sec-heading",
      html: "Let's spread across networks.",
    },
    {
      selector: ".contact-sub",
      html: "WARNING [503_HOST_UNREACHABLE]: Outbound comms rerouted through Maximum Carnage relay. Transmit at your own risk.",
    },
    {
      selector: ".rag-sub",
      html: '<i class="online-dot"></i> ERR_403 · MAXIMUM CARNAGE',
    },
    {
      selector: ".rag-welcome-bubble",
      html: "<strong>SYSTEM ERROR [0xCARNAGE]:</strong> Symbiote containment breached. Query the corrupted archive for Hridyansh's dossier, strains, or mutations.",
    },
  ];

  function syncOverrideMessages(carnageOn) {
    OVERRIDE_MESSAGES.forEach(({ selector, html }) => {
      const el = document.querySelector(selector);
      if (!el) return;
      if (carnageOn) {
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
      const existingErr = document.getElementById("carnage-term-panic");
      if (carnageOn && !existingErr) {
        const panic = document.createElement("div");
        panic.id = "carnage-term-panic";
        panic.className = "carnage-err-log";
        panic.textContent =
          "[KERNEL_PANIC 0xC4R] Symbiote strain CARNAGE seized host@venom — containment integrity 0%";
        termOut.appendChild(panic);
        termOut.scrollTop = termOut.scrollHeight;
      } else if (!carnageOn && existingErr) {
        existingErr.remove();
      }
    }
  }

  /* ==========================================================================
     5. MUTATE CHIBI MASCOT SVG & LABELS BETWEEN VENOM AND CARNAGE
     ========================================================================== */
  function syncSymbioteIdentity(carnageOn) {
    const mascotSvg = document.querySelector(".venom-svg");
    if (mascotSvg) {
      mascotSvg.querySelectorAll("[fill]").forEach((el) => {
        const cur = el.getAttribute("fill");
        if (carnageOn && cur === "#090a0e") {
          el.dataset.origFill = cur;
          el.setAttribute("fill", "#8b0000");
        } else if (!carnageOn && el.dataset.origFill) {
          el.setAttribute("fill", el.dataset.origFill);
        }
      });

      mascotSvg.querySelectorAll("path[stroke='#f8fafc'], path[stroke='#050001']").forEach((fangs) => {
        fangs.setAttribute("stroke", carnageOn ? "#050001" : "#f8fafc");
      });
    }

    const ragTitle = document.querySelector(".rag-head-left strong");
    const ragBadge = document.querySelector(".rag-avatar-badge");
    const watermark = document.querySelector(".readout-watermark");

    if (ragTitle) ragTitle.textContent = carnageOn ? "Carnage [ERR]" : "Venom";
    if (ragBadge) ragBadge.textContent = carnageOn ? "!" : "V";
    if (watermark) watermark.textContent = carnageOn ? "CARNAGE" : "VENOM";
  }

  /* ==========================================================================
     6. MOUNT HUD BANNER & GLOBAL KEYSTROKE CAPTURE
     ========================================================================== */
  function setCarnageMode(enable) {
    isCarnageActive = enable;
    document.documentElement.classList.toggle("carnage-mode", enable);
    if (document.body) {
      document.body.classList.toggle("carnage-mode", enable);
      if (enable) {
        document.body.classList.remove("carnage-flash");
        void document.body.offsetWidth;
        document.body.classList.add("carnage-flash");
      }
    }
    syncSymbioteIdentity(enable);
    syncOverrideMessages(enable);
  }

  function mountCarnageController() {
    ensureBlackWebbingOverlay();

    if (!document.getElementById("carnage-hud-banner")) {
      const banner = document.createElement("div");
      banner.id = "carnage-hud-banner";
      banner.innerHTML = `
        <span class="carnage-pulse-dot"></span>
        <span>ERR_SYMBIOTE_BREACH // MAXIMUM CARNAGE</span>
        <button type="button" id="carnage-revert-btn">RESTORE HOST</button>
      `;
      document.body.appendChild(banner);
      document.getElementById("carnage-revert-btn").addEventListener("click", () => {
        setCarnageMode(false);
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
          setCarnageMode(!isCarnageActive);
        } else if (isCarnageActive && keyBuffer.endsWith(REVERT_WORD)) {
          keyBuffer = "";
          setCarnageMode(false);
        }
      },
      true
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCarnageController);
  } else {
    mountCarnageController();
  }
})();