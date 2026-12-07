(function () {
  "use strict";
  const C = window.CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  let lang = localStorage.getItem("lang") || "ur";
  const t = (o) => (o == null ? "" : typeof o === "string" ? o : o[lang] != null ? o[lang] : o.ur);
  const ui = (k) => t(C.ui[k]);
  const num = (n) => { const s = String(n); return lang === "ur" ? s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]) : s; };
  const pad = (n) => num(String(n).padStart(2, "0"));

  const wedding = new Date(C.weddingDate).getTime();
  const unlockAt = new Date(C.unlockAt).getTime();
  const preview = /[?&#]preview/.test(location.href);

  let opened = false;           // app has been unlocked & started
  let timers = [];

  /* ------------------------------------------------ language */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    document.title = ui("appTitle");
    $("#langBtn").textContent = ui("lang");
  }
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ur" ? "en" : "ur";
    localStorage.setItem("lang", lang);
    applyLang();
    const y = window.scrollY;
    if (!$("#lock").classList.contains("hidden")) renderLock();
    if (!$("#intro").classList.contains("hidden")) renderIntro();
    if (opened) { renderApp(); window.scrollTo(0, y); }
  });

  /* ------------------------------------------------ lock screen */
  let lockTick;
  function renderLock() {
    const L = $("#lock");
    L.innerHTML = `<div class="heart">💝</div><h1>${t(C.ui.lockTitle)}</h1><p class="sub">${t(C.ui.lockSub)}</p>
      <div class="count"><div><b id="lD">0</b><span>${ui("days")}</span></div><div><b id="lH">0</b><span>${ui("hours")}</span></div>
      <div><b id="lM">0</b><span>${ui("minutes")}</span></div><div><b id="lS">0</b><span>${ui("seconds")}</span></div></div>`;
    const tick = () => {
      let d = unlockAt - Date.now();
      if (d <= 0) { clearInterval(lockTick); showIntro(); return; }
      const s = Math.floor(d / 1000);
      $("#lD").textContent = num(Math.floor(s / 86400));
      $("#lH").textContent = pad(Math.floor((s % 86400) / 3600));
      $("#lM").textContent = pad(Math.floor((s % 3600) / 60));
      $("#lS").textContent = pad(s % 60);
    };
    tick(); clearInterval(lockTick); lockTick = setInterval(tick, 1000);
  }

  /* ------------------------------------------------ intro (tap to begin, enables audio) */
  function showIntro() {
    $("#lock").classList.add("fade");
    setTimeout(() => $("#lock").classList.add("hidden"), 1000);
    $("#intro").classList.remove("hidden");
    renderIntro();
    burst(40);
  }
  function renderIntro() {
    $("#intro").innerHTML = `<div class="heart">❤️</div><h1>${t(C.welcome.title)}</h1><h2>${t(C.herName)}</h2>
      <p class="sub">${esc(t(C.welcome.line))}</p><button class="btn" id="openBtn">${ui("begin")}</button>`;
    $("#openBtn").onclick = startApp;
  }

  function startApp() {
    opened = true;
    localStorage.setItem("opened", "1");
    $("#intro").classList.add("fade");
    setTimeout(() => $("#intro").classList.add("hidden"), 1000);
    $("#app").classList.remove("hidden");
    $("#bar").classList.remove("hidden");
    renderApp();
    burst(60);
    if (C.music) {
      const a = $("#bgm"); a.src = C.music; a.volume = 0.5;
      a.play().then(() => $("#muteBtn").classList.remove("hidden")).catch(() => {});
    }
  }
  $("#muteBtn").addEventListener("click", () => {
    const a = $("#bgm"); a.muted = !a.muted; $("#muteBtn").textContent = a.muted ? "🔇" : "🔊";
  });

  /* ------------------------------------------------ main story */
  function renderApp() {
    timers.forEach(clearInterval); timers = [];
    const app = $("#app");
    const parts = [];

    parts.push(`<section id="s0"><div class="heart reveal">💞</div>
      <h1 class="reveal">${t(C.welcome.title)}</h1><h2 class="reveal">${t(C.herName)}</h2>
      <p class="lead reveal">${esc(t(C.welcome.line))}</p><div class="hint">↓ ${ui("scroll")}</div></section>`);

    parts.push(`<section id="s1"><h2 class="reveal">${ui("counterTitle")}</h2>
      <div class="bignum reveal" id="cYears"></div><div class="reveal" style="color:var(--rose)">${ui("years")}</div>
      <div class="count reveal" id="cBox"></div><p class="note reveal">${esc(t(C.counterNote))}</p></section>`);

    parts.push(`<section id="tlSec"><h2 class="reveal">${ui("timelineTitle")}</h2><div class="tl">` +
      C.timeline.map((x) => `<div class="tl-item reveal"><div class="tl-year">${num(x.year)}</div><h3>${esc(t(x.title))}</h3>
        <p>${esc(t(x.text))}</p>${x.photo ? `<img src="${esc(x.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</div>`).join("") +
      `</div></section>`);

    parts.push(`<section id="rSec"><h2 class="reveal">${ui("reasonsTitle")}</h2>
      <div class="car reveal" id="car">` + C.reasons.map((r, i) =>
        `<div class="rcard"><div class="n">${num(i + 1)}</div><p>${esc(t(r))}</p></div>`).join("") +
      `</div><div class="dots" id="dots">${C.reasons.map(() => "<i></i>").join("")}</div>
      <div class="hint">${ui("swipe")}</div></section>`);

    if (C.voice && C.voice.length) {
      parts.push(`<section id="vSec"><h2 class="reveal">${ui("voiceTitle")}</h2><p class="note reveal">${ui("voiceSub")}</p><div class="reveal">` +
        C.voice.map((v, i) => `<div class="vn" data-i="${i}"><button type="button">▶</button><div style="flex:1"><div>${esc(t(v.title))}</div><div class="bar"><i></i></div></div></div>`).join("") +
        `</div></section>`);
    }

    parts.push(`<section id="lSec"><h2 class="reveal">${ui("lettersTitle")}</h2><p class="note reveal">${ui("lettersSub")}</p><div class="reveal">` +
      C.letters.map((l) => `<div class="env"><button type="button"><span style="font-size:1.6rem">${l.icon}</span>${esc(t(l.label))}</button>
        <div class="body"><p>${esc(t(l.text))}</p></div></div>`).join("") + `</div></section>`);

    parts.push(`<section id="vrSec"><h2 class="reveal">${ui("verseTitle")}</h2><div class="verse reveal">${esc(t(C.verse))}</div>
      <p class="note reveal">${esc(t(C.verse.credit))}</p></section>`);

    parts.push(`<section id="fSec"><div class="heart reveal">🎁</div><h2 class="reveal">${ui("finalTitle")}</h2>
      <button class="btn reveal" id="finalBtn">${ui("finalBtn")}</button><div id="finalOut"></div></section>`);

    app.innerHTML = parts.join("");
    applyLang();
    setupCounter(); setupReasons(); setupVoice(); setupLetters(); setupFinal(); setupReveal();
  }

  function setupCounter() {
    const draw = () => {
      const now = new Date(), w = new Date(wedding);
      let y = now.getFullYear() - w.getFullYear();
      const anniv = new Date(w); anniv.setFullYear(w.getFullYear() + y);
      if (anniv > now) y--;
      const s = Math.max(0, Math.floor((now - wedding) / 1000));
      $("#cYears").textContent = num(Math.max(y, 0));
      $("#cBox").innerHTML =
        `<div><b>${num(Math.floor(s / 86400))}</b><span>${ui("days")}</span></div><div><b>${pad(Math.floor((s % 86400) / 3600))}</b><span>${ui("hours")}</span></div>` +
        `<div><b>${pad(Math.floor((s % 3600) / 60))}</b><span>${ui("minutes")}</span></div><div><b>${pad(s % 60)}</b><span>${ui("seconds")}</span></div>`;
    };
    draw(); timers.push(setInterval(draw, 1000));
  }

  function setupReasons() {
    const car = $("#car"), dots = [...$("#dots").children];
    const mark = () => {
      const cards = [...car.children], mid = car.getBoundingClientRect().left + car.clientWidth / 2;
      let best = 0, bd = 1e9;
      cards.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      dots.forEach((d, i) => d.classList.toggle("on", i === best));
    };
    car.addEventListener("scroll", mark, { passive: true }); mark();
  }

  function setupVoice() {
    const rows = [...document.querySelectorAll(".vn")]; if (!rows.length) return;
    let cur = null;
    rows.forEach((row) => {
      const v = C.voice[+row.dataset.i], btn = $("button", row), bar = $(".bar i", row);
      const a = new Audio(v.file);
      a.addEventListener("timeupdate", () => { bar.style.width = (a.currentTime / (a.duration || 1)) * 100 + "%"; });
      a.addEventListener("ended", () => { btn.textContent = "▶"; bar.style.width = "0"; });
      btn.onclick = () => {
        if (cur && cur !== a) { cur.pause(); rows.forEach((r) => ($("button", r).textContent = "▶")); }
        if (a.paused) { a.play(); btn.textContent = "⏸"; cur = a; const m = $("#bgm"); if (m && !m.paused) m.volume = 0.12; }
        else { a.pause(); btn.textContent = "▶"; }
      };
      a.addEventListener("pause", () => { const m = $("#bgm"); if (m) m.volume = 0.5; });
    });
  }

  function setupLetters() {
    document.querySelectorAll(".env>button").forEach((b) => b.addEventListener("click", () => b.parentElement.classList.toggle("open")));
  }

  function setupFinal() {
    $("#finalBtn").onclick = () => {
      $("#finalBtn").classList.add("hidden");
      $("#finalOut").innerHTML = `<div class="final-msg"><h2>${esc(t(C.final.title))}</h2><p>${esc(t(C.final.text))}</p>
        <div class="sign">${esc(t(C.hisName))} ❤️</div></div>`;
      burst(120);
      $("#finalOut").scrollIntoView({ behavior: "smooth", block: "center" });
    };
  }

  function setupReveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  }

  /* ------------------------------------------------ floating hearts / confetti canvas */
  const cv = $("#fx"), cx = cv.getContext("2d"); let W, H, P = [];
  const sizeCv = () => { const r = devicePixelRatio || 1; W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; };
  addEventListener("resize", sizeCv); sizeCv();
  const COLORS = ["#f6dca8", "#e9a18f", "#ff8fa3", "#fbefe3"];
  const spawn = (burstMode) => {
    const r = devicePixelRatio || 1;
    P.push(burstMode
      ? { x: W / 2, y: H * 0.6, vx: (Math.random() - 0.5) * 14 * r, vy: (-Math.random() * 14 - 4) * r, s: (8 + Math.random() * 14) * r, a: 1, g: 0.25 * r, c: COLORS[(Math.random() * 4) | 0], h: 1 }
      : { x: Math.random() * W, y: H + 20, vx: (Math.random() - 0.5) * 0.6 * r, vy: -(0.5 + Math.random() * 1.1) * r, s: (6 + Math.random() * 10) * r, a: 0.35 + Math.random() * 0.4, g: 0, c: COLORS[(Math.random() * 4) | 0], h: 1 });
  };
  const burst = (n) => { for (let i = 0; i < n; i++) spawn(true); };
  function heart(x, y, s, c, a) {
    cx.save(); cx.globalAlpha = a; cx.fillStyle = c; cx.translate(x, y); cx.scale(s / 16, s / 16);
    cx.beginPath(); cx.moveTo(0, 6); cx.bezierCurveTo(-14, -4, -8, -14, 0, -7); cx.bezierCurveTo(8, -14, 14, -4, 0, 6); cx.fill(); cx.restore();
  }
  let last = 0;
  (function loop(ts) {
    cx.clearRect(0, 0, W, H);
    if (ts - last > 700 && P.length < 70) { spawn(false); last = ts; }
    P = P.filter((p) => p.a > 0.02 && p.y > -40 && p.y < H + 60);
    P.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += p.g; if (p.g) p.a -= 0.006; heart(p.x, p.y, p.s, p.c, p.a); });
    requestAnimationFrame(loop);
  })(0);

  /* ------------------------------------------------ boot */
  applyLang();
  if (preview || Date.now() >= unlockAt) {
    if (preview || !localStorage.getItem("opened")) { $("#lock").classList.add("hidden"); $("#intro").classList.remove("hidden"); renderIntro(); }
    else { $("#lock").classList.add("hidden"); startApp(); }   // came back later: skip straight in
  } else renderLock();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
