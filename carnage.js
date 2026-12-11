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
     1. INJECT CARNAGE BLOOD-RED THEME STYLESHEET
     ========================================================================== */
  const styleEl = document.createElement("style");
  styleEl.id = "carnage-easter-egg-styles";
  styleEl.textContent = `
    @keyframes carnageFlash {
      0% { box-shadow: inset 0 0 150px rgba(255, 15, 50, 0.95); }
      100% { box-shadow: inset 0 0 0 rgba(255, 15, 50, 0); }
    }

    body.carnage-flash::after {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      animation: carnageFlash 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    html.carnage-mode,
    html.carnage-mode body {
      --bg: #0b0103;
      --surface: #160307;
      --surface-alt: #22040b;
      --border: rgba(255, 42, 74, 0.26);
      --border-strong: rgba(255, 42, 74, 0.58);
      --text: #fff1f3;
      --muted: #d69aa5;
      --accent: #ff1e42;
      background: radial-gradient(circle at 50% 0%, #33040e 0%, #140205 55%, #070102 100%) !important;
      color: #fff1f3 !important;
      transition: background 0.45s ease, color 0.3s ease;
    }

    html.carnage-mode .navbar {
      background: rgba(16, 2, 5, 0.9) !important;
      border-bottom-color: rgba(255, 36, 68, 0.38) !important;
    }

    html.carnage-mode .liquid-sheen {
      background: linear-gradient(120deg, #ffffff 15%, #ff2a4b 48%, #99081e 75%, #ff6b81 100%) !important;
      -webkit-background-clip: text !important;
      background-clip: text !important;
      color: transparent !important;
    }

    html.carnage-mode .crimson,
    html.carnage-mode .dot,
    html.carnage-mode .sec-num,
    html.carnage-mode .spec-key,
    html.carnage-mode .meta-label,
    html.carnage-mode .skill-cat,
    html.carnage-mode .source-link,
    html.carnage-mode .footer-resume-link {
      color: #ff2a4b !important;
    }

    html.carnage-mode .status-pill,
    html.carnage-mode .terminal-card,
    html.carnage-mode .about-grid .meta-cell,
    html.carnage-mode .dossier-shell,
    html.carnage-mode .case-card,
    html.carnage-mode .skill-card,
    html.carnage-mode .contact-pill,
    html.carnage-mode .rag-panel,
    html.carnage-mode .resume-window {
      background-color: rgba(24, 3, 8, 0.92) !important;
      border-color: rgba(255, 38, 70, 0.42) !important;
      box-shadow: 0 18px 48px rgba(0, 0, 0, 0.85), 0 0 28px rgba(225, 29, 72, 0.22) !important;
    }

    html.carnage-mode .terminal-top,
    html.carnage-mode .terminal-chips,
    html.carnage-mode .rag-panel-head,
    html.carnage-mode .rag-input-bar,
    html.carnage-mode .resume-bar {
      background: #100205 !important;
      border-color: rgba(255, 38, 70, 0.3) !important;
    }

    html.carnage-mode .dossier-screen {
      background: radial-gradient(circle at 25% 20%, rgba(255, 30, 66, 0.24), #0d0104 72%) !important;
      border-color: rgba(255, 38, 70, 0.48) !important;
    }

    html.carnage-mode .dossier-tile.active,
    html.carnage-mode .dossier-tile:hover,
    html.carnage-mode .t-chip:hover,
    html.carnage-mode .r-chip:hover {
      background: rgba(255, 30, 66, 0.25) !important;
      border-color: #ff2a4b !important;
      color: #ffffff !important;
    }

    html.carnage-mode .btn-primary,
    html.carnage-mode .contact-pill.primary-pill,
    html.carnage-mode .rag-avatar-badge,
    html.carnage-mode .rag-submit-btn,
    html.carnage-mode .chat-msg.user {
      background: linear-gradient(135deg, #e11d48, #881337) !important;
      border-color: #ff2a4b !important;
      color: #ffffff !important;
    }

    html.carnage-mode .btn-secondary,
    html.carnage-mode .nav-pill,
    html.carnage-mode .pill-group span,
    html.carnage-mode .t-chip,
    html.carnage-mode .rag-welcome-bubble,
    html.carnage-mode .chat-msg.bot {
      background: #1c0409 !important;
      border-color: rgba(255, 42, 74, 0.35) !important;
      color: #ffe4e8 !important;
    }

    html.carnage-mode .bar-track i {
      background: linear-gradient(90deg, #9f1239, #ff2a4b) !important;
    }

    html.carnage-mode .venom-chest-symbol {
      fill: #e11d48 !important;
      filter: drop-shadow(0 0 14px rgba(255, 30, 66, 0.55));
    }

    html.carnage-mode .venom-puddle {
      background: radial-gradient(ellipse at center, rgba(225, 29, 72, 0.65) 0%, rgba(120, 8, 28, 0) 72%) !important;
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
      background: rgba(24, 3, 8, 0.94);
      border: 1px solid #ff2a4b;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.85), 0 0 20px rgba(255, 30, 66, 0.35);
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
      background: #ff2a4b;
      box-shadow: 0 0 10px #ff2a4b;
    }

    #carnage-revert-btn {
      background: #ff1e42;
      color: #ffffff;
      border: none;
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
     2. RECOLOR OOZING TOP SYMBIOTE CANVAS TO ARTERIAL BLOOD RED
     ========================================================================== */
  const origFill = CanvasRenderingContext2D.prototype.fill;
  const origFillRect = CanvasRenderingContext2D.prototype.fillRect;

  CanvasRenderingContext2D.prototype.fill = function (...args) {
    if (isCarnageActive && this.canvas && this.canvas.id === "symbiote-canvas") {
      const prev = this.fillStyle;
      if (prev === "#030305") {
        this.fillStyle = "#5c0615";
        origFill.apply(this, args);
        this.fillStyle = prev;
        return;
      }
      if (typeof prev === "string" && prev.startsWith("rgba(255, 255, 255")) {
        this.fillStyle = "rgba(255, 110, 130, 0.38)";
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
      this.fillStyle = "#5c0615";
      origFillRect.apply(this, args);
      this.fillStyle = prev;
      return;
    }
    return origFillRect.apply(this, args);
  };

  /* ==========================================================================
     3. MUTATE CHIBI MASCOT SVG & LABELS BETWEEN VENOM AND CARNAGE
     ========================================================================== */
  function syncSymbioteIdentity(carnageOn) {
    const mascotSvg = document.querySelector(".venom-svg");
    if (mascotSvg) {
      mascotSvg.querySelectorAll("[fill]").forEach((el) => {
        const cur = el.getAttribute("fill");
        if (carnageOn && cur === "#090a0e") {
          el.dataset.origFill = cur;
          el.setAttribute("fill", "#85071b");
        } else if (!carnageOn && el.dataset.origFill) {
          el.setAttribute("fill", el.dataset.origFill);
        }
      });

      mascotSvg.querySelectorAll("path[stroke='#f8fafc'], path[stroke='#090a0e']").forEach((fangs) => {
        fangs.setAttribute("stroke", carnageOn ? "#090a0e" : "#f8fafc");
      });
    }

    const ragTitle = document.querySelector(".rag-head-left strong");
    const ragBadge = document.querySelector(".rag-avatar-badge");
    const watermark = document.querySelector(".readout-watermark");

    if (ragTitle) ragTitle.textContent = carnageOn ? "Carnage" : "Venom";
    if (ragBadge) ragBadge.textContent = carnageOn ? "C" : "V";
    if (watermark) watermark.textContent = carnageOn ? "CARNAGE" : "VENOM";
  }

  /* ==========================================================================
     4. MOUNT HUD BANNER & GLOBAL KEYSTROKE CAPTURE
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
  }

  function mountCarnageController() {
    if (!document.getElementById("carnage-hud-banner")) {
      const banner = document.createElement("div");
      banner.id = "carnage-hud-banner";
      banner.innerHTML = `
        <span class="carnage-pulse-dot"></span>
        <span>MAXIMUM CARNAGE // SYMBIOTE OVERRIDE</span>
        <button type="button" id="carnage-revert-btn">REVERT</button>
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

    console.info("[Carnage EE] Armed — type 'carnage' anywhere on the page.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCarnageController);
  } else {
    mountCarnageController();
  }
})();