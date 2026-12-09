gsap.registerPlugin(ScrollTrigger);

const cv = document.getElementById("mx"), cx = cv.getContext("2d");
const CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ</>[]{}";
const FS = 14; let cols, drops;
function initMx() { cv.width = innerWidth; cv.height = innerHeight; cols = Math.floor(cv.width / FS); drops = Array(cols).fill(1) }
initMx(); window.addEventListener("resize", initMx);
const vmask = [
  "       .---.       ",
  "      /     \\      ",
  "     | () () |     ",
  "      \\  ^  /      ",
  "       |||||       ",
  "       '---'       "
];

const maskASCII = [
  "                                                                ",
  "                      .xOOOOOOOOOOOOOOOOx.                      ",
  "                    .xOOOOOOOOOOOOOOOOOOOOx.                    ",
  "                  .xOOOOOOOOOOOOOOOOOOOOOOOOx.                  ",
  "                 xOOOOOOOOOOOOOOOOOOOOOOOOOOOOx                 ",
  "                xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx                ",
  "               xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx               ",
  "              xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx              ",
  "             xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx             ",
  "             xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx             ",
  "            xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx            ",
  "            xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx            ",
  "            xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx            ",
  "            xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx            ",
  "            xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx            ",
  "            xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx            ",
  "            xOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOx            ",
  "            xOOOOOOOOx      OOOOOOOO      xOOOOOOOOx            ",
  "            xOOOOOOx        OOOOOOOO        xOOOOOOx            ",
  "            xOOOOOx         OOOOOOOO         xOOOOOx            ",
  "            xOOOOOx         OOOOOOOO         xOOOOOx            ",
  "            xOOOOOx         OOOOOOOO         xOOOOOx            ",
  "            xOOOOOOx        OOOOOOOO        xOOOOOOx            ",
  "            xOOOOOOOOxx    xOOOOOOOOx    xxOOOOOOOOx            ",
  "             xOOOOOOOOOxxxxOOOOOOOOOOxxxxOOOOOOOOOx             ",
  "             xOOOOOOOOOxxxxOOOOOOOOOOxxxxOOOOOOOOOx             ",
  "              xOOOOOOOOOxx  xOOOOOOx  xxOOOOOOOOOx              ",
  "               xOOOOOOOOOx   xxOOxx   xOOOOOOOOOx               ",
  "                xOOOOOOOOOx          xOOOOOOOOOx                ",
  "                 xOOOOOOOOOx        xOOOOOOOOOx                 ",
  "                  xOOOOOOOOOx      xOOOOOOOOOx                  ",
  "                   xOOOOOOOOxxxxxxxxOOOOOOOOx                   ",
  "                    xOOOOOOOOOOOOOOOOOOOOOOx                    ",
  "                     xOOOOOOOOOOOOOOOOOOOOx                     ",
  "                     xOOOOOOOOOOOOOOOOOOOOx                     ",
  "                     xOOOOOOOOOOOOOOOOOOOOx                     ",
  "                      xOOxxOOxxOOxxOOxxOOx                      ",
  "                      xOO  OO  OO  OO  OOx                      ",
  "                      xOO  OO  OO  OO  OOx                      ",
  "                      xOO  OO  OO  OO  OOx                      ",
  "                      xOO  OO  OO  OO  OOx                      ",
  "                      xOO  OO  OO  OO  OOx                      ",
  "                      xOO  OO  OO  OO  OOx                      ",
  "                      xOOxxOOxxOOxxOOxxOOx                      ",
  "                      xOOOOOOOOOOOOOOOOOOx                      ",
  "                       xOOOOOOOOOOOOOOOOx                       ",
  "                        xOOOOOOOOOOOOOOx                        ",
  "                          xxxxxxxxxxxx                          ",
  "                                                                "
];

let showHacked = false;
window._pageTransitioning = false;

let _lastMxFrame = 0;
function renderMatrixFrame(now) {
  requestAnimationFrame(renderMatrixFrame);
  if (document.hidden || window._pageTransitioning) return;
  if (now - _lastMxFrame < 38) return; // smooth ~26-30fps rain, zero main-thread blocking
  _lastMxFrame = now;

  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (isLight) {
    cx.fillStyle = "rgba(242,245,248,.07)"; cx.fillRect(0, 0, cv.width, cv.height);
    cx.font = FS + "px IBM Plex Mono,monospace";
    for (let i = 0; i < drops.length; i++) {
      const r = Math.random();
      if (r > .97) cx.fillStyle = "rgba(10,30,50,1)";
      else if (r > .85) cx.fillStyle = "rgba(20,60,100,.9)";
      else cx.fillStyle = "rgba(30,80,130,.6)";
      cx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * FS, drops[i] * FS);
      if (drops[i] * FS > cv.height && Math.random() > .976) drops[i] = 0;
      drops[i]++;
    }
  } else {
    cx.fillStyle = showHacked ? "rgba(4,10,15,0.08)" : "rgba(4,10,15,0.05)";
    cx.fillRect(0, 0, cv.width, cv.height);
    cx.font = FS + "px IBM Plex Mono,monospace";

    for (let i = 0; i < drops.length; i++) {
      const r = Math.random();
      const x = i;
      const y = drops[i];
      let char = CHARS[Math.floor(Math.random() * CHARS.length)];

      let inMask = false;
      let maskChar = ' ';

      if (showHacked) {
        const mCols = maskASCII[0].length;
        const mRows = maskASCII.length;
        const startX = Math.floor(cols / 2 - mCols / 2);
        const startY = Math.floor((cv.height / FS) / 2 - mRows / 2);

        if (x >= startX && x < startX + mCols && y >= startY && y < startY + mRows) {
          maskChar = maskASCII[y - startY][x - startX];
          if (maskChar !== ' ') inMask = true;
        }
      }

      if (inMask) {
        if (maskChar === 'O') {
          cx.fillStyle = "#ff0000"; cx.shadowBlur = 10; cx.shadowColor = "#ff0000";
        } else if (maskChar === 'x') {
          cx.fillStyle = "#ff3333"; cx.shadowBlur = 8; cx.shadowColor = "#ff0000";
        } else {
          cx.fillStyle = "rgba(255, 0, 0, 0.6)"; cx.shadowBlur = 2; cx.shadowColor = "#ff0000";
        }
      } else {
        if (showHacked) {
          cx.shadowBlur = 0;
          if (r > .98) cx.fillStyle = "rgba(255,255,255,0.3)";
          else if (r > .90) cx.fillStyle = "rgba(46, 204, 113, 0.4)";
          else cx.fillStyle = "rgba(46, 204, 113, 0.08)";
        } else {
          if (r > .97) cx.fillStyle = "rgba(200,235,255,1)";
          else if (r > .85) cx.fillStyle = "rgba(74,144,184,1)";
          else cx.fillStyle = "rgba(74,144,184,0.65)";
        }
      }

      cx.fillText(char, x * FS, y * FS);
      if (y * FS > cv.height && Math.random() > .976) drops[i] = 0;
      drops[i]++;
    }

    if (showHacked) {
      const boxText = " SYSTEM FAILURE // HACKED BY TEFA ";
      cx.font = "bold " + (FS + 2) + "px IBM Plex Mono,monospace";
      const textMetrics = cx.measureText(boxText);
      const bw = textMetrics.width + 40;
      const bh = FS * 3;
      const bx = cv.width / 2 - bw / 2;
      const by = cv.height / 2 - bh / 2 + FS * 10;

      cx.fillStyle = "rgba(4,10,15,0.95)";
      cx.shadowBlur = 0;
      cx.fillRect(bx, by, bw, bh);

      cx.strokeStyle = "#2ecc71";
      cx.lineWidth = 2;
      cx.strokeRect(bx, by, bw, bh);

      cx.fillStyle = "#ffffff";
      cx.textAlign = "center";
      cx.shadowBlur = 15;
      cx.shadowColor = "#2ecc71";
      cx.fillText(boxText, cv.width / 2, by + bh / 2 + FS * 0.35);
      cx.textAlign = "left";
      cx.shadowBlur = 0;
    }
  }
}
requestAnimationFrame(renderMatrixFrame);

const cur = document.getElementById("cur"), cr = document.getElementById("cur-r");
let mx = -100, my = -100, rx = -100, ry = -100, lastHover = false;
const INTERACTIVE_SEL = "a, button, .nc, .noc-card, .gh-card, .topo-node, .et-badge, .cmd-item, input, textarea, [onclick]";
document.addEventListener("mousemove", e => {
  mx = e.clientX; my = e.clientY;
  const isOver = !!(e.target && e.target.closest && e.target.closest(INTERACTIVE_SEL));
  if (isOver !== lastHover) {
    lastHover = isOver;
    if (cur) cur.classList.toggle("cur-hover", isOver);
    if (cr) cr.classList.toggle("cur-hover", isOver);
  }
}, { passive: true });
document.addEventListener("mousedown", e => {
  if (cur) cur.classList.add("cur-down");
  if (cr) cr.classList.add("cur-down");
  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    const rip = document.createElement("div");
    rip.className = "cur-ripple";
    rip.style.left = e.clientX + "px";
    rip.style.top = e.clientY + "px";
    document.body.appendChild(rip);
    setTimeout(() => rip.remove(), 460);
  }
}, { passive: true });
document.addEventListener("mouseup", () => {
  if (cur) cur.classList.remove("cur-down");
  if (cr) cr.classList.remove("cur-down");
}, { passive: true });
(function tick() {
  if (cur) cur.style.transform = `translate3d(${mx - 3}px,${my - 2}px,0)`;
  rx += (mx - rx) * .2; ry += (my - ry) * .2;
  if (cr) cr.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
  requestAnimationFrame(tick);
})();

function applyTheme(theme) {
  const t = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);
  const btn = document.getElementById("theme-btn");
  if (btn) btn.textContent = t === "light" ? "🌙" : "☀";
  if (typeof active !== "undefined" && !active && typeof resetPageColor === "function") {
    resetPageColor();
  }
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("site_theme", next); } catch (_) {}
}

(function restoreSavedTheme() {
  try {
    const saved = localStorage.getItem("site_theme");
    if (saved === "light" || saved === "dark") applyTheme(saved);
  } catch (_) {}
})();

let currentMode = "normal";
let isTransitioningMode = false;

function setMode(m) {
  if (currentMode === m || isTransitioningMode) return;
  currentMode = m;
  if (typeof updateMobMenuJump === "function") updateMobMenuJump();
  isTransitioningMode = true;

  const cli = document.getElementById("cli");
  const app = document.getElementById("app");
  const soc = document.getElementById("soc");
  const normalBtn = document.getElementById("normal-btn");
  const cliBtn = document.getElementById("cli-btn");

  if (m === "cli") {
    normalBtn.classList.remove("active-mode");
    cliBtn.classList.add("active-mode");

    gsap.timeline({
      onComplete: () => {
        app.style.display = "none";
        soc.style.opacity = "0";
        soc.style.pointerEvents = "none";
        document.getElementById("cli-in").focus();
        if (!cliBooted) { bootCLI(); cliBooted = true; }
        isTransitioningMode = false;
      }
    })
    .to(app, {
      opacity: 0,
      scale: 0.985,
      filter: "blur(4px)",
      duration: 0.22,
      ease: "power2.in"
    })
    .call(() => {
      cli.style.display = "flex";
      gsap.set(cli, { opacity: 0, scale: 1.015, filter: "brightness(1.5) blur(2px)" });
    })
    .to(cli, {
      opacity: 1,
      scale: 1,
      filter: "brightness(1) blur(0px)",
      duration: 0.26,
      ease: "power2.out"
    });

  } else {
    cliBtn.classList.remove("active-mode");
    normalBtn.classList.add("active-mode");

    gsap.timeline({
      onComplete: () => {
        cli.style.display = "none";
        soc.style.opacity = "1";
        soc.style.pointerEvents = "auto";
        isTransitioningMode = false;
      }
    })
    .to(cli, {
      opacity: 0,
      scale: 0.985,
      filter: "brightness(0.6) blur(3px)",
      duration: 0.2,
      ease: "power2.in"
    })
    .call(() => {
      app.style.display = "block";
      gsap.set(app, { opacity: 0, scale: 0.985, filter: "blur(4px)" });
    })
    .to(app, {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: 0.26,
      ease: "power2.out"
    });
  }
}

// Hardware Detection for Realistic Boot
const getHardwareSpecs = () => {
  const cores = navigator.hardwareConcurrency || "Unknown";
  const ram = navigator.deviceMemory ? `${navigator.deviceMemory}GB` : "Standard";
  const screenRes = `${window.screen.width}x${window.screen.height}`;
  let gpu = "Generic Graphics";
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (gl) {
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      gpu = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
    }
  } catch (e) { }

  return [
    { t: `Starting MSL_OS Kernel v2.0.4...`, s: "info" },
    { t: `Checking CPU: ${cores} Logical Cores detected... [OK]`, s: "ok" },
    { t: `Detected GPU: ${gpu.split(',')[0]}... [OK]`, s: "ok" },
    { t: `Memory Check: ${ram} available system RAM... [OK]`, s: "ok" },
    { t: `Display: ${screenRes} High-Res found... [OK]`, s: "ok" },
    { t: "Mounting /dev/sda1 on /system/core... [OK]", s: "ok" },
    { t: "Initializing network protocols (IPSec, OSPF)...", s: "info" },
    { t: "Establishing VPN tunnel to Main_Data_Center... [OK]", s: "ok" },
    { t: "Scanning for unauthorized network intrusions... [NONE]", s: "ok" },
    { t: "Loading Virtualization Cluster (Hyper-V/ESXi)...", s: "info" },
    { t: "Starting Homelab Monitoring Dashboard v3.1...", s: "info" },
    { t: "Applying glassmorphism UI patches...", s: "info" },
    { t: "Kernel boot process complete. Handover to Shell.", s: "ok" }
  ];
};

const bootLines = getHardwareSpecs();

let pct = 0;
const pEl = document.getElementById("ld-p"), bEl = document.getElementById("ld-b"), lowEl = document.getElementById("boot-logs"), tEl = document.getElementById("ld-t");

function addBootLine(text, status) {
  const line = document.createElement("div");
  line.className = "boot-line";
  line.innerHTML = `<span class="time">[${new Date().toLocaleTimeString('en-GB')}]</span> <span class="${status}">${text}</span>`;
  lowEl.appendChild(line);
  lowEl.scrollTop = lowEl.scrollHeight;
}

let lineIdx = 0;
const ldT = setInterval(() => {
  pct += Math.random() * 8 + 4;
  if (pct > 100) pct = 100;

  pEl.textContent = Math.floor(pct) + "%";
  bEl.style.width = pct + "%";

  if (lineIdx < bootLines.length && pct >= (lineIdx / bootLines.length) * 100) {
    addBootLine(bootLines[lineIdx].t, bootLines[lineIdx].s);
    lineIdx++;
  }

  if (pct >= 100) {
    clearInterval(ldT);
    tEl.textContent = "SYSTEM_READY: TRUE";
    tEl.style.color = "var(--grn)";
    setTimeout(() => {
      skipBoot();
    }, 700);
  }
}, 60);

function skipBoot() {
  if (window._bootDone) return;
  window._bootDone = true;
  try { sessionStorage.setItem("msl_boot_seen", "1"); } catch (_) {}
  if (typeof ldT !== "undefined" && ldT) clearInterval(ldT);
  const loader = document.getElementById("loader");
  if (loader) {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.35,
      ease: "power2.out",
      onComplete: () => {
        loader.style.display = "none";
        launchHero();
      }
    });
  } else {
    launchHero();
  }
}

// Skip boot instantly on repeat visits within the same browser session
try {
  if (sessionStorage.getItem("msl_boot_seen") === "1") {
    window._bootDone = true;
    if (typeof ldT !== "undefined" && ldT) clearInterval(ldT);
    const ld = document.getElementById("loader");
    if (ld) ld.style.display = "none";
    window.addEventListener("DOMContentLoaded", () => launchHero());
    if (document.readyState !== "loading") launchHero();
  }
} catch (_) {}

// Failsafe: automatically unveil hero if boot takes longer than 3.5s
setTimeout(() => {
  if (!window._bootDone) {
    skipBoot();
  }
}, 3500);

function launchHero() {
  if (window._heroLaunched) return;
  window._heroLaunched = true;
  setMode("normal");
  const tl = gsap.timeline();
  tl.to("#schip", { opacity: 1, duration: .5, ease: "power3.out" })
    .to("#eyl", { width: 42, duration: .6, ease: "power2.out" }, "-=.1")
    .to("#eyt", { opacity: 1, duration: .4 }, "-=.2")
    .to("#h1a", { clipPath: "inset(0 0 0% 0)", duration: .75, ease: "power4.out" }, "-=.1")
    .to("#h1b", { clipPath: "inset(0 0 0% 0)", duration: .75, ease: "power4.out" }, "-=.55")
    .to("#hrole", { opacity: 1, duration: .5 }, "-=.3")
    .to("#hero-typewriter", { opacity: 1, duration: .45 }, "-=.25")
    .to("#hsub", { opacity: 1, duration: .55 }, "-=.2")
    .to("#hmet", { opacity: 1, duration: .5 }, "-=.2")
    .to("#hbtns", { opacity: 1, duration: .5 }, "-=.2");

  // Right Column Cyber NOC Entrance
  gsap.fromTo("#home-noc",
    { opacity: 0, y: 24, scale: 0.98 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.7,
      delay: 0.5,
      ease: "power3.out",
      onStart: () => {
        const noc = document.getElementById("home-noc");
        if (noc) noc.style.opacity = "1";
      }
    }
  );

  // Stagger NOC Cards inside
  gsap.fromTo(".noc-card",
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, stagger: 0.08, duration: 0.45, delay: 0.8, ease: "power2.out" }
  );

  // Reveal Console Terminal Wrap
  gsap.fromTo(".noc-console-wrap",
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.45, delay: 1.15, ease: "power2.out" }
  );

  // Stagger Stats Underneath
  gsap.fromTo(".hstat",
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.08,
      duration: 0.5,
      delay: 1.35,
      ease: "power3.out",
      onStart: () => {
        const hs = document.getElementById("hstats");
        if (hs) hs.style.opacity = "1";
        if (typeof animateHeroStats === "function") animateHeroStats();
      }
    }
  );

  // Reveal Live GitHub Section & Start Live Engines
  gsap.fromTo("#gh-live-section",
    { opacity: 0, y: 18 },
    { opacity: 1, y: 0, duration: 0.55, delay: 1.55, ease: "power3.out" }
  );
  if (typeof initLivePortfolioEngines === "function") initLivePortfolioEngines();

  // Enterprise Trust Bar Entrance (single-line rotating ticker handles badge transitions)
  gsap.fromTo("#etrust",
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: 0.55,
      delay: 1.55,
      ease: "power3.out",
      onStart: () => {
        const et = document.getElementById("etrust");
        if (et) et.style.opacity = "1";
      }
    }
  );

  // Nav Cards
  gsap.fromTo(".nc",
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.07,
      duration: 0.5,
      delay: 1.85,
      ease: "power3.out",
      clearProps: "transform",
      onStart: () => {
        const nc = document.getElementById("nav-cards");
        if (nc) nc.style.opacity = "1";
      }
    }
  );
}

function animateBars(pageId) {
  const bars = document.querySelectorAll("#pg-" + pageId + " .bar-fill, #pg-" + pageId + " .domain-fill");
  setTimeout(() => { bars.forEach(b => { b.style.width = (b.dataset.pct || "0") + "%" }) }, 300);
}

let active = null;
const NAMES = { summary: "Summary", experience: "Experience", education: "Education", achievements: "Achievements", skills: "Skills", analysis: "Analysis", contact: "Contact", casestudies: "Case Studies", socialproof: "Social Proof", projects: "Projects", homelab: "Homelab", services: "IT Services", certgallery: "Cert Gallery", techlibrary: "Tech Library" };

/* ══ PAGE ACCENT COLORS — matches each nav card gradient ══ */
const PAGE_COLORS = {
  summary: { acc: "#74ebd5", acc2: "#6ab8c8" },  /* 👤 pearl teal-lavender  */
  experience: { acc: "#f5af19", acc2: "#c97b38" },  /* 💼 leather amber        */
  skills: { acc: "#44e86a", acc2: "#24c840" },  /* ⚡ electric lime-green  */
  projects: { acc: "#c471ed", acc2: "#12c2e9" },  /* 🚀 cosmic purple-cyan   */
  homelab: { acc: "#00c9ff", acc2: "#1adfb2" },  /* 🖥️ screen cyan-mint     */
  services: { acc: "#f5af19", acc2: "#f12711" },  /* 🛠️ industrial amber-red */
  casestudies: { acc: "#d4a840", acc2: "#bf953f" },  /* 💡 insight gold         */
  education: { acc: "#38ef7d", acc2: "#11998e" },  /* 🎓 academic teal-green  */
  certgallery: { acc: "#ff9472", acc2: "#f2709c" },  /* 📜 rose-coral           */
  achievements: { acc: "#ff6b35", acc2: "#FF0844" },  /* 🏆 champion fire        */
  techlibrary: { acc: "#ba68c8", acc2: "#9c27b0" },  /* 📚 knowledge plum       */
  analysis: { acc: "#ff6a00", acc2: "#ee0979" },  /* 📊 hot data coral       */
  socialproof: { acc: "#f9a12e", acc2: "#f7e61d" },  /* ⭐ star gold             */
  contact: { acc: "#00d2ff", acc2: "#3a7bd5" },  /* 📡 signal blue          */
};

function applyPageColor(id) {
  const c = PAGE_COLORS[id];
  if (!c) return;
  const r = document.documentElement;
  r.style.setProperty("--acc", c.acc);
  r.style.setProperty("--acc2", c.acc2);
  r.style.setProperty("--bar-bg", "rgba(0,0,0,0.08)");
}
function resetPageColor() {
  const r = document.documentElement;
  const dark = document.documentElement.getAttribute("data-theme") === "light";
  r.style.setProperty("--acc", dark ? "#1e6a9a" : "#4a90b8");
  r.style.setProperty("--acc2", dark ? "#144d72" : "#2a5c7a");
  r.style.setProperty("--bar-bg", dark ? "rgba(30,106,154,.09)" : "rgba(74,144,184,.08)");
}

function goPage(id, pushHash = true) {
  const ov = document.getElementById("pg-" + id);
  if (!ov) return;
  const home = document.getElementById("pg-home");
  const prevOv = active ? document.getElementById("pg-" + active) : null;
  active = id;
  window._pageTransitioning = true;
  applyPageColor(id);

  gsap.killTweensOf([home, ov, prevOv].filter(Boolean));
  if (prevOv && prevOv !== ov) gsap.set(prevOv, { display: "none", clearProps: "opacity,x,xPercent,transform" });

  gsap.set(ov, { display: "block", opacity: 0, x: 28, force3D: true });
  ov.scrollTop = 0;
  document.getElementById("prog-b").style.width = "0";
  const bb = document.getElementById("back-btn");
  bb.style.display = "flex";
  const pt = document.getElementById("page-title");
  pt.textContent = (currentLang === "ar" && AR_NAMES[id]) ? AR_NAMES[id] : (NAMES[id] || id.toUpperCase());

  gsap.timeline({
    onComplete: () => {
      gsap.set(home, { display: "none", clearProps: "x,transform" });
      gsap.set(ov, { clearProps: "x,transform" });
      window._pageTransitioning = false;
    }
  })
    .to(home, { x: -24, opacity: 0, duration: 0.18, ease: "power2.in", force3D: true }, 0)
    .to(ov, { opacity: 1, x: 0, duration: 0.24, ease: "power3.out", force3D: true }, 0.06);

  gsap.to(pt, { opacity: 1, duration: 0.2, delay: 0.08 });
  if (typeof updateMobMenuJump === "function") updateMobMenuJump();
  if (id === "skills" || id === "analysis") animateBars(id);
  if (id === "analysis") {
    setTimeout(initSkillsChart, 120);
  }

  if (pushHash && window.location.hash !== "#" + id) {
    try {
      history.pushState({ page: id }, "", "#" + id);
    } catch(e) {
      window.location.hash = id;
    }
  }
}

function goHome(pushHash = true) {
  if (!active) return;
  const ov = document.getElementById("pg-" + active);
  const home = document.getElementById("pg-home");
  const pt = document.getElementById("page-title");
  window._pageTransitioning = true;

  gsap.killTweensOf([home, ov].filter(Boolean));
  gsap.set(home, { display: "block", x: -24, opacity: 0, force3D: true });

  gsap.timeline({
    onComplete: () => {
      gsap.set(ov, { display: "none", clearProps: "opacity,x,transform" });
      gsap.set(home, { clearProps: "x,transform" });
      active = null;
      window._pageTransitioning = false;
      document.getElementById("prog-b").style.width = "0";
    }
  })
    .to(ov, { opacity: 0, x: 24, duration: 0.18, ease: "power2.in", force3D: true }, 0)
    .to(home, { x: 0, opacity: 1, duration: 0.24, ease: "power3.out", force3D: true }, 0.06);

  document.getElementById("back-btn").style.display = "none";
  gsap.to(pt, { opacity: 0, duration: 0.16 });
  resetPageColor();
  if (typeof updateMobMenuJump === "function") setTimeout(updateMobMenuJump, 60);

  if (pushHash && window.location.hash) {
    try {
      history.pushState({ page: "home" }, "", window.location.pathname + window.location.search);
    } catch(e) {
      window.location.hash = "";
    }
  }
}

// Handle Browser Back / Forward Buttons
window.addEventListener("popstate", () => {
  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById("pg-" + hash)) {
    goPage(hash, false);
  } else {
    goHome(false);
  }
});

// Auto-route on initial page load if URL has hash (e.g. #casestudies)
window.addEventListener("load", () => {
  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById("pg-" + hash)) {
    skipBoot();
    setTimeout(() => {
      goPage(hash, false);
    }, 100);
  }
});

document.querySelectorAll(".pov").forEach(pg => { pg.addEventListener("scroll", () => { const p = pg.scrollTop / (pg.scrollHeight - pg.clientHeight) * 100; document.getElementById("prog-b").style.width = p + "%" }) });
document.addEventListener("keydown", e => {
  const lb = document.getElementById('cert-lightbox');
  if (lb && lb.classList.contains('open')) {
    if (e.key === "Escape") { closeCert(); return; }
    if (e.key === "ArrowLeft") { prevCert(); return; }
    if (e.key === "ArrowRight") { nextCert(); return; }
  }

  if (e.key === "Escape") {
    if (typeof currentMode !== 'undefined' && currentMode === "cli") {
      setMode("normal");
    } else if (active) {
      goHome();
    }
  }
  if (e.key === "Backspace" && typeof currentMode !== 'undefined' && currentMode !== "cli" && active && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") { e.preventDefault(); goHome() }
});
let cliBooted = false;
let cliHistory = [], cliHistIdx = -1;
const CMDS = [
  "help", "whoismsl", "summary", "experience", "skills", "projects", "homelab", "services",
  "casestudies", "education", "certgallery", "achievements", "techlibrary", "analysis", "socialproof",
  "contact", "clear", "exit", "ls", "date", "sudo", "ping", "top", "matrix", "neofetch",
  "show", "sh", "cisco", "enable", "en", "conf", "cat", "download", "status", "specs", "vcard"
];

let ciscoMode = "user"; // "user", "privileged", "config"

const D = {
  whoismsl: `<span class="cli-h">// WHO IS MOHAMED SAYID LOTFY</span>

  <span class="cli-grn">Name      :</span> Mohamed Sayid Lotfy
  <span class="cli-grn">Role      :</span> Infrastructure & Security Engineer · IT Operations Lead
  <span class="cli-grn">Experience:</span> 5+ Years Hands-on (Enterprise, Healthcare, Financial)
  <span class="cli-grn">Location  :</span> Cairo, Egypt 🇪🇬
  <span class="cli-grn">Email     :</span> mohamed-sayid@outlook.com
  <span class="cli-grn">Phone     :</span> +20 150 333 3155
  <span class="cli-grn">LinkedIn  :</span> linkedin.com/in/mohamedelsayid
  <span class="cli-grn">Status    :</span> <span class="cli-grn">● Open to Senior Infrastructure & IT Operations Roles</span>

  <span class="cli-ylw">Current Leadership:</span>
  IT Operations Manager at Viion · Leading infrastructure across 5 branch sites
  with a 5-person engineering team, managing 200+ Cisco network devices.

  <span class="cli-ylw">Certifications & Accreditations:</span>
  🥇 Cisco Certified Network Associate (CCNA) — ID: CSCO15040282 (Valid to 2028)
  ⚙️ Cisco Certified Network Professional (CCNP) Enterprise Core (ENCOR)
  ⚙️ CCNP Security (SCOR) & Fortinet NSE 1, 2, 3
  🖥️ MCSA Windows Server 2016 (60 Hours) · SCAL Academy
  🎓 B.Sc. in Management Information Systems (MIS) — Al-Abbasiya Institute

  <span class="cli-ylw">Languages :</span> Arabic (Native) · English (Advanced / Professional)
  <span class="cli-ylw">Military  :</span> Permanently Exempt (معافى نهائياً)`,

  help: `<span class="cli-h">// AVAILABLE TERMINAL COMMANDS</span>

  <span class="cli-ylw">Navigation & Sections:</span>
  <span class="cli-grn">1</span> / <span class="cli-grn">whoismsl</span>      → Identity & contact details
  <span class="cli-grn">2</span> / <span class="cli-grn">summary</span>       → Professional overview & key metrics
  <span class="cli-grn">3</span> / <span class="cli-grn">experience</span>    → Full verified work history & projects
  <span class="cli-grn">4</span> / <span class="cli-grn">skills</span>        → Technical arsenal & protocols
  <span class="cli-grn">5</span> / <span class="cli-grn">projects</span>      → Executed enterprise IT initiatives
  <span class="cli-grn">6</span> / <span class="cli-grn">homelab</span>       → Virtualization cluster & lab specs
  <span class="cli-grn">7</span> / <span class="cli-grn">services</span>      → IT engineering & consulting solutions
  <span class="cli-grn">8</span> / <span class="cli-grn">casestudies</span>   → Real-world architectural case studies
  <span class="cli-grn">9</span> / <span class="cli-grn">education</span>     → Degree & training history
  <span class="cli-grn">10</span>/ <span class="cli-grn">certgallery</span>   → 12 Official verified certificates
  <span class="cli-grn">11</span>/ <span class="cli-grn">achievements</span>  → Major milestones & stats
  <span class="cli-grn">12</span>/ <span class="cli-grn">techlibrary</span>   → Configuration baselines & SOPs
  <span class="cli-grn">13</span>/ <span class="cli-grn">analysis</span>      → Visual skill insights & radar
  <span class="cli-grn">14</span>/ <span class="cli-grn">socialproof</span>   → Enterprise testimonials & endorsements
  <span class="cli-grn">15</span>/ <span class="cli-grn">contact</span>       → Direct reach out channels

  <span class="cli-ylw">Cisco IOS Switch Emulation:</span>
  <span class="cli-grn">sh ip int br</span>      → Show IP interface status & VLAN assignments
  <span class="cli-grn">sh ip route</span>       → Show OSPF enterprise routing table
  <span class="cli-grn">sh vlan</span>           → Show VLAN database & ports
  <span class="cli-grn">sh ver</span>            → Show Cisco Catalyst firmware & uptime
  <span class="cli-grn">enable</span>            → Enter Cisco Privileged EXEC mode (#)

  <span class="cli-ylw">System Utilities & Tools:</span>
  <span class="cli-grn">neofetch</span>          → System hardware & architecture summary
  <span class="cli-grn">ping [target]</span>     → Interactive ping (e.g. ping cisco, ping wazuh, ping 8.8.8.8)
  <span class="cli-grn">cat cv.txt</span>        → Print plain-text resume
  <span class="cli-grn">download cv</span>       → Download official PDF CV
  <span class="cli-grn">top</span>               → Live CPU/RAM process monitor
  <span class="cli-grn">matrix</span>            → Cyber digital rain effect
  <span class="cli-grn">clear</span> / <span class="cli-grn">exit</span>      → Reset terminal or return to visual mode`,

  summary: `<span class="cli-h">// PROFESSIONAL SUMMARY</span>
• 5+ years hands-on infrastructure, networking & security experience in Egypt.
• IT Operations Manager at Viion: leading 5 branches with unified L3 OSPF & IPsec mesh.
• Reduced enterprise security incidents by 90% via GPO baselines & Fortinet/pfSense firewalls.
• Achieved 99.9% uptime for mission-critical medical HIS & PACS radiology systems.
• Automated configuration audits of 200+ network devices with Python (Netmiko) and Ansible.
• Deployed Veeam Backup with immutable repositories across 5 sites (RTO < 2h).`,

  experience: `<span class="cli-h">// VERIFIED WORK EXPERIENCE</span>

<span class="cli-acc">[1] IT Operations Manager (Infrastructure & Security Engineer)</span>
    <span class="cli-ylw">Viion · Full-Time</span> | Feb 2025 – Present
    • Leading operations across 5 branch sites managing a 5-person technical team.
    • Redesigned enterprise network with Layer 3 switches, OSPF, and VLAN segregation.
    • Migrated 6 legacy servers to a Hyper-V High Availability cluster on Server 2019.
    • Enforced GPO baseline (USB block, BitLocker, WSUS), lifting compliance from 40% to 98%.
    • Automated configuration backups and audits for 200+ Cisco devices via Python & Ansible.
    • Deployed Veeam Backup & Replication with immutable repositories (RTO < 2h).

<span class="cli-acc">[2] Network & System Administrator</span>
    <span class="cli-ylw">Main Sharia Association Hospital</span> | Dec 2023 – Feb 2025
    • Deployed Windows Server 2019 & Active Directory from scratch for 100+ medical staff.
    • Isolated hospital HIS, PACS, and lab devices on dedicated VLANs behind FortiGate/Sophos.
    • Rebuilt network backbone with L3 switches and RSTP, eliminating broadcast storms.
    • Built Hyper-V virtualization with off-site replication, achieving 99.9% medical uptime.

<span class="cli-acc">[3] IT Specialist</span>
    <span class="cli-ylw">Xceed</span> | Apr 2023 – Oct 2023
    • Advanced L2/L3 hardware, software, and network support for enterprise accounts.
    • Enforced ITIL SLA escalation workflows and monthly performance reporting.

<span class="cli-acc">[4] Enterprise Projects & Strategic Consulting</span> | 2020 – Present
    • <span class="cli-grn">Bank of Alexandria:</span> Branch infrastructure build-out, Cisco switches, Cat6A cabling.
    • <span class="cli-grn">Telecom Egypt (WE):</span> Enterprise server refresh, RAID 10 arrays & hardware optimization.
    • <span class="cli-grn">Art Topia (Canada):</span> Global remote infrastructure & systems management.
    • <span class="cli-grn">Aesthetic Medical Center:</span> Turnkey network architecture, VLANs, and firewall ACLs.`,

  skills: `<span class="cli-h">// TECHNICAL ARSENAL</span>
<span class="cli-ylw">Networking:</span>    Cisco IOS, OSPFv2/v3, BGP, VLANs, 802.1Q, STP/RSTP, LACP EtherChannel, HSRP, NAT, ACLs
<span class="cli-ylw">Security:</span>      Fortinet FortiGate, pfSense, Suricata IDS, Wazuh SIEM, IPsec Site-to-Site, SSL-VPN, Port Security
<span class="cli-ylw">Systems:</span>       Windows Server (2016-2022), Active Directory, GPO Hardening, DNS/DHCP, WSUS, BitLocker
<span class="cli-ylw">Virtualization:</span>Hyper-V Failover Cluster, VMware ESXi 8.0, Proxmox VE 8, Veeam Backup & Replication, TrueNAS ZFS
<span class="cli-ylw">Automation:</span>    Python (Netmiko, Paramiko), Ansible Playbooks, PowerShell, Bash Scripting, Git/GitHub`,

  homelab: `<span class="cli-h">// VIRTUALIZATION & HOMELAB ENVIRONMENT</span>

<span class="cli-ylw">Bare-Metal Hardware:</span>
• Host CPU   : Intel Core i7 / 8 Cores · 16 Threads @ 4.6GHz
• Memory     : 64 GB DDR4 3200MHz RAM
• Storage    : 2x 1TB NVMe PCIe Gen4 in ZFS Mirror + 4TB TrueNAS SAS Pool
• Hypervisors: Proxmox VE 8.1 & VMware ESXi 8.0 dual-boot cluster

<span class="cli-ylw">Active Lab VMs & Appliances:</span>
• <span class="cli-grn">EVE-NG Pro / GNS3:</span> Emulating 40+ Cisco Catalyst switches & ISR routers (OSPF, BGP, MPLS)
• <span class="cli-grn">Wazuh SIEM Server:</span> Centralized syslog collection, Suricata IDS, endpoint telemetry
• <span class="cli-grn">pfSense & FortiGate VMs:</span> Multi-WAN failover, IPsec tunnel testing, SSL-VPN portals
• <span class="cli-grn">Active Directory Forest:</span> 2x Windows Server 2022 DCs, Tier-0/1/2 admin model testbed
• <span class="cli-grn">Docker & Automation:</span> Python Netmiko runners, Ansible controller, Portainer`,

  projects: `<span class="cli-h">// EXECUTED IT INITIATIVES</span>
🏥 Hospital Network Isolation & HIS/PACS Architecture [FortiGate / OSPF / VLAN Segmentation]
🏢 Viion Multi-Site Infrastructure Modernization [5 Branches / 200+ Nodes / Hyper-V HA Cluster]
🏦 Bank of Alexandria Branch IT Infrastructure Build [Cisco Catalyst 3850 / Cat6A / ATM Subnets]
📡 Telecom Egypt (WE) Server Refresh [Hardware Modernization / RAID 10 / SAS Migration]
🤖 Automated Cisco Configuration Audit Pipeline [Python Netmiko / Ansible / Daily Git Backups]
💾 Enterprise Disaster Recovery & Ransomware Defense [Veeam Immutable Repositories / ZFS / RTO < 2h]`,

  cisco: `<span class="cli-h">// CISCO ENTERPRISE CORE (Catalyst 3850-24T-L3)</span>
Run any of the following Cisco IOS inspection commands:
  • <span class="cli-grn">sh ip int br</span>    → View interface IP status & protocol state
  • <span class="cli-grn">sh ip route</span>     → View enterprise OSPF routing table
  • <span class="cli-grn">sh vlan</span>         → View VLAN database and assigned ports
  • <span class="cli-grn">sh ver</span>          → View Cisco IOS XE firmware & system serial`,

  certifications: `<span class="cli-h">// CERTIFICATIONS</span>
🥇 Cisco Certified Network Associate (CCNA) — ID: CSCO15040282 · Valid Nov 2028
⚙️ CCNP Enterprise: Core Networking (ENCOR)
⚙️ CCNP Security (SCOR)
🖥️ MCSA Windows Server 2016 — 60 Hours (SCAL Academy)
🛡️ Fortinet NSE 1, 2, 3 Network Security Expert`,

  contact: `<span class="cli-h">// CONTACT CHANNELS</span>
📧 Email    : mohamed-sayid@outlook.com
📞 Phone    : +20 150 333 3155
💬 WhatsApp : wa.me/201503333155
💼 LinkedIn : linkedin.com/in/mohamedelsayid
🌐 Portfolio: https://tefamsl.github.io/Portfolio/
<span class="cli-grn">● Open to Senior Infrastructure & Security Roles</span>`,

  ls: `summary/  experience/  skills/  projects/  homelab/  services/  casestudies/  education/  certgallery/  achievements/  techlibrary/  analysis/  socialproof/  contact/  cv.pdf  cv.txt`,

  casestudies: `<span class="cli-h">// CASE STUDIES</span>
🌐 Viion Multi-Site Infrastructure Redesign [Zero unplanned downtime · 5 Branches connected via IPsec]
🏥 Hospital HIS/PACS Security Isolation [90% reduction in unauthorized access · 99.9% medical uptime]
🖥️ Legacy Windows Server P2V Migration [6 legacy servers consolidated to Hyper-V HA · 60% power saving]`,

  education: `<span class="cli-h">// ACADEMIC DEGREE & ADVANCED TRAINING</span>
🎓 <span class="cli-ylw">B.Sc. in Management Information Systems (MIS)</span> [2019–2023]
   Al-Abbasiya Institute for Computer and Commercial Sciences
   Core: Information Systems, Database Administration, Enterprise Networks, Systems Analysis.

🥇 <span class="cli-ylw">Cisco Certified Network Associate (CCNA)</span> [ID: CSCO15040282 · Valid to 2028]
⚙️ <span class="cli-ylw">CCNP Enterprise: Core Networking (ENCOR)</span> [Cisco Networking Academy]
🖥️ <span class="cli-ylw">MCSA 2016 Server Administration (60 Hours)</span> [SCAL Academy · SN: 1010]`,

  achievements: `<span class="cli-h">// KEY ACHIEVEMENTS</span>
🏆 <span class="cli-grn">Multi-Branch Operations:</span> Successfully directing IT operations across 5 branch sites with a 5-engineer team.
🏆 <span class="cli-grn">Zero Data Loss & Ransomware Defense:</span> Zero data loss incidents across 5 years with Veeam immutable repositories.
🏆 <span class="cli-grn">Network Optimization:</span> 75% throughput increase across enterprise core switches via L3 OSPF & LACP trunking.
🏆 <span class="cli-grn">Zero-Downtime Rollouts:</span> Fully migrated live Active Directory and medical PACS clusters without disrupting care.`,

  services: `<span class="cli-h">// IT SERVICES & CONSULTING</span>
🛠️ Multi-Site Enterprise Network Design & Implementation (Cisco L3 / OSPF / BGP)
🛡️ Perimeter Security, Next-Gen Firewalls & VPNs (Fortinet FortiGate / pfSense)
☁️ Hyper-V & VMware Infrastructure Virtualization & Legacy P2V Migrations
💾 Veeam Disaster Recovery Architecture & Ransomware-Proof Immutable Backups
🤖 Network Automation Pipelines with Python (Netmiko) and Ansible Playbooks`,

  certgallery: `<span class="cli-h">// 12 OFFICIAL VERIFIED CERTIFICATES</span>
📜 01. Cisco Certified Network Associate (CCNA) · ID: CSCO15040282
📜 02. CCNAv7: Introduction to Networks (ITN)
📜 03. CCNAv7: Switching, Routing & Wireless Essentials (SRWE)
📜 04. CCNAv7: Enterprise Networking, Security & Automation (ENSA)
📜 05. CCNP Enterprise: Core Networking (ENCOR)
📜 06. CCNP Security: Core Security (SCOR)
📜 07. MCSA 2016 Server Course (60 Hours)
📜 08. Linux Administration (RH124 & RH134)
📜 09. Ansible Automation (RH294)
📜 10. Bash Shell Scripting & Linux Hardening
📜 11. Python Programming & Applied AI
📜 12. Complete DevOps Diploma`,

  techlibrary: `<span class="cli-h">// TECH LIBRARY BASE</span>
📚 Cisco IOS Configuration Templates (OSPF, VLANs, LACP, Port-Security, ACLs)
📚 Windows Server GPO Security Baselines (USB lockdown, BitLocker, WSUS)
📚 Active Directory Hardening & Tiered Administration Model Guide
📚 FortiGate/pfSense Firewall Rule Hierarchy & IPsec Site-to-Site Troubleshooting
📚 Veeam Backup 3-2-1 Strategy with Linux Hardened ZFS Repositories
📚 VMware ESXi & Hyper-V Resource Sizing & Storage Optimization`,

  analysis: `<span class="cli-h">// TECHNICAL METRICS & RADAR INSIGHTS</span>
• Cisco Enterprise Core Routing : 92% Proficiency
• Windows Server & Active Directory : 90% Proficiency
• Next-Gen Firewalls (Fortinet / pfSense) : 88% Proficiency
• Virtualization (VMware ESXi / Hyper-V) : 85% Proficiency
• Healthcare Medical IT (HIS / PACS) : 84% Proficiency
• Linux System Administration (Ubuntu / RHEL) : 78% Proficiency
• Network Automation (Python / Netmiko / Ansible) : 70% Proficiency`,

  socialproof: `<span class="cli-h">// SOCIAL PROOF & STAKEHOLDER ENDORSEMENTS</span>
✓ CCNA Verification : CSCO15040282 (Cisco Official Credential)
✓ Enterprise Trust  : Bank of Alexandria, Telecom Egypt (WE), Viion, Main Sharia Hospital, Art Topia (Canada)
✓ Performance Record: 99.9% medical uptime · 90% incident reduction · 0 data loss incidents`
};

function cliPrint(html, cls = "cli-resp") {
  const el = document.createElement("div");
  el.className = "cli-line " + cls;
  el.innerHTML = html;
  document.getElementById("cli-output").appendChild(el);
  document.getElementById("cli-output").scrollTop = 99999;
}

function updateCliPrompt() {
  const pPath = document.querySelector(".cli-prompt-path");
  const pSym = document.querySelector(".cli-prompt span[style]");
  if (!pPath) return;
  if (ciscoMode === "config") {
    pPath.textContent = "MSL-CORE-L3";
    if (pSym) pSym.innerHTML = `(<span style="color:var(--ylw)">config</span>)#`;
  } else if (ciscoMode === "privileged") {
    pPath.textContent = "MSL-CORE-L3";
    if (pSym) pSym.innerHTML = `<span style="color:var(--grn)">#</span>`;
  } else {
    pPath.textContent = "msl@portfolio";
    if (pSym) pSym.innerHTML = `<span style="color:var(--acc)">~</span>$`;
  }
}

function bootCLI() {
  ciscoMode = "user";
  updateCliPrompt();
  cliPrint(`<span class="cli-logo-anim" style="color:#5ba4e3;">
████████╗███████╗███████╗ █████╗ 
╚══██╔══╝██╔════╝██╔════╝██╔══██╗
   ██║   █████╗  █████╗  ███████║
   ██║   ██╔══╝  ██╔══╝  ██╔══██║
   ██║   ███████╗██║     ██║  ██║
   ╚═╝   ╚══════╝╚═╝     ╚═╝  ╚═╝</span>`);
  cliPrint(`<span class="cli-h">Mohamed Sayid Lotfy — Infrastructure & Security Engineer</span>`);
  cliPrint(`<span class="cli-dim">Cisco Certified Network Associate (CCNA) · IT Operations Lead</span>`);
  cliPrint(`<span class="cli-dim">───────────────────────────────────────────────────────────────────────</span>`);
  cliPrint(`<span class="cli-ylw">Type a number (1-15), a command name, or a Cisco IOS show command:</span>`);
  cliPrint(``);

  const menuItems = [
    ["1", "whoismsl", "Identity & Executive Bio"],
    ["2", "summary", "Professional Metrics & Scope"],
    ["3", "experience", "Verified Multi-Site Work History"],
    ["4", "skills", "Technical Arsenal & Protocols"],
    ["5", "projects", "Enterprise Initiatives & Deployments"],
    ["6", "homelab", "Virtualization Cluster & Lab Specs"],
    ["7", "services", "Engineering & Consulting Solutions"],
    ["8", "casestudies", "Real-World Architecture Case Studies"],
    ["9", "education", "MIS Degree & Certifications"],
    ["10", "certgallery", "12 Official Verified Certificates"],
    ["11", "achievements", "Key Wins & Zero-Downtime Stats"],
    ["12", "techlibrary", "Configuration Baselines & SOPs"],
    ["13", "analysis", "Visual Skill Matrix & Radar"],
    ["14", "socialproof", "Client Trust & Stakeholder Proof"],
    ["15", "contact", "Direct Channels & WhatsApp"],
  ];
  menuItems.forEach(([num, cmd, label]) => {
    cliPrint(`  <span class="cli-grn">[${num.padStart(2, "0")}]</span> <span class="cli-acc">${cmd.padEnd(14, " ")}</span> <span class="cli-dim">→</span> <span class="cli-txt">${label}</span>`);
  });

  cliPrint(``);
  cliPrint(`<span class="cli-ylw">Cisco Switch Commands:</span> <span class="cli-grn">sh ip int br</span>  ·  <span class="cli-grn">sh ip route</span>  ·  <span class="cli-grn">sh vlan</span>  ·  <span class="cli-grn">sh ver</span>  ·  <span class="cli-grn">enable</span>`);
  cliPrint(`<span class="cli-ylw">System & Tools       :</span> <span class="cli-grn">neofetch</span>  ·  <span class="cli-grn">ping [target]</span>  ·  <span class="cli-grn">cat cv.txt</span>  ·  <span class="cli-grn">download cv</span>  ·  <span class="cli-grn">top</span>  ·  <span class="cli-grn">matrix</span>`);
  cliPrint(`<span class="cli-dim">───────────────────────────────────────────────────────────────────────</span>`);
  cliPrint(`<span class="cli-dim">Tab=autocomplete · ↑↓=history · ESC=normal mode · clear · exit</span>`);
  cliPrint(``);
}

const NUM_MAP = {
  "1": "whoismsl", "2": "summary", "3": "experience", "4": "skills", "5": "projects",
  "6": "homelab", "7": "services", "8": "casestudies", "9": "education", "10": "certgallery",
  "11": "achievements", "12": "techlibrary", "13": "analysis", "14": "socialproof", "15": "contact"
};

function runCLI(cmd) {
  cmd = cmd.trim();
  if (!cmd) return;
  cliHistory.unshift(cmd);
  cliHistIdx = -1;
  const lower = cmd.toLowerCase();

  const promptPrefix = (ciscoMode === "config") ? "MSL-CORE-L3(config)#" : (ciscoMode === "privileged" ? "MSL-CORE-L3#" : "$");
  cliPrint(`<span class="cli-cmd">${promptPrefix} ${cmd}</span>`);

  // Handle Cisco mode transitions
  if (lower === "enable" || lower === "en") {
    ciscoMode = "privileged";
    updateCliPrompt();
    cliPrint(`<span class="cli-grn">Privileged EXEC mode enabled. Type 'conf t' to enter configuration or 'disable' to exit.</span>`);
    return;
  }
  if (lower === "disable") {
    ciscoMode = "user";
    updateCliPrompt();
    return;
  }
  if (lower === "conf t" || lower === "configure terminal" || lower === "config t") {
    ciscoMode = "config";
    updateCliPrompt();
    cliPrint(`Enter configuration commands, one per line. End with CNTL/Z or 'exit'.`);
    return;
  }
  if (lower === "exit" || lower === "end") {
    if (ciscoMode === "config") {
      ciscoMode = "privileged";
      updateCliPrompt();
      return;
    }
    if (ciscoMode === "privileged") {
      ciscoMode = "user";
      updateCliPrompt();
      return;
    }
    setMode("normal");
    return;
  }

  if (lower === "clear" || lower === "cls") {
    document.getElementById("cli-output").innerHTML = "";
    bootCLI();
    return;
  }
  if (lower === "date") {
    cliPrint(new Date().toString());
    return;
  }
  if (lower === "menu") {
    document.getElementById("cli-output").innerHTML = "";
    bootCLI();
    return;
  }

  // --- CISCO IOS SHOW COMMANDS ---
  if (lower === "sh ip int br" || lower === "show ip int br" || lower === "show ip interface brief" || lower === "sh ip int") {
    cliPrint(`<span class="cli-h">Interface              IP-Address      OK? Method Status                Protocol</span>
GigabitEthernet0/0     192.168.10.1    YES NVRAM  <span class="cli-grn">up                    up</span>      
GigabitEthernet0/1     10.0.1.1        YES NVRAM  <span class="cli-grn">up                    up</span>      (Viion-WAN-OSPF)
GigabitEthernet0/2     10.50.0.1       YES NVRAM  <span class="cli-grn">up                    up</span>      (DMZ-Firewall-Trunk)
GigabitEthernet0/3     unassigned      YES unset  <span class="cli-grn">up                    up</span>      (Hospital-Trunk)
Vlan10 (MGMT)          10.10.10.254    YES manual <span class="cli-grn">up                    up</span>      
Vlan20 (MEDICAL-PACS)  10.20.20.254    YES manual <span class="cli-grn">up                    up</span>      
Vlan30 (CORP-USERS)    10.30.30.254    YES manual <span class="cli-grn">up                    up</span>      
Vlan40 (SERVERS-HA)    10.40.40.254    YES manual <span class="cli-grn">up                    up</span>      
Loopback0 (ROUTER-ID)  1.1.1.1         YES manual <span class="cli-grn">up                    up</span>`);
    return;
  }

  if (lower === "sh ip route" || lower === "show ip route" || lower === "sh ip ro") {
    cliPrint(`<span class="cli-dim">Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area</span>

<span class="cli-ylw">Gateway of last resort is 192.168.10.254 to network 0.0.0.0</span>

S*    0.0.0.0/0 [1/0] via 192.168.10.254, GigabitEthernet0/0
C     1.1.1.1/32 is directly connected, Loopback0
C     10.0.1.0/24 is directly connected, GigabitEthernet0/1
<span class="cli-grn">O     10.2.0.0/16 [110/12] via 10.0.1.2, 04:22:15, GigabitEthernet0/1 (Branch-Alexandria)
O     10.3.0.0/16 [110/12] via 10.0.1.3, 04:22:15, GigabitEthernet0/1 (Branch-NasrCity)
O     10.4.0.0/16 [110/12] via 10.0.1.4, 04:22:15, GigabitEthernet0/1 (Branch-Giza)
O     10.5.0.0/16 [110/12] via 10.0.1.5, 04:22:15, GigabitEthernet0/1 (Branch-Maadi)</span>
C     10.10.10.0/24 is directly connected, Vlan10
C     10.20.20.0/24 is directly connected, Vlan20 (HIS/PACS-Medical)
C     10.30.30.0/24 is directly connected, Vlan30 (Corporate-Staff)
C     10.40.40.0/24 is directly connected, Vlan40 (Hyper-V-Cluster)`);
    return;
  }

  if (lower === "sh vlan" || lower === "show vlan" || lower === "sh vlan br" || lower === "show vlan brief") {
    cliPrint(`<span class="cli-h">VLAN Name                             Status    Ports</span>
---- -------------------------------- --------- -------------------------------
1    default                          active    Gi0/4 - Gi0/8
10   MANAGEMENT_NET                   <span class="cli-grn">active</span>    Gi0/9, Gi0/10
20   MEDICAL_HIS_PACS                 <span class="cli-grn">active</span>    Gi0/11 - Gi0/16
30   CORPORATE_OPERATIONS             <span class="cli-grn">active</span>    Gi0/17 - Gi0/22
40   HYPERV_STORAGE_ZFS               <span class="cli-grn">active</span>    Gi0/23, Gi0/24
50   DMZ_EXTERNAL_SERVERS             <span class="cli-grn">active</span>    Gi0/1 - Gi0/2
99   GUEST_ISOLATED_WIFI              <span class="cli-grn">active</span>    Gi0/3`);
    return;
  }

  if (lower === "sh ver" || lower === "show version" || lower === "sh version") {
    cliPrint(`Cisco IOS XE Software, Version 16.12.04 (Amsterdam)
Cisco IOS Software [Amsterdam], Catalyst L3 Switch Software (CAT3K_CAA-UNIVERSALK9-M)
ROM: Bootstrap program is CAT3850

MSL-CORE-L3 uptime is 18 weeks, 4 days, 12 hours, 32 minutes
System returned to ROM by reload at 03:15:00 UTC
System image file is "flash:cat3k_caa-universalk9.16.12.04.SPA.bin"
cisco WS-C3850-24T (MIPS) processor with 4194304K bytes of physical memory.
Model Number                    : WS-C3850-24T-L
System Serial Number            : FOC2234X0AB
Base Ethernet MAC Address       : 00:2A:6A:B8:12:00
Configuration register is 0x102`);
    return;
  }

  // --- INTERACTIVE PING ---
  if (lower.startsWith("ping")) {
    const parts = lower.split(/\s+/);
    const target = parts[1] || "cisco";
    const IP_MAP = {
      cisco: "10.0.1.1 (Cisco Core Switch)",
      core: "10.0.1.1 (Cisco Core Switch)",
      wazuh: "10.10.20.50 (Wazuh SIEM)",
      siem: "10.10.20.50 (Wazuh SIEM)",
      hospital: "10.20.20.10 (Hospital HIS/PACS)",
      pacs: "10.20.20.10 (Hospital HIS/PACS)",
      bank: "172.16.1.1 (Bank of Alexandria Core)",
      we: "196.205.1.1 (Telecom Egypt)",
      telecom: "196.205.1.1 (Telecom Egypt)",
      google: "8.8.8.8 (Google Public DNS)",
      "8.8.8.8": "8.8.8.8 (Google Public DNS)",
      gateway: "192.168.10.254 (Gateway)",
      server: "10.40.40.10 (Hyper-V Primary Node)"
    };
    const ipStr = IP_MAP[target] || target;
    cliPrint(`PING ${target} [${ipStr}]: 56 data bytes`);
    let count = 0;
    const pInt = setInterval(() => {
      const ms = (Math.random() * 4 + 1.2).toFixed(2);
      cliPrint(`64 bytes from ${ipStr.split(" ")[0]}: icmp_seq=${count} ttl=64 time=${ms} ms`);
      count++;
      if (count >= 4) {
        clearInterval(pInt);
        cliPrint(`--- ${target} ping statistics ---`);
        cliPrint(`4 packets transmitted, 4 packets received, <span class="cli-grn">0.0% packet loss</span>, time 3004ms`);
        cliPrint(`rtt min/avg/max/mdev = 1.20/2.45/4.12/0.82 ms`);
      }
    }, 400);
    return;
  }

  // --- CAT & DOWNLOAD UTILITIES ---
  if (lower === "cat cv.txt" || lower === "cat resume" || lower === "cat cv") {
    cliPrint(`<span class="cli-h">=== MOHAMED SAYID LOTFY — CURRICULUM VITAE ===</span>
ROLE      : Infrastructure & Security Engineer · IT Operations Lead
PHONE     : +20 150 333 3155
EMAIL     : mohamed-sayid@outlook.com
LINKEDIN  : linkedin.com/in/mohamedelsayid
CERTIFIED : Cisco CCNA (CSCO15040282) · CCNP ENCOR · MCSA 2016
SUMMARY   : 5+ years managing enterprise IT, hospitals & financial networks.
            Leading 5 branch sites at Viion with a 5-engineer team.
            99.9% uptime record, zero data loss, RTO < 2h with Veeam.
Type '<span class="cli-grn">download cv</span>' to open the official verified PDF version.`);
    return;
  }

  if (lower === "cat bio.txt" || lower === "cat bio") {
    cliPrint(D.whoismsl);
    return;
  }

  if (lower === "download cv" || lower === "cv") {
    cliPrint(`<span class="cli-grn">Downloading official CV PDF: Mohamed Sayid Lotfy CV.pdf...</span>`);
    window.open("Mohamed%20Sayid%20Lotfy%20CV.pdf", "_blank");
    return;
  }

  if (lower === "download certs" || lower === "certs") {
    cliPrint(`<span class="cli-grn">Opening 12 Official Certificates Booklet (PDF)...</span>`);
    window.open("Certificates.pdf", "_blank");
    return;
  }

  if (lower === "vcard" || lower === "contact.vcf") {
    cliPrint(`<span class="cli-grn">Generating and downloading vCard for your phone contacts...</span>`);
    downloadVCard();
    return;
  }

  if (lower === "sudo") {
    cliPrint(`<span class="cli-err">Permission denied: user "guest" is not in sudoers file. This incident will be reported to MSL Security Operations Center.</span>`);
    return;
  }

  if (lower === "matrix") {
    cliPrint(`<span class="cli-grn">Initializing Digital Rain Protocol...</span>`);
    const cv = document.getElementById("mx");
    const oldO = cv.style.opacity;
    const oldZ = cv.style.zIndex;
    cv.style.zIndex = "1000";
    cv.style.opacity = "1";
    showHacked = true;
    setTimeout(() => {
      cv.style.opacity = oldO;
      cv.style.zIndex = oldZ;
      showHacked = false;
      cliPrint(`<span class="cli-grn">Digital Rain sequence complete. Logs sanitized.</span>`);
    }, 7000);
    return;
  }

  if (lower === "top") {
    cliPrint(`<span class="cli-h">// LIVE SYSTEM MONITOR (MSL_KERNEL)</span>`);
    cliPrint(`Tasks: 16 total, 2 running, 14 sleeping`);
    cliPrint(`%Cpu(s): ${(Math.random() * 8 + 3).toFixed(1)}% us, 1.2% sy, 0.0% ni, 95.8% id`);
    cliPrint(`MiB Mem : 65536 total, 41200 free, 14100 used, 10236 buff/cache`);
    cliPrint(``);
    cliPrint(`<span class="cli-dim">PID   USER    PR  NI    VIRT    RES    SHR S  %CPU  %MEM    COMMAND</span>`);
    cliPrint(`1021  msl     20   0   18.4g   2.4g  12400 S   3.2   3.8    cisco_ospf_daemon`);
    cliPrint(`1045  msl     20   0   12.1g   1.8g  10200 S   2.1   2.8    wazuh_agent_siem`);
    cliPrint(`1082  msl     20   0    8.6g   1.1g   8400 S   1.4   1.7    hyperv_sync_engine`);
    cliPrint(`1099  guest   20   0    4.2g   0.4g   4200 R   0.9   0.6    portfolio_cli_sh`);
    return;
  }

  if (lower === "neofetch" || lower === "specs" || lower === "sysinfo") {
    cliPrint(`
<span class="cli-acc">         /\\         </span> <span class="cli-grn">mohamed@lotfy-core</span>
<span class="cli-acc">        /  \\        </span> <span class="cli-dim">------------------</span>
<span class="cli-acc">       / /\\ \\       </span> <span class="cli-ylw">OS:</span> MSL_OS v2.0 Enterprise Linux (amd64)
<span class="cli-acc">      / ____ \\      </span> <span class="cli-ylw">Role:</span> Infrastructure & Security Engineer
<span class="cli-acc">     /_/    \\_\\     </span> <span class="cli-ylw">Leadership:</span> IT Operations Manager (Viion · 5 Sites)
<span class="cli-dim">    [CISCO CCNA]    </span> <span class="cli-ylw">Uptime:</span> 5+ Years Verified Industry Experience
                     <span class="cli-ylw">Certs:</span> CCNA (CSCO15040282) · CCNP Core · MCSA
                     <span class="cli-ylw">Nodes:</span> 200+ Cisco Switches & Routers (OSPF/L3)
                     <span class="cli-ylw">Security:</span> FortiGate · pfSense · Wazuh SIEM · 0 Breaches
                     <span class="cli-ylw">Hardware:</span> 64GB DDR4 · NVMe ZFS Mirror · Hyper-V HA
                     <span class="cli-ylw">Shell:</span> zsh 5.9 / Cisco IOS XE (x86_64)`);
    return;
  }

  const mapped = NUM_MAP[lower] || lower;
  if (D[mapped]) {
    cliPrint(D[mapped]);
    cliPrint(``);
  } else {
    const matches = CMDS.filter(c => c.startsWith(lower));
    if (matches.length) {
      cliPrint(`<span class="cli-dim">Did you mean: ${matches.join(", ")}?</span>`);
    } else {
      cliPrint(`<span class="cli-err">command not found: "${cmd}" · type 'help', 'sh ip int br', or press 1-15</span>`);
    }
  }
}

const inp = document.getElementById("cli-in");
inp.addEventListener("keydown", e => {
  if (e.key === "Enter") { const v = inp.value; inp.value = ""; runCLI(v); }
  else if (e.key === "Tab") {
    e.preventDefault();
    const v = inp.value.trim().toLowerCase();
    const matches = CMDS.filter(c => c.startsWith(v));
    if (matches.length === 1) inp.value = matches[0];
    else if (matches.length > 1) cliPrint('<span class="cli-dim">→ ' + matches.join('  ') + '</span>');
  }
  else if (e.key === "ArrowUp") { e.preventDefault(); if (cliHistIdx < cliHistory.length - 1) { cliHistIdx++; inp.value = cliHistory[cliHistIdx] || "" } }
  else if (e.key === "ArrowDown") { e.preventDefault(); if (cliHistIdx > 0) { cliHistIdx--; inp.value = cliHistory[cliHistIdx] || "" } else { cliHistIdx = -1; inp.value = "" } }
});
document.getElementById("cli").addEventListener("click", () => inp.focus());

let currentCertIdx = -1;
let certCardsList = [];

function openCert(card) {
  certCardsList = Array.from(document.querySelectorAll('.cert-card'));
  currentCertIdx = certCardsList.indexOf(card);
  updateCertLightbox();
  const lb = document.getElementById('cert-lightbox');
  document.body.appendChild(lb);
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (active) document.getElementById('pg-' + active).style.overflow = 'hidden';
}
function updateCertLightbox() {
  if (currentCertIdx < 0 || currentCertIdx >= certCardsList.length) return;
  const card = certCardsList[currentCertIdx];
  const img = card.querySelector('img');
  const name = card.querySelector('.cert-name').textContent;
  const lbImg = document.getElementById('cert-lb-img');
  const lbName = document.getElementById('cert-lb-name');
  lbImg.src = img.src;
  lbImg.alt = name;
  lbName.textContent = name;
}
function prevCert(e) {
  if (e) e.stopPropagation();
  if (certCardsList.length === 0) return;
  currentCertIdx = (currentCertIdx > 0) ? currentCertIdx - 1 : certCardsList.length - 1;
  updateCertLightbox();
}
function nextCert(e) {
  if (e) e.stopPropagation();
  if (certCardsList.length === 0) return;
  currentCertIdx = (currentCertIdx < certCardsList.length - 1) ? currentCertIdx + 1 : 0;
  updateCertLightbox();
}
function closeCert(e) {
  if (e) e.stopPropagation();
  document.getElementById('cert-lightbox').classList.remove('open');
  document.body.style.overflow = '';
  if (active) document.getElementById('pg-' + active).style.overflow = '';
}
// Escape listener moved up to global keydown event





function printCV() {
  const w = window.open("Mohamed%20Sayid%20Lotfy%20CV.pdf", "_blank");
  if (w) w.addEventListener("load", () => w.print());
}

function showToast(msg) {
  let el = document.getElementById("msl-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "msl-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

(function () {
  var p1 = "mohamed" + "-" + "sayid";
  var p2 = "out" + "look" + ".com";
  var em = p1 + "@" + p2;
  window._mslEmail = em;
  document.querySelectorAll('[data-mail="1"]').forEach(function (a) {
    a.href = "mail" + "to:" + em;
    a.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(em).then(function () {
          const isAr = (typeof currentLang !== "undefined" && currentLang === "ar");
          showToast(isAr ? "✓ تم نسخ البريد الإلكتروني: " + em : "✓ Email copied: " + em);
        }).catch(function () {});
      }
    });
  });
  document.querySelectorAll('.em-txt').forEach(function (s) { s.textContent = em; });
})();

// Homelab real-time stats simulation
const serverBootTime = Date.now() - (24 * 86400000 + 14 * 3600000 + 3 * 60000 + 15 * 1000); // 24 days, 14 hours, 3 mins ago
let currentLoad = 24;

setInterval(() => {
  if (active === 'homelab') {
    // 1. Uptime
    const upE = document.getElementById('hl-uptime');
    if (upE) {
      const diff = Math.floor((Date.now() - serverBootTime) / 1000);
      const d = Math.floor(diff / 86400);
      const h = Math.floor((diff % 86400) / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;
      upE.innerHTML = `${d}d ${h}h ${m}m ${s}s <span class="dash-blink">_</span>`;
    }

    // 2. Ping Latency & Chart
    if (Math.random() > 0.4) {
      const latE = document.getElementById('hl-latency');
      const ch = document.getElementById('hl-ping-chart');
      if (latE && ch) {
        const lat = Math.floor(Math.random() * 8) + 12; // 12..19ms
        latE.innerHTML = lat + 'ms <span class="dash-blink">_</span>';
        const bars = ch.querySelectorAll('.dash-ping-bar');
        for (let i = 0; i < bars.length - 1; i++) bars[i].style.height = bars[i + 1].style.height || '10px';
        const h = Math.max(4, Math.min(20, (lat / 20) * 16));
        bars[bars.length - 1].style.height = h + 'px';
      }
    }

    // 3. Avg Load & Bar
    if (Math.random() > 0.5) {
      const ldE = document.getElementById('hl-load');
      const ldF = document.getElementById('hl-load-fill');
      if (ldE && ldF) {
        let change = Math.floor(Math.random() * 11) - 4; // -4 to +6
        currentLoad = Math.max(12, Math.min(88, currentLoad + change));
        ldE.innerHTML = currentLoad + '% <span class="dash-blink">_</span>';
        ldF.style.width = currentLoad + '%';
        if (currentLoad > 75) { ldF.style.background = 'var(--red)'; ldF.style.boxShadow = '0 0 8px var(--red)'; }
        else if (currentLoad > 55) { ldF.style.background = 'var(--ylw)'; ldF.style.boxShadow = '0 0 8px var(--ylw)'; }
        else { ldF.style.background = 'var(--grn)'; ldF.style.boxShadow = '0 0 8px var(--grn)'; }
      }
    }

    // 4. Active VMs & Grid
    if (Math.random() > 0.7) {
      const vmE = document.getElementById('hl-vms');
      const vmG = document.getElementById('hl-vms-grid');
      if (vmE && vmG) {
        let count = 11 + Math.floor(Math.random() * 5); // 11 to 15
        vmE.innerHTML = count + '/16 <span class="dash-blink">_</span>';

        let arr = Array(16).fill(false);
        let indices = Array.from({ length: 16 }, (_, i) => i);
        indices.sort(() => Math.random() - 0.5);
        for (let i = 0; i < count; i++) arr[indices[i]] = true;

        let boxes = '';
        for (let i = 0; i < 16; i++) {
          boxes += `<div class="dash-vm-box ${arr[i] ? 'on' : ''}"></div>`;
        }
        vmG.innerHTML = boxes;
      }
    }
  }
}, 1000);

// Interactive Skills Chart for Analysis Section
let skillsChart = null;

function initSkillsChart() {
  const chartView = document.getElementById('domain-chart-view');
  const ctx = document.getElementById('skillsChart');
  if (!ctx || !chartView) return;

  // Don't init if chartView is explicitly hidden in classic bars mode
  if (chartView.style.display === 'none') return;

  // If analysis page is not visible yet, return (it will be called when user visits #analysis)
  const analysisPage = document.getElementById('pg-analysis');
  if (analysisPage && window.getComputedStyle(analysisPage).display === 'none') return;

  if (typeof Chart === 'undefined') {
    setTimeout(initSkillsChart, 100);
    return;
  }

  if (skillsChart) {
    try { skillsChart.destroy(); } catch(e){}
    skillsChart = null;
  }

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';

  // Analysis section hot coral-orange theme (#ff6a00) to match page title
  const orangeAccent = '#ff6a00';
  const textColor = isLight ? '#1e3a52' : '#c0d8e8';
  const gridColor = isLight ? 'rgba(255, 106, 0, 0.16)' : 'rgba(255, 106, 0, 0.20)';
  const angleLineColor = isLight ? 'rgba(255, 106, 0, 0.24)' : 'rgba(255, 106, 0, 0.28)';
  const primaryColor = isLight ? 'rgba(255, 106, 0, 0.22)' : 'rgba(255, 106, 0, 0.30)';
  const primaryBorder = orangeAccent;

  skillsChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: [['Network', 'Admin'], ['System', 'Admin'], ['Firewall &', 'Security'], 'Medical IT', 'Virtualization', ['Cloud', 'Services']],
      datasets: [{
        label: 'Domain Expertise (%)',
        data: [92, 88, 85, 80, 82, 75],
        backgroundColor: primaryColor,
        borderColor: primaryBorder,
        pointBackgroundColor: primaryBorder,
        pointBorderColor: '#ffffff',
        pointHoverBackgroundColor: '#ffffff',
        pointHoverBorderColor: primaryBorder,
        pointRadius: 4.5,
        pointHoverRadius: 7,
        borderWidth: 2.5,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: { top: 10, bottom: 10, left: 15, right: 15 }
      },
      scales: {
        r: {
          min: 0,
          max: 100,
          angleLines: { color: angleLineColor },
          grid: { color: gridColor },
          pointLabels: {
            color: textColor,
            font: { family: 'IBM Plex Mono', size: 12, weight: '600' }
          },
          ticks: {
            display: false,
            stepSize: 20
          }
        }
      },
      animation: {
        duration: 500,
        easing: 'easeOutQuart'
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(8,15,24,0.96)',
          titleColor: isLight ? '#0a1a28' : '#d8e8f0',
          bodyColor: isLight ? '#1e3a52' : '#c0d8e8',
          borderColor: orangeAccent,
          borderWidth: 1.5,
          titleFont: { family: 'IBM Plex Mono', weight: '600', size: 12 },
          bodyFont: { family: 'IBM Plex Mono', size: 12 },
          displayColors: false,
          callbacks: {
            label: function (ctx) {
              return ' Expertise: ' + ctx.raw + '%';
            }
          }
        }
      }
    }
  });
}

// Re-init chart when theme changes
const originalToggleTheme = window.toggleTheme;
window.toggleTheme = function () {
  if (typeof originalToggleTheme === 'function') originalToggleTheme();
  setTimeout(() => {
    if (active === 'analysis') initSkillsChart();
  }, 100);
};

// Re-size chart on window resize
window.addEventListener('resize', () => {
  if (skillsChart && active === 'analysis') {
    skillsChart.resize();
  }
});

// Robust View toggle logic for Domain Expertise (Radar vs Classic Bars)
window.toggleDomainView = function (e) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }
  const barsView = document.getElementById('domain-bars-view');
  const chartView = document.getElementById('domain-chart-view');
  const btn = document.getElementById('chart-toggle-btn');
  if (!barsView || !chartView) return;

  const isHidden = barsView.style.display === 'none' || window.getComputedStyle(barsView).display === 'none';
  const isAr = (typeof currentLang !== 'undefined' && currentLang === 'ar') || document.documentElement.getAttribute('dir') === 'rtl';

  if (isHidden) {
    barsView.style.display = 'block';
    chartView.style.display = 'none';
    if (btn) btn.textContent = isAr ? 'عرض راداري' : 'RADAR VIEW';
    // Trigger animated bar fill
    document.querySelectorAll('#domain-bars-view .domain-fill').forEach(el => {
      let p = el.getAttribute('data-pct') || '85';
      el.style.width = '0%';
      setTimeout(() => { el.style.width = p + '%'; }, 60);
    });
  } else {
    barsView.style.display = 'none';
    chartView.style.display = 'block';
    if (btn) btn.textContent = isAr ? 'عرض تقليدي' : 'CLASSIC VIEW';
    setTimeout(() => {
      initSkillsChart();
      if (skillsChart) skillsChart.resize();
    }, 60);
  }
};

const chartToggleBtn = document.getElementById('chart-toggle-btn');
if (chartToggleBtn) {
  chartToggleBtn.onclick = window.toggleDomainView;
}


// Tech Library Filter Logic
document.addEventListener('DOMContentLoaded', function () {
  const filterBtns = document.querySelectorAll('.tl-filter-btn');
  const articles = document.querySelectorAll('#pg-techlibrary .proj-c:not(.sp-tcard-typing)');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        if (this.classList.contains('active')) return;

        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filterValue = this.getAttribute('data-filter');

        // Find currently visible articles to fade them out smoothly
        const visibleArticles = Array.from(articles).filter(a => a.style.display !== 'none');

        gsap.to(visibleArticles, {
          duration: 0.2,
          opacity: 0,
          scale: 0.98,
          y: 10,
          stagger: 0.015,
          ease: "power1.inOut",
          onComplete: () => {
            // After fade out, change display properties
            let toShow = [];
            articles.forEach(article => {
              let match = false;
              if (filterValue === 'all') {
                match = true;
              } else {
                const tags = article.querySelectorAll('.pt');
                tags.forEach(tag => {
                  if (tag.textContent.toLowerCase().includes(filterValue.toLowerCase())) {
                    match = true;
                  }
                });
              }

              if (match) {
                article.style.display = ''; // Restore original CSS display (likely block or grid-item)
                toShow.push(article);
              } else {
                article.style.display = 'none';
              }
            });

            // Fade in the matched items
            if (toShow.length > 0) {
              gsap.fromTo(toShow,
                { opacity: 0, scale: 0.98, y: 10 },
                { duration: 0.3, opacity: 1, scale: 1, y: 0, stagger: 0.03, ease: "power2.out" }
              );
            }

            // Re-trigger scroll trigger refreshes if necessary so lower sections don't break layout
            ScrollTrigger.refresh();
          }
        });
      });
    });
  }
});

// --- CONTACT FORM HANDLER (EmailJS) ---
// Note to USER: You need to sign up at emailjs.com, get your Public Key, Service ID, and Template ID.
const EMAILJS_PUBLIC_KEY = "KO07dlkcRLxeOHNU1";
const EMAILJS_SERVICE_ID = "service_0vwn4kr";
const EMAILJS_TEMPLATE_ID = "template_353aai5";

const EMAILJS_AUTOREPLY_TEMPLATE_ID = "template_qe4l2ug"; // ID الخاص بقالب الرد التلقائي تم التحديث ✓

(function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const submitBtn = document.getElementById('f-submit');
  const btnText = document.getElementById('f-btn-text');

  if (!form) return;

  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    submitBtn.style.pointerEvents = 'none';
    submitBtn.style.opacity = '0.7';
    btnText.textContent = "SENDING...";

    if (typeof emailjs === 'undefined' || EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
      setTimeout(() => {
        showStatus("Demo Mode: Message sent! (Configure EmailJS for real email)", true);
        resetBtn();
        form.reset();
      }, 1000);
      return;
    }

    // 1. ارسال الإيميل الأساسي لك
    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, this)
      .then(() => {
        // 2. ارسال إيميل شكر تلقائي للعميل (إذا تم توفير ID القالب)
        if (EMAILJS_AUTOREPLY_TEMPLATE_ID !== "YOUR_AUTO_REPLY_TEMPLATE_ID") {
          const formData = new FormData(form);
          emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, {
            from_name: formData.get('from_name'),
            reply_to: formData.get('reply_to'),
            message: "Thank you for contacting me. I have received your message and will get back to you as soon as possible."
          });
        }
        
        showStatus("Message sent successfully! ✓", true);
        form.reset();
        resetBtn();
      }, (error) => {
        console.error('EmailJS Error:', error);
        showStatus("Failed to send message. Please try again.", false);
        resetBtn();
      });
  });

  function showStatus(msg, isSuccess) {
    status.textContent = msg;
    status.className = "form-status active " + (isSuccess ? "success-msg" : "error-msg");
    gsap.fromTo(status, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
    setTimeout(() => {
      gsap.to(status, {
        opacity: 0, duration: 0.5, onComplete: () => {
          status.className = "form-status";
        }
      });
    }, 5000);
  }

  function resetBtn() {
    submitBtn.style.pointerEvents = 'auto';
    submitBtn.style.opacity = '1';
    btnText.textContent = "SEND MESSAGE";
  }
})();




/* ══ AI ASSISTANT CONVERSATIONAL ENGINE ══ */
// Sound feedback synthesizer using Web Audio API
function playCyberBeep(freq = 880, dur = 0.04) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.025, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (e) {}
}

let aiOpen = false;

function toggleAIAssistant(forceState) {
  aiOpen = (typeof forceState === "boolean") ? forceState : !aiOpen;
  const modal = document.getElementById("ai-modal");
  if (!modal) return;
  modal.style.display = aiOpen ? "flex" : "none";
  if (aiOpen) {
    const inp = document.getElementById("ai-input");
    if (inp) inp.focus();
    playCyberBeep(650, 0.05);
  }
}

// Close AI modal when clicking outside anywhere on document
document.addEventListener("click", function (e) {
  if (!aiOpen) return;
  const modal = document.getElementById("ai-modal");
  const btn = document.getElementById("ai-assistant-btn");
  if (!modal) return;
  if (modal.contains(e.target) || (btn && btn.contains(e.target))) {
    return;
  }
  toggleAIAssistant(false);
});

// Close AI modal on ESC key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && aiOpen) {
    toggleAIAssistant(false);
  }
});

function askAIClick(query) {
  const inp = document.getElementById("ai-input");
  if (inp) {
    inp.value = query;
    handleAISubmit(new Event('submit'));
  }
}

function handleAISubmit(e) {
  if (e) e.preventDefault();
  const inp = document.getElementById("ai-input");
  if (!inp) return;
  const query = inp.value.trim();
  if (!query) return;
  inp.value = "";
  
  const box = document.getElementById("ai-messages");
  if (!box) return;
  
  playCyberBeep(700, 0.04);

  // User bubble
  const uMsg = document.createElement("div");
  uMsg.className = "ai-msg ai-msg-user";
  uMsg.textContent = query;
  box.appendChild(uMsg);
  box.scrollTop = box.scrollHeight;
  
  // Thinking bubble with animated dots
  const bMsg = document.createElement("div");
  bMsg.className = "ai-msg ai-msg-bot";
  const isAr = /[؀-ۿ]/.test(query) || (typeof currentLang !== 'undefined' && currentLang === 'ar');
  bMsg.innerHTML = `
    <div style="display:flex; align-items:center; gap:8px;">
      <span style="opacity:0.75; font-style:italic; font-size:12px;">${isAr ? 'جاري تحليل واستدعاء السجل التقني...' : 'Analyzing MSL neural knowledge graph...'}</span>
      <div class="sp-typing-dots" style="margin:0; transform:scale(0.85);">
        <div class="sp-typing-dot"></div>
        <div class="sp-typing-dot"></div>
        <div class="sp-typing-dot"></div>
      </div>
    </div>
  `;
  box.appendChild(bMsg);
  box.scrollTop = box.scrollHeight;
  
  setTimeout(() => {
    bMsg.innerHTML = generateAIAnswer(query);
    playCyberBeep(1050, 0.05);
    box.scrollTop = box.scrollHeight;
  }, 420);
}

function generateAIAnswer(q) {
  const lq = q.toLowerCase();
  const isAr = /[؀-ۿ]/.test(q) || (typeof currentLang !== 'undefined' && currentLang === 'ar');
  
  if (lq.includes("viion") || lq.includes("branch") || lq.includes("sites") || lq.includes("فروع") || lq.includes("مواقع") || lq.includes("إدارة") || lq.includes("فريق")) {
    return isAr ?
      "<strong>إدارة العمليات والبنية التحتية في شركة Viion (فبراير 2025 – حتى الآن):</strong><br>• <strong>نطاق المسؤولية:</strong> قيادة عمليات البنية التحتية لـ 5 مواقع وفروع مؤسسية وإدارة فريق عمل مكون من 5 مهندسين وفنيين.<br>• <strong>هندسة الشبكات:</strong> إعادة تصميم شبكة الفروع باستخدام سويتشات Layer 3 Core، تفعيل بروتوكول التوجيه الديناميكي OSPF Area 0، وتقسيم الـ VLANs.<br>• <strong>الربط الآمن:</strong> شبكة Redundant IPsec VPN Mesh لربط الفروع الخمسة بالمركز الرئيسي، وحل مشاكل Broadcast Storms.<br>• <strong>النتائج:</strong> رفع كفاءة الشبكة بنسبة <strong>75%</strong> وتقليص فترات التوقف الأسبوعية إلى الصفر تقريباً." :
      "<strong>IT Operations & Infrastructure Leadership at Viion (Feb 2025 – Present):</strong><br>• <strong>Scope of Role:</strong> Directing IT infrastructure operations across 5 branch sites and managing a 5-member engineering team.<br>• <strong>Network Architecture:</strong> Redesigned core network with Layer 3 switching, dynamic OSPF Area 0 routing, and departmental VLAN segmentation.<br>• <strong>Secure Interconnectivity:</strong> Deployed a redundant IPsec VPN mesh interconnecting all 5 branch sites with sub-second failover.<br>• <strong>Results:</strong> Network throughput improved by <strong>75%</strong> with weekly downtime reduced to near zero.";
  }

  if (lq.includes("bank") || lq.includes("we") || lq.includes("telecom") || lq.includes("بنك") || lq.includes("اتصالات") || lq.includes("عملاء") || lq.includes("client")) {
    return isAr ?
      "<strong>أبرز المشاريع المؤسسية لمحمد:</strong><br>• <strong>المصرية للاتصالات (Telecom Egypt - WE):</strong> مشروع شامل لتحديث خوادم الداتا سنتر (Server Refresh) ومصفوفات RAID 10 وذاكرة ECC مع انعدام فترات التوقف.<br>• <strong>بنك الإسكندرية (Bank of Alexandria):</strong> تأسيس البنية التحتية المتوافقة مع PCI-DSS لفرع تجاري جديد، عزل أجهزة الصراف الآلي (ATM) على VLAN منفصل ومحمي بـ 802.1X Port Security.<br>• <strong>Art Topia (كندا) + 4 شركات عالمية:</strong> دعم فني وهندسي عن بعد للبنية التحتية والأنظمة والشبكات.<br>• <strong>شركة في الأرجنتين:</strong> دعم وإدارة خوادم ومتابعة كفاءة التشغيل عن بعد." :
      "<strong>Key Enterprise & Global Projects:</strong><br>• <strong>Telecom Egypt (WE):</strong> Enterprise datacenter server refresh, RAID 10 storage modernizing, and memory upgrades with zero downtime.<br>• <strong>Bank of Alexandria (Cairo Branch):</strong> Built PCI-DSS compliant branch infrastructure, air-gapped ATM VLAN isolation, and 802.1X Port Security.<br>• <strong>Art Topia (Canada) + 4 Global Companies:</strong> Remote infrastructure, systems & network technical support.<br>• <strong>Argentina Enterprise:</strong> Remote IT systems and server operational support.";
  }
  
  if (lq.includes("cert") || lq.includes("ccna") || lq.includes("ccnp") || lq.includes("شهادات") || lq.includes("شهادة") || lq.includes("course") || lq.includes("كورس") || lq.includes("devops") || lq.includes("ansible")) {
    return isAr ?
      "<strong>الشهادات والكورسات الرسمية المعتمدة لمحمد:</strong><br>• <strong>Cisco CCNA معتمدة رسمياً:</strong> كود التحقق (CSCO15040282) صالحة حتى نوفمبر 2028.<br>• <strong>دبلومة DevOps الشاملة (120 ساعة):</strong> من SCAL Academy (Docker, CI/CD, Kubernetes, Cloud).<br>• <strong>CCNP Enterprise Core (ENCOR 350-401):</strong> إتمام كورس التوجيه والتبديل المتقدم للمؤسسات.<br>• <strong>CCNP Security (SCOR 350-701):</strong> تأمين شبكات المؤسسات ومكافحة التهديدات.<br>• <strong>Red Hat Ansible RH294 (40 ساعة):</strong> أتمتة الشبكات وإدارة التكوينات.<br>• <strong>Linux Administration I & II (64 ساعة):</strong> إدارة وتأمين سيرفرات Red Hat / CentOS.<br>• <strong>Windows Server MCSA 2016 (60 ساعة):</strong> Active Directory, DNS, DHCP, Hyper-V." :
      "<strong>Certifications & Verified Courses:</strong><br>• <strong>Cisco Certified Network Associate (CCNA):</strong> Official Cisco ID CSCO15040282, valid through Nov 2028.<br>• <strong>DevOps Diploma (120 Hours):</strong> SCAL Academy (Docker, Kubernetes, CI/CD pipelines).<br>• <strong>CCNP Enterprise Core (ENCOR 350-401):</strong> Advanced enterprise routing, switching & architecture.<br>• <strong>CCNP Security (SCOR 350-701):</strong> Enterprise perimeter security and threat defense.<br>• <strong>Ansible Automation RH294 (40 Hours):</strong> Infrastructure as Code and automated playbook configuration.<br>• <strong>Linux Administration I & II (64 Hours):</strong> Enterprise Linux server operations.<br>• <strong>MCSA Windows Server 2016 (60 Hours):</strong> Active Directory, Group Policy, and Hyper-V.";
  }
  
  if (lq.includes("lab") || lq.includes("homelab") || lq.includes("wazuh") || lq.includes("هوملاب") || lq.includes("لاب") || lq.includes("proxmox") || lq.includes("vmware")) {
    return isAr ?
      "<strong>مختبر الـ Homelab الخاص بمحمد:</strong><br>• <strong>الافتراضية:</strong> عنقود VMware ESXi 8.0 و Proxmox يضم 14 نظاماً وهمياً (Active Directory, Linux services).<br>• <strong>مختبر الأمن السيبراني:</strong> Wazuh SIEM مدمج مع Elastic Stack، وفايروول pfSense مع Suricata IDS/IPS و OpenVPN.<br>• <strong>محاكاة الشبكات:</strong> EVE-NG و GNS3 لاختبار بروتوكولات OSPF و EIGRP و BGP و STP على مستوى CCNP.<br>• <strong>التخزين والأتمتة:</strong> خادم TrueNAS ZFS للنسخ الاحتياطي، وحاويات Docker/Portainer مع Ansible playbooks." :
      "<strong>Mohamed's Homelab Architecture:</strong><br>• <strong>Virtualization:</strong> VMware ESXi 8.0 cluster & Proxmox running 14 active production-like VMs.<br>• <strong>Cybersecurity Lab:</strong> Wazuh SIEM integrated with Elastic Stack, pfSense IDS/IPS, Suricata alerts, and OpenVPN.<br>• <strong>Network Simulation:</strong> EVE-NG and GNS3 environments for testing enterprise OSPF, EIGRP, BGP, and RSTP topologies.<br>• <strong>Storage & Automation:</strong> TrueNAS ZFS pool for immutable VM backups, Ansible playbooks, and Docker/Portainer stacks.";
  }

  if (lq.includes("sec") || lq.includes("gpo") || lq.includes("hardening") || lq.includes("حماية") || lq.includes("أمن") || lq.includes("تأمين") || lq.includes("bitlocker") || lq.includes("wsus")) {
    return isAr ?
      "<strong>منهجية محمد في الأمن وتصليد الأجهزة (Hardening & GPO):</strong><br>• <strong>تطبيق معايير GPO المركزية:</strong> تعطيل منافذ USB لمنع تسريب البيانات، وفرض تشفير BitLocker AES-256، وإلغاء صلاحيات الـ Local Admin.<br>• <strong>إدارة التحديثات (WSUS):</strong> رفع نسبة التوافق وسد الثغرات الأمنية من 40% إلى <strong>98%</strong> عبر Ring Patching.<br>• <strong>جدران الحماية والـ UTM:</strong> نشر Fortinet FortiGate و pfSense مع تفعيل Deep Packet Inspection و IPS.<br>• <strong>بيئات الرعاية الصحية:</strong> عزل أجهزة الـ PACS ونظام المستشفيات (HIS) على شبكات VLAN معزولة عن شبكة الزوار بنسبة 100%." :
      "<strong>Enterprise Security Hardening & GPO Strategy:</strong><br>• <strong>Central Active Directory GPO Baselines:</strong> Blocked unauthorized USB storage to prevent data leaks, enforced BitLocker AES-256 disk encryption, and removed local admin rights.<br>• <strong>Patch Governance (WSUS):</strong> Elevated enterprise patch compliance from ~40% to <strong>98%</strong> using automated phased ring updates.<br>• <strong>Perimeter & UTM Defense:</strong> Deployed Fortinet FortiGate and pfSense firewalls with Intrusion Prevention (IPS) and SSL inspection.<br>• <strong>Healthcare Compliance:</strong> Complete air-gapped isolation of medical imaging (PACS) and HIS databases from guest Wi-Fi subnets.";
  }

  if (lq.includes("canada") || lq.includes("argentina") || lq.includes("global") || lq.includes("كندا") || lq.includes("أرجنتين") || lq.includes("دولي") || lq.includes("عالمي")) {
    return isAr ?
      "<strong>الخبرات الدولية والعمل عن بعد (International Operations):</strong><br>• <strong>Art Topia (كندا):</strong> تقديم الاستشارات والدعم الفني للبنية التحتية والشبكات والخوادم عن بعد.<br>• <strong>4 شركات عالمية إضافية:</strong> إدارة الأنظمة وضمان استمرارية الأعمال وفق اتفاقيات مستوى الخدمة (SLA).<br>• <strong>شركة بالأرجنتين:</strong> مراقبة وإدارة البنية التحتية وحل المشكلات الفنية الطارئة عن بعد بكفاءة عالية." :
      "<strong>International Remote Infrastructure Support:</strong><br>• <strong>Art Topia (Canada):</strong> Delivered end-to-end remote infrastructure engineering, network support, and server maintenance.<br>• <strong>4 Additional Global Companies:</strong> Managed hybrid cloud environments and ensured high availability SLAs.<br>• <strong>Argentina Enterprise:</strong> Managed remote Linux/Windows servers, backup schedules, and critical troubleshooting.";
  }

  if (lq.includes("contact") || lq.includes("hire") || lq.includes("email") || lq.includes("phone") || lq.includes("تواصل") || lq.includes("ايميل") || lq.includes("تليفون") || lq.includes("واتس") || lq.includes("شغل") || lq.includes("توظيف")) {
    return isAr ?
      "<strong>بيانات التواصل والتوظيف المباشر:</strong><br>• <strong>الهاتف / واتساب:</strong> <a href='https://wa.me/201503333155' target='_blank' style='color:var(--grn); font-weight:bold;'>+20 150 333 3155</a><br>• <strong>البريد الإلكتروني:</strong> <a href='mailto:mohamed-sayid@outlook.com' style='color:var(--acc); font-weight:bold;'>mohamed-sayid@outlook.com</a><br>• <strong>لينكد إن:</strong> <a href='https://www.linkedin.com/in/mohamedelsayid' target='_blank' style='color:var(--acc); font-weight:bold;'>linkedin.com/in/mohamedelsayid</a><br>• <strong>الموقع الجغرافي:</strong> القاهرة، مصر (معافى نهائياً من التجنيد ومتاح للأدوار القيادية المؤسسية والاستشارات)." :
      "<strong>Direct Contact & Hiring Information:</strong><br>• <strong>Phone / WhatsApp:</strong> <a href='https://wa.me/201503333155' target='_blank' style='color:var(--grn); font-weight:bold;'>+20 150 333 3155</a><br>• <strong>Email:</strong> <a href='mailto:mohamed-sayid@outlook.com' style='color:var(--acc); font-weight:bold;'>mohamed-sayid@outlook.com</a><br>• <strong>LinkedIn:</strong> <a href='https://www.linkedin.com/in/mohamedelsayid' target='_blank' style='color:var(--acc); font-weight:bold;'>linkedin.com/in/mohamedelsayid</a><br>• <strong>Location:</strong> Cairo, Egypt · Permanently Exempt from Military Service · Ready for Senior Roles & Consulting.";
  }

  return isAr ?
    "<strong>محمد سيد لطفي</strong> هو مهندس بنية تحتية وأمن معلومات (Infrastructure & Security Engineer) ومدير عمليات تقنية المعلومات في شركة Viion (يدير 5 مواقع وفريقاً من 5 مهندسين)، ولديه 5 سنوات خبرة عملية متخصصة في شبكات Cisco (حاصل على CCNA)، وأنظمة Windows Server و Active Directory، والافتراضية Hyper-V/VMware، وبيئات المستشفيات (HIS/PACS)، ومشاريع كبرى مع المصرية للاتصالات WE وبنك الإسكندرية وشركات عالمية في كندا والأرجنتين.<br><br>يمكنك الضغط على الأزرار السريعة أدناه أو السؤال عن أي تفاصيل محددة!" :
    "<strong>Mohamed Sayid Lotfy</strong> is an Infrastructure & Security Engineer and IT Operations Manager at Viion (managing 5 branch sites with a 5-person technical team). He has 5 years of hands-on enterprise experience in Cisco networking (CCNA certified), Windows Server/Active Directory, Hyper-V/VMware virtualization, and Fortinet/pfSense security, alongside high-stakes projects for Telecom Egypt (WE), Bank of Alexandria, and international clients in Canada and Argentina.<br><br>Feel free to click any of the quick suggestion chips below or ask me any technical question!";
}


/* ══ MULTI-LANGUAGE ARABIC / ENGLISH ENGINE ══ */
let currentLang = localStorage.getItem("site_lang") || "en";

const AR_NAMES = {
  summary: "نبذة عني",
  experience: "الخبرات العملية",
  education: "التعليم والشهادات",
  achievements: "الإنجازات",
  skills: "المهارات التقنية",
  analysis: "التحليلات",
  contact: "تواصل معي",
  casestudies: "دراسات الحالة",
  socialproof: "شركاء النجاح",
  projects: "المشاريع",
  homelab: "المختبر الافتراضي",
  services: "الخدمات التقنية",
  certgallery: "معرض الشهادات",
  techlibrary: "المكتبة التقنية"
};

const AR_NAV_CARDS = [
  { name: "نبذة عني", hint: "نظرة مهنية عامة" },
  { name: "الخبرات العملية", hint: "سجل المناصب والمواقع" },
  { name: "المهارات", hint: "الترسانة التكنولوجية" },
  { name: "المشاريع", hint: "مبادرات البنية التحتية" },
  { name: "المختبر الافتراضي", hint: "الافتراضية والأنظمة" },
  { name: "الخدمات", hint: "الاستشارات والدعم" },
  { name: "دراسات الحالة", hint: "حلول واقعية موثقة" },
  { name: "التعليم", hint: "الخلفية الأكاديمية" },
  { name: "معرض الشهادات", hint: "12 شهادة معتمدة" },
  { name: "الإنجازات", hint: "مؤشرات النجاح والتميز" },
  { name: "المكتبة التقنية", hint: "الأوامر والتوثيق" },
  { name: "التحليل", hint: "رسوم بيانية للمهارات" },
  { name: "شركاء النجاح", hint: "التوصيات والتوثيق" },
  { name: "تواصل معي", hint: "الهاتف وروابط التواصل" }
];

function toggleLang() {
  setLang(currentLang === "en" ? "ar" : "en");
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("site_lang", lang);
  const html = document.documentElement;
  const langBtn = document.getElementById("lang-btn");
  const barBrand = document.getElementById("bar-brand");
  const btnNorm = document.getElementById("btn-mode-norm");
  const btnCli = document.getElementById("btn-mode-cli");
  const aiBtnLabel = document.querySelector(".ai-btn-label");
  const aiInput = document.getElementById("ai-input");
  const aiTitle = document.querySelector(".ai-title");
  const aiChips = document.getElementById("ai-chips-bar") || document.getElementById("ai-chips");
  const backBtn = document.getElementById("back-btn");

  if (lang === "ar") {
    html.setAttribute("dir", "rtl");
    html.setAttribute("lang", "ar");
    if (langBtn) langBtn.textContent = "🌐 English";
    if (barBrand) barBrand.innerHTML = 'ملف الأعمال // <span class="c">MSL.IT</span>';
    if (btnNorm) btnNorm.textContent = "الوضع الافتراضي";
    if (btnCli) btnCli.textContent = "سطر الأوامر CLI";
    
    // Hero translations
    const schip = document.getElementById("schip");
    if (schip) schip.innerHTML = '<div class="sdot"></div>متاح للفرص القيادية والاستشارات التقنية';
    
    const eyt = document.getElementById("eyt");
    if (eyt) eyt.textContent = "مهندس بنية تحتية وأمن معلومات";
    
    const h1a = document.getElementById("h1a");
    if (h1a) h1a.textContent = "محمد";
    const h1b = document.getElementById("h1b");
    if (h1b) h1b.textContent = "سيد لطفي";
    
    const hrole = document.getElementById("hrole");
    if (hrole) hrole.textContent = "مهندس بنية تحتية وأمن معلومات · مدير عمليات تقنية المعلومات · شبكات سيسكو · أنظمة افتراضية";
    
    const hsub = document.getElementById("hsub");
    if (hsub) hsub.textContent = "مهندس بنية تحتية وأمن معلومات بخبرة 5 سنوات في قطاعات المؤسسات الكبرى، الرعاية الصحية، والقطاع المالي. أدير حالياً العمليات التقنية والأمنية عبر 5 مواقع بفريق من 5 مهندسين في شركة Viion، متخصص في شبكات Cisco (معتمد CCNA)، خوادم Windows Server و Active Directory، والافتراضية Hyper-V/VMware، وأمن Fortinet/pfSense.";
    
    // Meta items
    const hmLoc = document.getElementById("hm-loc");
    if (hmLoc) hmLoc.innerHTML = '<span class="hml">الموقع:</span> <span class="hm-v">القاهرة، مصر</span>';
    const hmTel = document.getElementById("hm-tel");
    if (hmTel) hmTel.innerHTML = '<span class="hml">الهاتف:</span> <a href="tel:+20 150 333 3155" dir="ltr">+20 150 333 3155</a>';
    const hmMail = document.getElementById("hm-mail");
    if (hmMail) hmMail.innerHTML = '<span class="hml">البريد:</span> <a href="mailto:mohamed-sayid@outlook.com">mohamed-sayid@outlook.com</a>';

    // NOC translations
    const nocHdr = document.getElementById("noc-hdr-title");
    if (nocHdr) nocHdr.textContent = "مركز العمليات MSL // مراقبة البنية التحتية";
    const nocT1 = document.getElementById("noc-tab-telemetry-txt");
    if (nocT1) nocT1.textContent = "المراقبة الحية";
    const nocT2 = document.getElementById("noc-tab-topology-txt");
    if (nocT2) nocT2.textContent = "مخطط الشبكة";
    const nocHint = document.getElementById("noc-con-hint");
    if (nocHint) nocHint.textContent = "اضغط لاختبار الاستجابة:";

    // NOC Cards
    const k1l = document.getElementById("noc-kpi-1-lbl"); if (k1l) k1l.textContent = "شبكات سيسكو المؤسسية";
    const k1v = document.getElementById("noc-kpi-1-val"); if (k1v) k1v.textContent = "5 مواقع · 200+ جهاز";
    const k1s = document.getElementById("noc-kpi-1-sub"); if (k1s) k1s.textContent = "توجيه L3 OSPF · استجابة 12ms";
    const nb1 = document.getElementById("noc-b1"); if (nb1) nb1.textContent = "● متصل";

    const k2l = document.getElementById("noc-kpi-2-lbl"); if (k2l) k2l.textContent = "الخوادم الافتراضية";
    const k2v = document.getElementById("noc-kpi-2-val"); if (k2v) k2v.textContent = "14 سيرفر افتراضي نشط";
    const k2s = document.getElementById("noc-kpi-2-sub"); if (k2s) k2s.textContent = "بيئات VMware ESXi و Proxmox ZFS";
    const nb2 = document.getElementById("noc-b2"); if (nb2) nb2.textContent = "● سليم";

    const k3l = document.getElementById("noc-kpi-3-lbl"); if (k3l) k3l.textContent = "الدفاع والأمن السيبراني";
    const k3v = document.getElementById("noc-kpi-3-val"); if (k3v) k3v.textContent = "حماية Wazuh و Suricata";
    const k3s = document.getElementById("noc-kpi-3-sub"); if (k3s) k3s.textContent = "جدار ناري pfSense · بدون أي اختراق";
    const nb3 = document.getElementById("noc-b3"); if (nb3) nb3.textContent = "● نشط";

    const k4l = document.getElementById("noc-kpi-4-lbl"); if (k4l) k4l.textContent = "التعافي والنسخ الاحتياطي";
    const k4v = document.getElementById("noc-kpi-4-val"); if (k4v) k4v.textContent = "نسخ احتياطي Veeam ZFS";
    const k4s = document.getElementById("noc-kpi-4-sub"); if (k4s) k4s.textContent = "استعادة كاملة RTO أقل من ساعتين";
    const nb4 = document.getElementById("noc-b4"); if (nb4) nb4.textContent = "● مقاوم للفدية";

    // Buttons Under NOC
    const tbSummary = document.getElementById("txt-btn-summary"); if (tbSummary) tbSummary.textContent = "عرض الملخص المهني";
    const tbCv = document.getElementById("txt-btn-cv"); if (tbCv) tbCv.textContent = "تحميل السيرة الذاتية (CV)";
    const tbCerts = document.getElementById("txt-btn-certs"); if (tbCerts) tbCerts.textContent = "تحميل الشهادات (PDF)";
    const tbLi = document.getElementById("txt-btn-li"); if (tbLi) tbLi.textContent = "لينكد إن ↗";
    const tbMail = document.getElementById("txt-btn-mail"); if (tbMail) tbMail.textContent = "البريد الإلكتروني ↗";
    const tbWa = document.getElementById("txt-btn-wa"); if (tbWa) tbWa.textContent = "واتساب ↗";
    const tbAn = document.getElementById("txt-btn-an"); if (tbAn) tbAn.textContent = "التحليلات ↗";
    const tbPr = document.getElementById("txt-btn-print"); if (tbPr) tbPr.textContent = "طباعة السيرة الذاتية";
    if (backBtn) backBtn.textContent = "→ العودة للرئيسية";

    // Stats Labels
    const sl1 = document.getElementById("hstat-l1"); if (sl1) sl1.textContent = "سنوات خبرة";
    const sl2 = document.getElementById("hstat-l2"); if (sl2) sl2.textContent = "مواقع مدارة";
    const sl3 = document.getElementById("hstat-l3"); if (sl3) sl3.textContent = "خفض الأعطال";
    const sl4 = document.getElementById("hstat-l4"); if (sl4) sl4.textContent = "استقرار الأنظمة";

    // Trust Bar
    const etLbl = document.getElementById("etrust-lbl"); if (etLbl) etLbl.textContent = "// أبرز المؤسسات والمشاريع المنجزة";
    const etN1 = document.getElementById("et-name1"); if (etN1) etN1.textContent = "بنك الإسكندرية";
    const etS1 = document.getElementById("et-sub1"); if (etS1) etS1.textContent = "تجهيز البنية التحتية للفروع";
    const etN2 = document.getElementById("et-name2"); if (etN2) etN2.textContent = "المصرية للاتصالات (WE)";
    const etS2 = document.getElementById("et-sub2"); if (etS2) etS2.textContent = "تحديث وتطوير الخوادم";
    const etN3 = document.getElementById("et-name3"); if (etN3) etN3.textContent = "Art Topia (كندا)";
    const etS3 = document.getElementById("et-sub3"); if (etS3) etS3.textContent = "دعم تقني دولي عن بُعد";
    const etN4 = document.getElementById("et-name4"); if (etN4) etN4.textContent = "شركة Viion";
    const etS4 = document.getElementById("et-sub4"); if (etS4) etS4.textContent = "إدارة البنية التحتية لـ 5 مواقع";
    const etN5 = document.getElementById("et-name5"); if (etN5) etN5.textContent = "مستشفى الشريعة الرئيسي";
    const etS5 = document.getElementById("et-sub5"); if (etS5) etS5.textContent = "عزل وحماية أنظمة HIS/PACS الطبية";

    // Social Proof Typing Card
    const spTypLbl = document.getElementById("sp-typing-lbl"); if (spTypLbl) spTypLbl.textContent = "جارٍ تدوين توصية جديدة...";
    const spTypQuote = document.getElementById("sp-typing-quote"); if (spTypQuote) spTypQuote.textContent = "يتم حالياً جمع وتدقيق التوصيات والتقييمات الفصلية من الشركاء والمشرفين التقنيين حول أحدث مشاريع البنية التحتية والأنظمة الطبية والبنكية...";
    const spTypAuth = document.getElementById("sp-typing-author"); if (spTypAuth) spTypAuth.textContent = "شريك ومسؤول تقني";
    const spTypRole = document.getElementById("sp-typing-role"); if (spTypRole) spTypRole.textContent = "تقييم أداء فني · جارٍ التدقيق والاعتماد";
    const spTypBadge = document.getElementById("sp-typing-badge"); if (spTypBadge) spTypBadge.textContent = "⏳ قيد المراجعة";

    // AI Assistant widget
    if (aiBtnLabel) aiBtnLabel.textContent = "اسأل الذكاء الاصطناعي";
    if (aiTitle) aiTitle.textContent = "المساعد الذكي // قاعدة بيانات محمد سيد لطفي";
    if (aiInput) aiInput.placeholder = "اسأل عن خبرات، شهادات، أو مشاريع محمد...";
    if (aiChips) {
      aiChips.innerHTML = `
        <button class="ai-chip" onclick="askAIClick('نبذة عن محمد سيد ودوره الحالي')">💼 نبذة وخبرات</button>
        <button class="ai-chip" onclick="askAIClick('مشاريعه مع البنوك والمصرية للاتصالات WE')">🏦 بنوك واتصالات (WE)</button>
        <button class="ai-chip" onclick="askAIClick('ما هي شهاداته وكورساته الرسمية مثل سيسكو؟')">📜 شهادات CCNA والكورسات</button>
        <button class="ai-chip" onclick="askAIClick('تفاصيل مختبر الهوملاب والأمن والافتراضية')">🖥️ الهوملاب والأنظمة</button>
        <button class="ai-chip" onclick="askAIClick('إنجازاته في إدارة فروع Viion الخمسة')">🏢 إدارة فروع Viion</button>
        <button class="ai-chip" onclick="askAIClick('الحماية والأمن السيبراني وتأمين بيئات العمل GPO')">🛡️ الحماية والـ GPO</button>
        <button class="ai-chip" onclick="askAIClick('العمل مع الشركات الدولية في كندا والأرجنتين')">🌐 عملاء كندا والدوليين</button>
        <button class="ai-chip" onclick="askAIClick('طرق التواصل والتوظيف المباشر')">📞 التواصل والتوظيف</button>
      `;
    }
    
    // Live GitHub Showcase (Arabic)
    const ghTitleAr = document.getElementById("gh-live-title");
    if (ghTitleAr) ghTitleAr.textContent = "// مستودعات GitHub المباشرة · DevOps والأتمتة والسحابة";
    const ghAllAr = document.getElementById("gh-live-all");
    if (ghAllAr) ghAllAr.textContent = "عرض الكل على GitHub ↗";
    if (window._lastGhRender) {
      renderGitHubRepos(window._lastGhRender.repos, window._lastGhRender.isLive, window._lastGhRender.total);
    }

    // Command Palette
    const cmdInp = document.getElementById("cmd-input");
    if (cmdInp) cmdInp.placeholder = "ابحث عن قسم أو أمر (مثل 'ccna', 'cv', 'skills', 'ping')...";
    const cmdNav = document.getElementById("txt-cmd-nav"); if (cmdNav) cmdNav.textContent = "تنقل";
    const cmdSel = document.getElementById("txt-cmd-sel"); if (cmdSel) cmdSel.textContent = "اختيار";
    const cmdCls = document.getElementById("txt-cmd-cls"); if (cmdCls) cmdCls.textContent = "إغلاق";
    
    // Nav cards
    const cards = document.querySelectorAll(".nc");
    cards.forEach((card, idx) => {
      if (AR_NAV_CARDS[idx]) {
        const nameEl = card.querySelector(".nc-name");
        const hintEl = card.querySelector(".nc-hint");
        if (nameEl) nameEl.textContent = AR_NAV_CARDS[idx].name;
        if (hintEl) hintEl.textContent = AR_NAV_CARDS[idx].hint;
      }
    });

    if (active && AR_NAMES[active]) {
      const pt = document.getElementById("page-title");
      if (pt) pt.textContent = AR_NAMES[active];
    }
  } else {
    html.removeAttribute("dir");
    html.setAttribute("lang", "en");
    if (langBtn) langBtn.textContent = "🌐 عربي";
    if (barBrand) barBrand.innerHTML = 'PORTFOLIO // <span class="c">MSL.IT</span>';
    if (btnNorm) btnNorm.textContent = "Normal";
    if (btnCli) btnCli.textContent = "CLI";
    
    const schip = document.getElementById("schip");
    if (schip) schip.innerHTML = '<div class="sdot"></div>Open to Opportunities · Systems, Security & IT Operations Roles';
    
    const eyt = document.getElementById("eyt");
    if (eyt) eyt.textContent = "Infrastructure & Security Engineer";
    
    const h1a = document.getElementById("h1a");
    if (h1a) h1a.textContent = "MOHAMED";
    const h1b = document.getElementById("h1b");
    if (h1b) h1b.textContent = "SAYID LOTFY";
    
    const hrole = document.getElementById("hrole");
    if (hrole) hrole.textContent = "Infrastructure & Security Engineer · IT Operations Lead · Cisco Networking · Virtualization";
    
    const hsub = document.getElementById("hsub");
    if (hsub) hsub.textContent = "Infrastructure & Security Engineer with 5 years of hands-on experience across enterprise, healthcare, and financial-sector IT. Currently leading IT operations across 5 branch sites with a 5-person team, specializing in Cisco networking (CCNA), Windows Server/Active Directory, Hyper-V/VMware, and Fortinet/pfSense security.";
    
    // Meta items
    const hmLoc = document.getElementById("hm-loc");
    if (hmLoc) hmLoc.innerHTML = '<span class="hml">Loc</span><span class="hm-v">Cairo, Egypt</span>';
    const hmTel = document.getElementById("hm-tel");
    if (hmTel) hmTel.innerHTML = '<span class="hml">Tel</span><a href="tel:+20 150 333 3155" dir="ltr">+20 150 333 3155</a>';
    const hmMail = document.getElementById("hm-mail");
    if (hmMail) hmMail.innerHTML = '<span class="hml">Mail</span><a href="mailto:mohamed-sayid@outlook.com">mohamed-sayid@outlook.com</a>';

    // NOC translations
    const nocHdr = document.getElementById("noc-hdr-title");
    if (nocHdr) nocHdr.textContent = "MSL_NOC // INFRASTRUCTURE MONITOR";
    const nocT1 = document.getElementById("noc-tab-telemetry-txt");
    if (nocT1) nocT1.textContent = "Telemetry";
    const nocT2 = document.getElementById("noc-tab-topology-txt");
    if (nocT2) nocT2.textContent = "Topology";
    const nocHint = document.getElementById("noc-con-hint");
    if (nocHint) nocHint.textContent = "Click to test:";

    // NOC Cards
    const k1l = document.getElementById("noc-kpi-1-lbl"); if (k1l) k1l.textContent = "Cisco Enterprise Core";
    const k1v = document.getElementById("noc-kpi-1-val"); if (k1v) k1v.textContent = "5 Sites · 200+ Nodes";
    const k1s = document.getElementById("noc-kpi-1-sub"); if (k1s) k1s.textContent = "OSPF Area 0 · L3 · 12ms";
    const nb1 = document.getElementById("noc-b1"); if (nb1) nb1.textContent = "● ONLINE";

    const k2l = document.getElementById("noc-kpi-2-lbl"); if (k2l) k2l.textContent = "Virtualization Farm";
    const k2v = document.getElementById("noc-kpi-2-val"); if (k2v) k2v.textContent = "14 Active VMs";
    const k2s = document.getElementById("noc-kpi-2-sub"); if (k2s) k2s.textContent = "ESXi 8.0 & Proxmox ZFS";
    const nb2 = document.getElementById("noc-b2"); if (nb2) nb2.textContent = "● HEALTHY";

    const k3l = document.getElementById("noc-kpi-3-lbl"); if (k3l) k3l.textContent = "Security Defense";
    const k3v = document.getElementById("noc-kpi-3-val"); if (k3v) k3v.textContent = "Wazuh + Suricata IDS";
    const k3s = document.getElementById("noc-kpi-3-sub"); if (k3s) k3s.textContent = "pfSense · 0 Breaches";
    const nb3 = document.getElementById("noc-b3"); if (nb3) nb3.textContent = "● ACTIVE";

    const k4l = document.getElementById("noc-kpi-4-lbl"); if (k4l) k4l.textContent = "Disaster Recovery";
    const k4v = document.getElementById("noc-kpi-4-val"); if (k4v) k4v.textContent = "Veeam Backup (ZFS)";
    const k4s = document.getElementById("noc-kpi-4-sub"); if (k4s) k4s.textContent = "RTO < 2h · RPO 15m";
    const nb4 = document.getElementById("noc-b4"); if (nb4) nb4.textContent = "● IMMUTABLE";

    // Buttons Under NOC
    const tbSummary = document.getElementById("txt-btn-summary"); if (tbSummary) tbSummary.textContent = "View Summary";
    const tbCv = document.getElementById("txt-btn-cv"); if (tbCv) tbCv.textContent = "Download CV";
    const tbCerts = document.getElementById("txt-btn-certs"); if (tbCerts) tbCerts.textContent = "Certificates ↓";
    const tbLi = document.getElementById("txt-btn-li"); if (tbLi) tbLi.textContent = "LinkedIn ↗";
    const tbMail = document.getElementById("txt-btn-mail"); if (tbMail) tbMail.textContent = "Email ↗";
    const tbWa = document.getElementById("txt-btn-wa"); if (tbWa) tbWa.textContent = "WhatsApp ↗";
    const tbAn = document.getElementById("txt-btn-an"); if (tbAn) tbAn.textContent = "Analysis ↗";
    const tbPr = document.getElementById("txt-btn-print"); if (tbPr) tbPr.textContent = "Print CV";
    if (backBtn) backBtn.textContent = "← Back to Dashboard";

    // Stats Labels
    const sl1 = document.getElementById("hstat-l1"); if (sl1) sl1.textContent = "Yrs Experience";
    const sl2 = document.getElementById("hstat-l2"); if (sl2) sl2.textContent = "Sites Managed";
    const sl3 = document.getElementById("hstat-l3"); if (sl3) sl3.textContent = "Incidents Reduced";
    const sl4 = document.getElementById("hstat-l4"); if (sl4) sl4.textContent = "Critical Uptime";

    // Trust Bar
    const etLbl = document.getElementById("etrust-lbl"); if (etLbl) etLbl.textContent = "// ENTERPRISE CLIENTS & PROJECT HIGHLIGHTS";
    const etN1 = document.getElementById("et-name1"); if (etN1) etN1.textContent = "Bank of Alexandria";
    const etS1 = document.getElementById("et-sub1"); if (etS1) etS1.textContent = "Branch IT Infrastructure";
    const etN2 = document.getElementById("et-name2"); if (etN2) etN2.textContent = "Telecom Egypt (WE)";
    const etS2 = document.getElementById("et-sub2"); if (etS2) etS2.textContent = "Server Refresh";
    const etN3 = document.getElementById("et-name3"); if (etN3) etN3.textContent = "Art Topia (Canada)";
    const etS3 = document.getElementById("et-sub3"); if (etS3) etS3.textContent = "Global Remote Support";
    const etN4 = document.getElementById("et-name4"); if (etN4) etN4.textContent = "Viion";
    const etS4 = document.getElementById("et-sub4"); if (etS4) etS4.textContent = "5 Branch Sites Managed";
    const etN5 = document.getElementById("et-name5"); if (etN5) etN5.textContent = "Main Sharia Hospital";
    const etS5 = document.getElementById("et-sub5"); if (etS5) etS5.textContent = "Medical HIS/PACS";

    // Social Proof Typing Card
    const spTypLbl = document.getElementById("sp-typing-lbl"); if (spTypLbl) spTypLbl.textContent = "Incoming Endorsement...";
    const spTypQuote = document.getElementById("sp-typing-quote"); if (spTypQuote) spTypQuote.textContent = "Currently gathering and verifying quarterly peer reviews and stakeholder endorsements from ongoing enterprise, banking, and healthcare IT deployments...";
    const spTypAuth = document.getElementById("sp-typing-author"); if (spTypAuth) spTypAuth.textContent = "Enterprise Stakeholder";
    const spTypRole = document.getElementById("sp-typing-role"); if (spTypRole) spTypRole.textContent = "Peer Review · Verification in Progress";
    const spTypBadge = document.getElementById("sp-typing-badge"); if (spTypBadge) spTypBadge.textContent = "⏳ In Review";

    // AI Assistant widget
    if (aiBtnLabel) aiBtnLabel.textContent = "Ask MSL AI";
    if (aiTitle) aiTitle.textContent = "MSL_AI // Enterprise IT Copilot";
    if (aiInput) aiInput.placeholder = "Ask about Mohamed's experience, certs, projects...";
    if (aiChips) {
      aiChips.innerHTML = `
        <button class="ai-chip" onclick="askAIClick('Tell me about Mohamed background and current role')">💼 Background</button>
        <button class="ai-chip" onclick="askAIClick('Has he worked with banks or telecom like WE and Bank of Alexandria?')">🏦 Banks &amp; Telecom</button>
        <button class="ai-chip" onclick="askAIClick('What certifications does he hold?')">📜 Cisco CCNA &amp; Certs</button>
        <button class="ai-chip" onclick="askAIClick('What is his Homelab and Automation setup?')">🖥️ Homelab Setup</button>
        <button class="ai-chip" onclick="askAIClick('What did he achieve at Viion managing 5 branch sites?')">🏢 Viion 5 Sites</button>
        <button class="ai-chip" onclick="askAIClick('How does he approach enterprise security and GPO hardening?')">🛡️ Security &amp; GPO</button>
        <button class="ai-chip" onclick="askAIClick('Tell me about his work with international clients in Canada and Argentina')">🌐 Canada &amp; Global</button>
        <button class="ai-chip" onclick="askAIClick('How can I contact or hire him?')">📞 Contact / Hire</button>
      `;
    }

    // Domain Architectural KPIs & Telemetry Audit (English)
    const dk1Lbl = document.getElementById("dkpi-1-lbl"); if (dk1Lbl) dk1Lbl.textContent = "Cisco L3 Core";
    const dk1Sub = document.getElementById("dkpi-1-sub"); if (dk1Sub) dk1Sub.textContent = "OSPFv2 · RSTP · LACP";
    const dk2Lbl = document.getElementById("dkpi-2-lbl"); if (dk2Lbl) dk2Lbl.textContent = "Active Directory";
    const dk2Sub = document.getElementById("dkpi-2-sub"); if (dk2Sub) dk2Sub.textContent = "GPO · Hyper-V · WSUS";
    const dk3Lbl = document.getElementById("dkpi-3-lbl"); if (dk3Lbl) dk3Lbl.textContent = "Perimeter Guard";
    const dk3Sub = document.getElementById("dkpi-3-sub"); if (dk3Sub) dk3Sub.textContent = "Fortinet · pfSense · 802.1X";

    const da1Tag = document.getElementById("daudit-1-tag"); if (da1Tag) da1Tag.textContent = "⚡ TOPOLOGY:";
    const da1Txt = document.getElementById("daudit-1-txt"); if (da1Txt) da1Txt.textContent = "5 Branch Sites Linked via Redundant IPsec Mesh";
    const da2Tag = document.getElementById("daudit-2-tag"); if (da2Tag) da2Tag.textContent = "🛡️ SECURITY:";
    const da2Txt = document.getElementById("daudit-2-txt"); if (da2Txt) da2Txt.textContent = "PCI-DSS & Medical HIS/PACS Air-Gapped Subnets";
    const da3Tag = document.getElementById("daudit-3-tag"); if (da3Tag) da3Tag.textContent = "📊 AVAILABILITY:";
    const da3Txt = document.getElementById("daudit-3-txt"); if (da3Txt) da3Txt.textContent = "99.98% Core Uptime · Sub-Second Gateway Failover";

    // Live GitHub Showcase (English)
    const ghTitleEn = document.getElementById("gh-live-title");
    if (ghTitleEn) ghTitleEn.textContent = "// LIVE GITHUB · DEVOPS, CLOUD & AUTOMATION LABS";
    const ghAllEn = document.getElementById("gh-live-all");
    if (ghAllEn) ghAllEn.textContent = "View All on GitHub ↗";
    if (window._lastGhRender) {
      renderGitHubRepos(window._lastGhRender.repos, window._lastGhRender.isLive, window._lastGhRender.total);
    }

    // Command Palette
    const cmdInp = document.getElementById("cmd-input");
    if (cmdInp) cmdInp.placeholder = "Type a command or section (e.g. 'ccna', 'cv', 'skills', 'ping')...";
    const cmdNav = document.getElementById("txt-cmd-nav"); if (cmdNav) cmdNav.textContent = "Navigate";
    const cmdSel = document.getElementById("txt-cmd-sel"); if (cmdSel) cmdSel.textContent = "Select";
    const cmdCls = document.getElementById("txt-cmd-cls"); if (cmdCls) cmdCls.textContent = "Close";

    const cards = document.querySelectorAll(".nc");
    const EN_NAV = [
      { name: "Summary", hint: "Professional overview" },
      { name: "Experience", hint: "Work history & roles" },
      { name: "Skills", hint: "Technical arsenal" },
      { name: "Projects", hint: "Executed IT initiatives" },
      { name: "Homelab", hint: "Virtualization & testing" },
      { name: "IT Services", hint: "Consulting & freelance" },
      { name: "Case Studies", hint: "Real-world solutions" },
      { name: "Education", hint: "Academic background" },
      { name: "Cert Gallery", hint: "Verified certificates" },
      { name: "Achievements", hint: "Key wins & milestones" },
      { name: "Tech Library", hint: "Knowledge base" },
      { name: "Analysis", hint: "Visual skill insights" },
      { name: "Social Proof", hint: "Testimonials & trust" },
      { name: "Contact", hint: "Reach out · social" }
    ];
    cards.forEach((card, idx) => {
      if (EN_NAV[idx]) {
        const nameEl = card.querySelector(".nc-name");
        const hintEl = card.querySelector(".nc-hint");
        if (nameEl) nameEl.textContent = EN_NAV[idx].name;
        if (hintEl) hintEl.textContent = EN_NAV[idx].hint;
      }
    });

    if (active && NAMES[active]) {
      const pt = document.getElementById("page-title");
      if (pt) pt.textContent = NAMES[active];
    }
  }

  // Apply complete translation across all 14 internal pages
  if (typeof applyAllPageTranslations === "function") {
    applyAllPageTranslations(lang);
  }
  if (typeof updateMobMenuJump === "function") updateMobMenuJump();

  // If a subpage is currently open, update its title immediately
  if (active) {
    const pt = document.getElementById("page-title");
    if (pt) {
      pt.textContent = (lang === "ar" && AR_NAMES[active]) ? AR_NAMES[active] : (NAMES[active] || active.toUpperCase());
    }
    if (active === "skills" || active === "analysis") {
      animateBars(active);
    }
  }
}

// Auto-apply saved language on load
window.addEventListener("DOMContentLoaded", () => {
  setLang(currentLang);
});


/* ══ NOC & TOPOLOGY INTERACTIVE LOGIC ══ */
function switchNocTab(tab) {
  const tBtn = document.getElementById("noc-tab-telemetry");
  const pBtn = document.getElementById("noc-tab-topology");
  const tBody = document.getElementById("noc-body-telemetry");
  const pBody = document.getElementById("noc-body-topology");
  if (!tBtn || !pBtn || !tBody || !pBody) return;

  if (tab === "telemetry") {
    tBtn.classList.add("active");
    pBtn.classList.remove("active");
    tBody.style.display = "block";
    pBody.style.display = "none";
  } else {
    pBtn.classList.add("active");
    tBtn.classList.remove("active");
    pBody.style.display = "block";
    tBody.style.display = "none";
  }
}

const NOC_PINGS = {
  cisco: [
    { t: "msl@noc:~$ ping 10.0.1.1 (Cisco-Core-Viion)", c: "green" },
    { t: "64 bytes from 10.0.1.1: icmp_seq=1 time=1.24ms [200+ NODES UP]", c: "cyan" }
  ],
  wazuh: [
    { t: "msl@noc:~$ ping 10.0.99.10 (Wazuh-SIEM)", c: "green" },
    { t: "64 bytes from 10.0.99.10: icmp_seq=1 time=2.05ms [0 THREATS]", c: "cyan" }
  ],
  alex: [
    { t: "msl@noc:~$ ping 172.16.20.1 (Bank-Alexandria)", c: "green" },
    { t: "64 bytes from 172.16.20.1: icmp_seq=1 time=8.42ms [IPSEC STABLE]", c: "cyan" }
  ],
  we: [
    { t: "msl@noc:~$ ping 192.168.100.1 (Telecom-Egypt-WE)", c: "green" },
    { t: "64 bytes from 192.168.100.1: icmp_seq=1 time=5.12ms [REPLICA OK]", c: "cyan" }
  ]
};

function runNocPing(target) {
  const out = document.getElementById("noc-term-out");
  if (!out || !NOC_PINGS[target]) return;
  window._nocPingHoldUntil = Date.now() + 6500;
  out.innerHTML = '<div class="noc-t-line green">Transmitting ICMP packets...</div>';
  setTimeout(() => {
    const lines = NOC_PINGS[target];
    out.innerHTML = lines.map(l => `<div class="noc-t-line ${l.c}">${l.t}</div>`).join("");
  }, 200);
}

const TOPO_DATA = {
  core: {
    en: { tag: "NODE: CISCO CORE L3 (VIION HQ)", ip: "10.0.0.1/24 · VLANs", txt: "Automated network core orchestrating 200+ Cisco network devices across 5 branch locations with Layer 3 OSPF routing." },
    ar: { tag: "العقدة: محولات سيسكو L3 الرئيسية", ip: "10.0.0.1/24 · شبكات VLAN", txt: "قلب الشبكة المؤتمت لإدارة 200+ جهاز سيسكو عبر 5 فروع باستخدام توجيه OSPF وتحويل الحزم الفوري." }
  },
  branches: {
    en: { tag: "NODE: 5 BRANCH SITES", ip: "172.16.0.0/16 · IPsec Mesh", txt: "Secure encrypted mesh interconnecting 5 branch offices with redundant WAN links and automated daily configuration backups." },
    ar: { tag: "العقدة: 5 فروع مؤسسية متصلة", ip: "172.16.0.0/16 · أنفاق IPsec", txt: "ربط مشفر آمن لـ 5 فروع مع خطوط اتصال احتياطية ونسخ احتياطي يومي مؤتمت." }
  },
  hospital: {
    en: { tag: "NODE: MAIN SHARIA HOSPITAL", ip: "192.168.50.0/24 · HIS/PACS", txt: "Isolated medical network segment ensuring zero patient data compromise and uninterrupted PACS imaging." },
    ar: { tag: "العقدة: مستشفى الشريعة الرئيسي", ip: "192.168.50.0/24 · بيئة معزولة", txt: "بيئة طبية معزولة تضمن حماية بيانات المرضى واستمرارية عمل أجهزة الأشعة الرقمية والأنظمة الصحية." }
  },
  wazuh: {
    en: { tag: "NODE: WAZUH SIEM & PFSENSE", ip: "10.0.99.0/24 · IDS/IPS Active", txt: "Centralized threat detection and log analysis monitoring event streams 24/7 across all endpoints." },
    ar: { tag: "العقدة: نظام Wazuh SIEM والجدار الناري", ip: "10.0.99.0/24 · حماية نشطة", txt: "مراقبة وتحليل التهديدات الأمنية اللحظية وسجلات الأحداث عبر جميع السيرفرات والأجهزة 24/7." }
  },
  vms: {
    en: { tag: "NODE: VIRTUALIZATION CLUSTER", ip: "VMware ESXi 8.0 & Proxmox", txt: "Enterprise virtualization farm running 14 production VMs including Active Directory, DNS, File Services, and Docker." },
    ar: { tag: "العقدة: مصفوفة الخوادم الافتراضية", ip: "بيئات VMware و Proxmox", txt: "مجموعة خوادم افتراضية تدير 14 نظاماً نشطاً تشمل Active Directory و DNS وحاويات Docker." }
  },
  veeam: {
    en: { tag: "NODE: VEEAM IMMUTABLE BACKUP", ip: "TrueNAS ZFS · Air-Gapped", txt: "Ransomware-proof immutable backup repository guaranteeing recovery time objective (RTO) under 2 hours." },
    ar: { tag: "العقدة: النسخ الاحتياطي غير القابل للتعديل", ip: "نظام Veeam مع ZFS", txt: "خزينة نسخ احتياطي مقاومة لهجمات الفدية تضمن استعادة قواعد البيانات في أقل من ساعتين (RTO < 2h)." }
  }
};

function showNodeDetails(nodeKey) {
  const data = TOPO_DATA[nodeKey];
  if (!data) return;
  const lang = currentLang || "en";
  const item = data[lang] || data.en;
  const tagEl = document.getElementById("topo-d-tag");
  const ipEl = document.getElementById("topo-d-ip");
  const txtEl = document.getElementById("topo-d-txt");
  if (tagEl) tagEl.textContent = item.tag;
  if (ipEl) ipEl.textContent = item.ip;
  if (txtEl) txtEl.textContent = item.txt;
}


/* ══ VCARD DOWNLOAD ENGINE ══ */
function downloadVCard() {
  const vcard = 
`BEGIN:VCARD
VERSION:3.0
N:Lotfy;Mohamed;Sayid;;
FN:Mohamed Sayid Lotfy
ORG:Viion;IT Operations
TITLE:Infrastructure & Security Engineer | IT Operations Lead
TEL;TYPE=WORK,VOICE,CELL:+201503333155
EMAIL;TYPE=PREF,INTERNET:mohamed-sayid@outlook.com
URL:https://tefamsl.github.io/Portfolio/
X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/mohamedelsayid
NOTE:Cisco CCNA Certified (CSCO15040282) · 5 Years Enterprise IT Experience · Military Permanently Exempt
END:VCARD`;

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Mohamed_Sayid_Lotfy.vcf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ══ COMMAND PALETTE ENGINE ══ */
const CMD_ITEMS = [
  { id: "summary", nameEn: "Summary & Bio", nameAr: "الملخص المهني والنبذة", ico: "👤", action: () => goPage("summary") },
  { id: "experience", nameEn: "Work Experience", nameAr: "سجل الخبرات العملية", ico: "💼", action: () => goPage("experience") },
  { id: "skills", nameEn: "Technical Skills", nameAr: "المهارات والترسانة التقنية", ico: "⚡", action: () => goPage("skills") },
  { id: "projects", nameEn: "IT Projects", nameAr: "مشاريع البنية التحتية", ico: "🚀", action: () => goPage("projects") },
  { id: "homelab", nameEn: "Virtualization & Homelab", nameAr: "المختبر الافتراضي والسيرفرات", ico: "🖥️", action: () => goPage("homelab") },
  { id: "services", nameEn: "IT Services & Consulting", nameAr: "الخدمات التقنية والاستشارات", ico: "🛠️", action: () => goPage("services") },
  { id: "casestudies", nameEn: "Architecture Case Studies", nameAr: "دراسات الحالة المعمارية", ico: "💡", action: () => goPage("casestudies") },
  { id: "education", nameEn: "Education & Degrees", nameAr: "الخلفية الأكاديمية والشهادات", ico: "🎓", action: () => goPage("education") },
  { id: "certgallery", nameEn: "12 Official Certificates", nameAr: "معرض الشهادات المعتمدة", ico: "📜", action: () => goPage("certgallery") },
  { id: "achievements", nameEn: "Key Milestones & Wins", nameAr: "أبرز الإنجازات والنجاحات", ico: "🏆", action: () => goPage("achievements") },
  { id: "techlibrary", nameEn: "Tech Library & SOPs", nameAr: "المكتبة التقنية والأدلة", ico: "📚", action: () => goPage("techlibrary") },
  { id: "analysis", nameEn: "Visual Skill Analysis", nameAr: "تحليل المهارات والبيانات", ico: "📊", action: () => goPage("analysis") },
  { id: "socialproof", nameEn: "Testimonials & Social Proof", nameAr: "التوصيات وآراء الشركاء", ico: "⭐", action: () => goPage("socialproof") },
  { id: "contact", nameEn: "Contact & Reach Out", nameAr: "تواصل معي مباشرة", ico: "📡", action: () => goPage("contact") },
  { id: "copy-email", nameEn: "Copy Email Address", nameAr: "نسخ البريد الإلكتروني", ico: "📋", action: () => { const em = window._mslEmail || "mohamed-sayid@outlook.com"; if (navigator.clipboard) navigator.clipboard.writeText(em); showToast(currentLang === "ar" ? "✓ تم نسخ البريد الإلكتروني: " + em : "✓ Email copied: " + em); } },
  { id: "github", nameEn: "Open GitHub Profile (@TefaMSL)", nameAr: "فتح حساب GitHub (@TefaMSL)", ico: "🐙", action: () => { window.open("https://github.com/TefaMSL", "_blank"); } },
  { id: "cv", nameEn: "Download Official CV (PDF)", nameAr: "تحميل السيرة الذاتية (CV)", ico: "📄", action: () => { window.open("Mohamed%20Sayid%20Lotfy%20CV.pdf", "_blank"); } },
  { id: "certs-pdf", nameEn: "Download Certificates Booklet (PDF)", nameAr: "تحميل كتيب الشهادات (PDF)", ico: "📜", action: () => { window.open("Certificates.pdf", "_blank"); } },
  { id: "vcard", nameEn: "Save Contact to Phone (.vcf)", nameAr: "حفظ جهة الاتصال في الهاتف (.vcf)", ico: "📲", action: () => downloadVCard() },
  { id: "ai", nameEn: "Ask MSL AI Assistant", nameAr: "سؤال المساعد الذكي MSL", ico: "🤖", action: () => toggleAIAssistant() },
  { id: "cli", nameEn: "Open CLI Terminal Mode", nameAr: "فتح سطر الأوامر (Terminal)", ico: "💻", action: () => setMode("cli") },
  { id: "theme", nameEn: "Toggle Light / Dark Theme", nameAr: "تبديل المظهر الفاتح / الداكن", ico: "🌓", action: () => toggleTheme() },
  { id: "lang", nameEn: "Switch Language (عربي / English)", nameAr: "تبديل اللغة (English / عربي)", ico: "🌐", action: () => toggleLang() }
];

let selectedCmdIndex = 0;

function openCmdPalette() {
  const backdrop = document.getElementById("cmd-palette-backdrop");
  const input = document.getElementById("cmd-input");
  if (!backdrop || !input) return;
  backdrop.style.display = "flex";
  input.value = "";
  selectedCmdIndex = 0;
  if (currentLang === "ar") {
    input.placeholder = "ابحث عن قسم أو أمر (مثل 'ccna', 'cv', 'skills', 'ping')...";
  } else {
    input.placeholder = "Type a command or section (e.g. 'ccna', 'cv', 'skills', 'ping')...";
  }
  renderCmdItems(CMD_ITEMS);
  setTimeout(() => input.focus(), 50);
}

function closeCmdPalette(e) {
  const backdrop = document.getElementById("cmd-palette-backdrop");
  if (backdrop) backdrop.style.display = "none";
}

function toggleCmdPalette() {
  const backdrop = document.getElementById("cmd-palette-backdrop");
  if (backdrop && backdrop.style.display === "flex") {
    closeCmdPalette();
  } else {
    openCmdPalette();
  }
}

function renderCmdItems(items) {
  const list = document.getElementById("cmd-results");
  if (!list) return;
  const isAr = (currentLang === "ar");
  if (items.length === 0) {
    list.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--txt2); font-family: var(--mono); font-size: 13.5px;">${isAr ? "لم يتم العثور على نتائج..." : "No commands found..."}</div>`;
    return;
  }
  list.innerHTML = items.map((item, idx) => `
    <div class="cmd-item ${idx === selectedCmdIndex ? "selected" : ""}" onclick="executeCmdItem('${item.id}')" onmouseenter="selectedCmdIndex = ${idx}; highlightCmdItem(${idx});">
      <div class="cmd-item-left">
        <span class="cmd-item-ico">${item.ico}</span>
        <span class="cmd-item-name">${isAr ? item.nameAr : item.nameEn}</span>
      </div>
      <span class="cmd-item-badge">${isAr ? "اختيار ↵" : "ENTER ↵"}</span>
    </div>
  `).join("");
}

function highlightCmdItem(index) {
  const items = document.querySelectorAll(".cmd-item");
  items.forEach((el, idx) => {
    if (idx === index) el.classList.add("selected");
    else el.classList.remove("selected");
  });
}

function executeCmdItem(id) {
  const item = CMD_ITEMS.find(c => c.id === id);
  if (item && item.action) {
    closeCmdPalette();
    item.action();
  }
}

function filterCmdPalette(query) {
  const q = query.trim().toLowerCase();
  selectedCmdIndex = 0;
  if (!q) {
    renderCmdItems(CMD_ITEMS);
    return;
  }
  const filtered = CMD_ITEMS.filter(item => 
    item.nameEn.toLowerCase().includes(q) || 
    item.nameAr.toLowerCase().includes(q) ||
    item.id.toLowerCase().includes(q)
  );
  renderCmdItems(filtered);
}

// Keyboard shortcuts for Command Palette
window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
    e.preventDefault();
    toggleCmdPalette();
    return;
  }
  const backdrop = document.getElementById("cmd-palette-backdrop");
  if (backdrop && backdrop.style.display === "flex") {
    if (e.key === "Escape") {
      closeCmdPalette();
      return;
    }
    const items = document.querySelectorAll(".cmd-item");
    if (items.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex + 1) % items.length;
      highlightCmdItem(selectedCmdIndex);
      items[selectedCmdIndex].scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex - 1 + items.length) % items.length;
      highlightCmdItem(selectedCmdIndex);
      items[selectedCmdIndex].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      const currentSelected = items[selectedCmdIndex];
      if (currentSelected) currentSelected.click();
    }
  }
});

/* ══════════════════════════════════════════════════════════════════════
   LIVE PORTFOLIO ENGINE: NOC Sparkline, Syslog Ticker, GitHub Live Feed,
   3D Card Tilt & Spotlight, Animated Stat Counters & Role Typewriter
   ══════════════════════════════════════════════════════════════════════ */
let _liveEnginesStarted = false;

function initLivePortfolioEngines() {
  if (_liveEnginesStarted) return;
  _liveEnginesStarted = true;
  startRoleTypewriter();
  startNocLiveTelemetry();
  startEnterpriseTicker();
  initCardTiltAndSpotlight();
  loadLiveGitHubRepos();
}

/* 0. Single-Line Rotating Enterprise Clients Ticker */
function startEnterpriseTicker() {
  const wrap = document.getElementById("etrust");
  const badges = Array.from(document.querySelectorAll("#etrust-list .et-badge"));
  const dots = Array.from(document.querySelectorAll("#etrust-dots .et-dot"));
  if (!wrap || badges.length < 2) return;

  let idx = 0;
  let paused = false;

  function show(nextIdx) {
    if (nextIdx === idx) return;
    const prev = badges[idx];
    const next = badges[nextIdx];
    prev.classList.remove("et-active");
    prev.classList.add("et-exit");
    setTimeout(() => prev.classList.remove("et-exit"), 420);

    next.classList.remove("et-exit");
    next.classList.add("et-active");

    dots.forEach((d, i) => d.classList.toggle("active", i === nextIdx));
    idx = nextIdx;
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => show(i));
  });
  wrap.addEventListener("mouseenter", () => { paused = true; });
  wrap.addEventListener("mouseleave", () => { paused = false; });

  setInterval(() => {
    if (!paused) show((idx + 1) % badges.length);
  }, 3200);
}

/* 1. Animated Hero Stat Counters */
function animateHeroStats() {
  const specs = [
    { el: document.querySelectorAll("#hstats .hstat-n")[0], target: 5, suffix: "" },
    { el: document.querySelectorAll("#hstats .hstat-n")[1], target: 5, suffix: "" },
    { el: document.querySelectorAll("#hstats .hstat-n")[2], target: 90, suffix: "%" },
    { el: document.querySelectorAll("#hstats .hstat-n")[3], target: 99, suffix: "%+" }
  ];
  specs.forEach(({ el, target, suffix }) => {
    if (!el) return;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.25,
      ease: "power2.out",
      onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; }
    });
  });
}

/* 2. Dynamic Role Typewriter */
function startRoleTypewriter() {
  const el = document.getElementById("tw-text");
  if (!el) return;
  const phrasesEn = [
    "Cisco CCNA · L3 OSPF · 5-Site Enterprise Core",
    "Terraform (HCL) · Ansible · Python NetDevOps",
    "Wazuh SIEM · Suricata IDS · Fortinet & pfSense",
    "Hyper-V HA · VMware ESXi · Veeam Immutable DR"
  ];
  const phrasesAr = [
    "شبكات سيسكو CCNA · توجيه OSPF · إدارة 5 فروع",
    "أتمتة البنية التحتية · Terraform · Ansible · Python",
    "أمن المعلومات · Wazuh SIEM · Fortinet & pfSense",
    "الخوادم الافتراضية · Hyper-V · VMware · Veeam DR"
  ];
  let pIdx = 0, cIdx = 0, deleting = false;

  function step() {
    const list = (typeof currentLang !== "undefined" && currentLang === "ar") ? phrasesAr : phrasesEn;
    const phrase = list[pIdx % list.length];
    if (!deleting) {
      cIdx++;
      el.textContent = phrase.slice(0, cIdx);
      if (cIdx >= phrase.length) {
        deleting = true;
        setTimeout(step, 2100);
        return;
      }
      setTimeout(step, 42);
    } else {
      cIdx--;
      el.textContent = phrase.slice(0, Math.max(0, cIdx));
      if (cIdx <= 0) {
        deleting = false;
        pIdx = (pIdx + 1) % list.length;
        setTimeout(step, 350);
        return;
      }
      setTimeout(step, 22);
    }
  }
  step();
}

/* 3. Live NOC Sparkline + Telemetry Fluctuation + Syslog Ticker */
function startNocLiveTelemetry() {
  const canvas = document.getElementById("noc-sparkline");
  const rttEl = document.getElementById("noc-live-rtt");
  const bwEl = document.getElementById("noc-live-bw");
  const clkEl = document.getElementById("noc-live-clock");
  const kpi1Sub = document.getElementById("noc-kpi-1-sub");

  const POINTS = 48;
  const rttData = Array.from({ length: POINTS }, (_, i) => 11.5 + Math.sin(i * 0.35) * 1.1 + (Math.random() - 0.5) * 0.7);
  const bwData  = Array.from({ length: POINTS }, (_, i) => 1.35 + Math.cos(i * 0.25) * 0.2 + (Math.random() - 0.5) * 0.12);

  function drawSparkline() {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal grid
    ctx.strokeStyle = isLight ? "rgba(30,106,154,0.12)" : "rgba(74,144,184,0.14)";
    ctx.lineWidth = 1;
    [0.25, 0.5, 0.75].forEach(r => {
      ctx.beginPath(); ctx.moveTo(0, h * r); ctx.lineTo(w, h * r); ctx.stroke();
    });

    // Throughput area (cyan)
    ctx.beginPath();
    bwData.forEach((val, idx) => {
      const x = (idx / (POINTS - 1)) * w;
      const y = h - ((val - 0.8) / 1.2) * (h - 8) - 4;
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = isLight ? "#1e6a9a" : "#00c9ff";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // RTT line (emerald)
    ctx.beginPath();
    rttData.forEach((val, idx) => {
      const x = (idx / (POINTS - 1)) * w;
      const y = h - ((val - 9) / 6) * (h - 8) - 4;
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = isLight ? "#0f766e" : "#00ff9d";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Live head dot
    const lastRtt = rttData[rttData.length - 1];
    const headY = h - ((lastRtt - 9) / 6) * (h - 8) - 4;
    ctx.beginPath();
    ctx.arc(w - 2, headY, 3, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? "#0f766e" : "#00ff9d";
    ctx.fill();
  }

  function updateClock() {
    if (!clkEl) return;
    try {
      clkEl.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false }) + " EET";
    } catch (_) {
      clkEl.textContent = new Date().toTimeString().slice(0, 8);
    }
  }

  function isHomeVisible() {
    if (document.hidden) return false;
    if (typeof active !== "undefined" && active !== null) return false;
    if (typeof currentMode !== "undefined" && currentMode !== "normal") return false;
    return true;
  }

  drawSparkline();
  updateClock();
  setInterval(() => { if (isHomeVisible()) updateClock(); }, 1000);

  setInterval(() => {
    if (!isHomeVisible()) return;
    const nextRtt = Math.max(9.8, Math.min(14.2, rttData[rttData.length - 1] + (Math.random() - 0.5) * 0.9));
    const nextBw  = Math.max(1.05, Math.min(1.88, bwData[bwData.length - 1] + (Math.random() - 0.5) * 0.14));
    rttData.shift(); rttData.push(nextRtt);
    bwData.shift();  bwData.push(nextBw);
    if (rttEl) rttEl.textContent = nextRtt.toFixed(1) + "ms";
    if (bwEl)  bwEl.textContent  = nextBw.toFixed(2) + " Gbps";
    if (kpi1Sub && (!currentLang || currentLang === "en")) {
      kpi1Sub.textContent = `OSPF Area 0 · L3 · ${nextRtt.toFixed(1)}ms`;
    }
    drawSparkline();
  }, 1400);

  // Live Syslog Event Ticker (pauses when away from home or during manual PING)
  const SYSLOGS = [
    { c: "green", t: "[OK]  OSPF neighbor 10.0.1.2 (Branch-03) FULL/DR — RTT 1.3ms" },
    { c: "cyan",  t: "[SEC] Wazuh SIEM: 0 critical alerts · Suricata ruleset synced" },
    { c: "green", t: "[OPS] Ansible NetDevOps: 204 Cisco configs backed up cleanly" },
    { c: "cyan",  t: "[DR]  Veeam ZFS immutable snapshot verified (RPO 14m · RTO <2h)" },
    { c: "green", t: "[IAC] Terraform drift audit: Azure Hub-Spoke & Cloudflare WAF OK" },
    { c: "cyan",  t: "[AD]  DC01/DC02 replication healthy · GPO patch compliance 98%" }
  ];
  let sIdx = 0;
  setInterval(() => {
    if (!isHomeVisible()) return;
    if (window._nocPingHoldUntil && Date.now() < window._nocPingHoldUntil) return;
    const out = document.getElementById("noc-term-out");
    if (!out) return;
    const ev = SYSLOGS[sIdx % SYSLOGS.length];
    sIdx++;
    const ts = new Date().toTimeString().slice(0, 8);
    out.innerHTML = `<div class="noc-t-line ${ev.c}">[${ts}] ${ev.t}</div>`;
  }, 4500);
}

/* 4. Smooth rAF-Throttled Cursor Spotlight Glow (Zero Transform Conflict) */
function initCardTiltAndSpotlight() {
  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;
  const SPOT_SEL = ".nc, .noc-card, .gh-card";
  let pending = false;
  let lastEvt = null;

  document.addEventListener("mousemove", (e) => {
    lastEvt = e;
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const ev = lastEvt;
      if (!ev || !ev.target || !ev.target.closest) return;
      const card = ev.target.closest(SPOT_SEL);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (ev.clientX - rect.left) + "px");
      card.style.setProperty("--my", (ev.clientY - rect.top) + "px");
    });
  }, { passive: true });
}

/* 5. Live GitHub Repositories Showcase (@TefaMSL) */
const GH_LANG_COLORS = {
  Python: "#3572A5",
  HCL: "#844FBA",
  Shell: "#89e051",
  PowerShell: "#012456",
  Dockerfile: "#384d54",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  TypeScript: "#3178c6"
};

const GH_PRIORITY_REPOS = [
  "blue-team-security-auditor",
  "incident-response-playbooks",
  "terraform-cloud-security-blueprints",
  "ansible-enterprise-automation",
  "infra-devops-toolkit",
  "soc-wazuh-docker-lab",
  "ci-cd-docker-k8s-lab",
  "network-automation-labs",
  "devops-homelab-iac",
  "devops-homelab-log"
];

const GH_FALLBACK_REPOS = [
  { name: "blue-team-security-auditor", description: "Blue-Team Security & Threat-Hunting Auditor: TLS/Header checker, Log IOC Hunter (Python), AD Kerberoasting Audit (PS) & Linux CIS.", language: "Python", html_url: "https://github.com/TefaMSL/blue-team-security-auditor", pushed_at: "2026-12-09T16:45:00Z", stargazers_count: 0 },
  { name: "incident-response-playbooks", description: "NIST SP 800-61 IR Playbooks, Windows/Linux Live DFIR Triage Collectors with SHA-256, Sigma/YARA rules & Timeline Merger.", language: "PowerShell", html_url: "https://github.com/TefaMSL/incident-response-playbooks", pushed_at: "2026-12-09T16:45:00Z", stargazers_count: 0 },
  { name: "terraform-cloud-security-blueprints", description: "Terraform (HCL) Cloud & Security Blueprints for Azure Hub-and-Spoke, AWS Secure VPC & Cloudflare WAF/Zero Trust.", language: "HCL", html_url: "https://github.com/TefaMSL/terraform-cloud-security-blueprints", pushed_at: "2026-12-09T10:05:00Z", stargazers_count: 0 },
  { name: "ansible-enterprise-automation", description: "Enterprise Hybrid Automation Suite: Python dynamic inventory & TCP preflight tools, Bash vault audits & Ansible playbooks.", language: "Python", html_url: "https://github.com/TefaMSL/ansible-enterprise-automation", pushed_at: "2026-12-08T12:15:00Z", stargazers_count: 0 },
  { name: "infra-devops-toolkit", description: "Production Infrastructure & DevOps Toolkit: Cisco Python backups, Linux hardening Bash, AD/Hyper-V PowerShell & Docker.", language: "PowerShell", html_url: "https://github.com/TefaMSL/infra-devops-toolkit", pushed_at: "2026-12-06T16:00:00Z", stargazers_count: 0 },
  { name: "soc-wazuh-docker-lab", description: "SOC & SIEM Lab: Custom Wazuh XML detection rules (Cisco/Sysmon/PowerShell), Suricata IDS & Python alert responder.", language: "Python", html_url: "https://github.com/TefaMSL/soc-wazuh-docker-lab", pushed_at: "2026-12-06T21:52:00Z", stargazers_count: 0 },
  { name: "ci-cd-docker-k8s-lab", description: "End-to-end DevSecOps Lab: Python API, Multi-Stage Docker, Trivy vulnerability scan, Kubernetes manifests & Helm Chart.", language: "Dockerfile", html_url: "https://github.com/TefaMSL/ci-cd-docker-k8s-lab", pushed_at: "2026-12-06T21:05:00Z", stargazers_count: 0 },
  { name: "network-automation-labs", description: "NetDevOps Labs: OSPF/BGP health check, VLAN provisioning, CIS ACL compliance audit & FortiGate/pfSense backup.", language: "Python", html_url: "https://github.com/TefaMSL/network-automation-labs", pushed_at: "2026-12-06T18:00:00Z", stargazers_count: 0 }
];

let _ghRotationTimer = null;
let _ghRotationOffset = 0;
let _ghRotationPaused = false;

function formatRelativeTime(iso) {
  if (!iso) return "";
  const isAr = (typeof currentLang !== "undefined" && currentLang === "ar");
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return isAr ? `منذ ${mins} د` : `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return isAr ? `منذ ${hrs} س` : `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return isAr ? `منذ ${days} يوم` : `${days}d ago`;
  return new Date(iso).toISOString().slice(0, 10);
}

function renderGitHubRepos(repos, isLive, totalCount) {
  window._lastGhRender = { repos, isLive, total: totalCount };
  const grid = document.getElementById("gh-repo-grid");
  const statusEl = document.getElementById("gh-live-status");
  if (!grid) return;
  const isAr = (typeof currentLang !== "undefined" && currentLang === "ar");

  if (statusEl) {
    if (isAr) {
      statusEl.textContent = isLive
        ? `● مباشر · ${totalCount || repos.length} مستودع عام`
        : `● @TefaMSL · ${repos.length} مختبرات مميزة`;
    } else {
      statusEl.textContent = isLive
        ? `● LIVE · ${totalCount || repos.length} Public Repos`
        : `● @TefaMSL · ${repos.length} Featured Labs`;
    }
  }

  const pool = repos.slice(0, Math.min(repos.length, GH_PRIORITY_REPOS.length));
  const visible = [];
  const count = Math.min(6, pool.length);
  for (let i = 0; i < count; i++) {
    visible.push(pool[(_ghRotationOffset + i) % pool.length]);
  }

  grid.classList.remove("is-rotating");
  grid.innerHTML = visible.map((r, idx) => {
    const lang = r.language || "DevOps";
    const dotColor = GH_LANG_COLORS[lang] || "#00ff9d";
    const desc = (r.description || "Infrastructure & Security Engineering repository.").replace(/</g, "&lt;");
    const updated = formatRelativeTime(r.pushed_at);
    const updLbl = isAr ? `تحديث ${updated}` : `Updated ${updated}`;
    return `
      <a class="gh-card" style="--i:${idx}" href="${r.html_url}" target="_blank" rel="noopener">
        <div>
          <div class="gh-card-top">
            <span class="gh-repo-name">${r.name}</span>
            <span class="gh-repo-arr">↗</span>
          </div>
          <p class="gh-repo-desc">${desc}</p>
        </div>
        <div class="gh-card-meta">
          <span class="gh-lang"><span class="gh-lang-dot" style="background:${dotColor}"></span>${lang}</span>
          <span class="gh-updated">${updLbl}</span>
        </div>
      </a>
    `;
  }).join("");
  if (pool.length > 6 && !_ghRotationTimer) {
    const sec = document.getElementById("gh-live-section");
    if (sec) {
      sec.addEventListener("mouseenter", () => { _ghRotationPaused = true; });
      sec.addEventListener("mouseleave", () => { _ghRotationPaused = false; });
    }
    _ghRotationTimer = setInterval(() => {
      if (_ghRotationPaused || document.hidden) return;
      if (typeof active !== "undefined" && active !== null) return;
      if (typeof currentMode !== "undefined" && currentMode !== "normal") return;
      if (!window._lastGhRender) return;
      const g = document.getElementById("gh-repo-grid");
      if (g) g.classList.add("is-rotating");
      setTimeout(() => {
        _ghRotationOffset = (_ghRotationOffset + 2) % Math.min(window._lastGhRender.repos.length, GH_PRIORITY_REPOS.length);
        renderGitHubRepos(window._lastGhRender.repos, window._lastGhRender.isLive, window._lastGhRender.total);
      }, 280);
    }, 10000);
  }
}

async function loadLiveGitHubRepos() {
  const CACHE_KEY = "msl_gh_repos_v2";
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.ts < 10 * 60 * 1000 && Array.isArray(parsed.repos)) {
        renderGitHubRepos(parsed.repos, true, parsed.total);
        return;
      }
    }
  } catch (_) {}

  try {
    const res = await fetch("https://api.github.com/users/TefaMSL/repos?per_page=30&sort=pushed", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!res.ok) throw new Error("GitHub API " + res.status);
    const all = await res.json();
    const publicRepos = all.filter(r => !r.fork && r.name !== "TefaMSL");
    const prioritized = [
      ...GH_PRIORITY_REPOS.map(n => publicRepos.find(r => r.name === n)).filter(Boolean),
      ...publicRepos.filter(r => !GH_PRIORITY_REPOS.includes(r.name))
    ];
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: prioritized, total: all.length }));
    } catch (_) {}
    renderGitHubRepos(prioritized, true, all.length);
  } catch (_) {
    renderGitHubRepos(GH_FALLBACK_REPOS, false, GH_FALLBACK_REPOS.length);
  }
}

/* 6. Mobile Quick-Jump to Sections Menu Button */
function updateMobMenuJump() {
  const btn = document.getElementById("mob-menu-jump");
  if (!btn) return;
  const isHome = (!active) && (typeof currentMode === "undefined" || currentMode === "normal");
  btn.classList.toggle("mmj-hidden", !isHome);
  if (!isHome) return;

  const home = document.getElementById("pg-home");
  const nav = document.getElementById("nav-cards");
  const txt = document.getElementById("mob-menu-txt");
  const arr = document.getElementById("mob-menu-arr");
  if (!home || !nav || !txt || !arr) return;

  const isAr = (typeof currentLang !== "undefined" && currentLang === "ar");
  const atMenu = home.scrollTop >= (nav.offsetTop - 80);
  if (atMenu) {
    txt.textContent = isAr ? "لأعلى" : "Top";
    arr.textContent = "↑";
  } else {
    txt.textContent = isAr ? "القوائم" : "Menu";
    arr.textContent = "↓";
  }
}

function scrollToMobileMenu() {
  if (typeof currentMode !== "undefined" && currentMode === "cli") setMode("normal");
  if (typeof active !== "undefined" && active) goHome();
  const home = document.getElementById("pg-home");
  const nav = document.getElementById("nav-cards");
  if (!home || !nav) return;

  const targetTop = Math.max(0, nav.offsetTop - 16);
  const atMenu = home.scrollTop >= (nav.offsetTop - 80);
  home.scrollTo({
    top: atMenu ? 0 : targetTop,
    behavior: "smooth"
  });
}

(function initMobMenuJump() {
  const home = document.getElementById("pg-home");
  if (home) home.addEventListener("scroll", updateMobMenuJump, { passive: true });
  window.addEventListener("DOMContentLoaded", updateMobMenuJump);
  updateMobMenuJump();
})();
