(function () {
  const site = window.SITE || {};
  const years = window.YEARS || [];
  const CURRENT_YEAR = 2026;
  const WORLDS = {
    past: { n: 1, name: "THE PAST" },
    present: { n: 2, name: "THE PRESENT" },
    near: { n: 3, name: "NEAR FUTURE" },
    long: { n: 4, name: "LONG-RANGE" }
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const val = (v) => (v ? esc(v) : '<span class="pending">To be added</span>');
  const status = (y) => (y.year < CURRENT_YEAR ? "cleared" : y.year === CURRENT_YEAR ? "current" : "upcoming");
  const statusText = { cleared: "★ CLEARED", current: "► YOU ARE HERE", upcoming: "? UPCOMING" };

  /* ---------------- SOUND (tiny 8-bit beeps) ---------------- */
  let audio = null;
  let soundOn = true;
  function beep(notes) {
    if (!soundOn) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      let t = audio.currentTime;
      notes.forEach(([freq, dur]) => {
        const o = audio.createOscillator();
        const g = audio.createGain();
        o.type = "square";
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.05, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g).connect(audio.destination);
        o.start(t);
        o.stop(t + dur);
        t += dur;
      });
    } catch (e) { /* sound is optional */ }
  }
  const SFX = {
    step: () => beep([[330, 0.05]]),
    open: () => beep([[523, 0.07], [659, 0.07], [784, 0.1]]),
    coin: () => beep([[988, 0.06], [1319, 0.18]]),
    jump: () => beep([[294, 0.04], [440, 0.06], [587, 0.05]]),
    stomp: () => beep([[196, 0.05], [131, 0.09]]),
    start: () => beep([[392, 0.1], [523, 0.1], [659, 0.1], [784, 0.2]]),
    clear: () => beep([[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.12], [784, 0.12], [1047, 0.3]])
  };

  /* ---------------- MY BUDDY (pixel me, ported from my study-pack buddy) ---------------- */
  const P = { skin:'#7a4520', skinL:'#9a5a2c', skinD:'#5a3216', hair:'#151033', hairL:'#3b2f8f', band:'#ff4d8d', bandD:'#c2185b',
    gi:'#00b8d4', giL:'#5ff2ff', giD:'#00728a', belt:'#ffd23f', beltD:'#c99a00', pants:'#2b1f7a', pantsD:'#1c1452',
    boot:'#0b0820', bootL:'#2e2a5c', wrist:'#ffffff', eye:'#ffffff', pupil:'#07051a', mouth:'#3a0d1a' };
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };
  const SB = document.createElement('canvas'); SB.width = 40; SB.height = 44; const sx = SB.getContext('2d');
  const SS = document.createElement('canvas'); SS.width = 40; SS.height = 44; const ssx = SS.getContext('2d');

  function paintBuddy(st, f) {
    const c = sx; c.clearRect(0, 0, 40, 44);
    const ox = 4, oy = 2 + (st.y || 0), L = st.legs || 'stand';
    if (L === 'jump') { R(c,ox+10,oy+28,5,6,P.pantsD);R(c,ox+17,oy+28,5,6,P.pants);R(c,ox+9,oy+33,6,3,P.boot);R(c,ox+17,oy+33,6,3,P.boot); }
    else if (L === 'squash') { R(c,ox+10,oy+31,5,5,P.pantsD);R(c,ox+17,oy+31,5,5,P.pants);R(c,ox+8,oy+36,7,3,P.boot);R(c,ox+17,oy+36,7,3,P.boot); }
    else if (L === 'stepL') { R(c,ox+10,oy+28,4,8,P.pantsD);R(c,ox+17,oy+28,4,9,P.pants);R(c,ox+8,oy+35,6,3,P.boot);R(c,ox+17,oy+36,5,3,P.boot); }
    else if (L === 'stepR') { R(c,ox+11,oy+28,4,9,P.pantsD);R(c,ox+18,oy+28,4,8,P.pants);R(c,ox+10,oy+36,5,3,P.boot);R(c,ox+18,oy+35,6,3,P.boot); }
    else { R(c,ox+11,oy+28,4,9,P.pantsD);R(c,ox+17,oy+28,4,9,P.pants);R(c,ox+20,oy+28,1,9,P.pantsD);R(c,ox+10,oy+36,5,3,P.boot);R(c,ox+17,oy+36,5,3,P.boot);R(c,ox+17,oy+36,5,1,P.bootL);R(c,ox+10,oy+36,5,1,P.bootL); }
    const sq = L === 'squash' ? 3 : 0, ty = oy + 18 + sq;
    // torso (gi) + V collar + belt
    R(c,ox+9,ty,14,11,P.gi);R(c,ox+9,ty,2,11,P.giD);R(c,ox+21,ty,2,11,P.giL);
    R(c,ox+14,ty,4,1,P.skinD);R(c,ox+15,ty+1,2,3,P.skinD);R(c,ox+13,ty,1,4,P.giD);R(c,ox+18,ty,1,4,P.giD);
    R(c,ox+9,ty+8,14,2,P.belt);R(c,ox+9,ty+9,14,1,P.beltD);R(c,ox+15,ty+8,2,2,P.beltD);R(c,ox+14,ty+10,1,3,P.belt);R(c,ox+17,ty+10,1,3,P.belt);
    // head
    const hx = ox + 11, hy = oy + 7 + sq;
    R(c,hx,hy,10,10,P.skin);R(c,hx,hy+7,10,3,P.skinL);R(c,hx-1,hy+4,1,3,P.skin);R(c,hx+10,hy+4,1,3,P.skin);
    const E = st.eyes || 'open', blink = E === 'open' && f % 150 < 5;
    if (blink) { R(c,hx+2,hy+5,3,1,P.pupil);R(c,hx+6,hy+5,3,1,P.pupil); }
    else if (E === 'happy') { [hx+2,hx+6].forEach(x=>{R(c,x,hy+5,1,1,P.pupil);R(c,x+1,hy+4,1,1,P.pupil);R(c,x+2,hy+5,1,1,P.pupil);}); }
    else { [hx+2,hx+6].forEach(x=>{R(c,x,hy+4,2,3,P.eye);R(c,x+1,hy+5,1,2,P.pupil);}); }
    R(c,hx+2,hy+3,3,1,P.hair);R(c,hx+6,hy+3,3,1,P.hair);
    if ((st.mouth || 'smile') === 'grin') { R(c,hx+3,hy+7,5,2,P.mouth);R(c,hx+3,hy+7,5,1,'#fff'); }
    else { R(c,hx+4,hy+8,3,1,P.mouth);R(c,hx+3,hy+7,1,1,P.mouth);R(c,hx+7,hy+7,1,1,P.mouth); }
    // hair + headband with waving tails
    R(c,hx-1,hy-3,12,5,P.hair);R(c,hx-2,hy-1,2,6,P.hair);R(c,hx+10,hy-1,2,5,P.hair);
    R(c,hx,hy-5,3,2,P.hair);R(c,hx+4,hy-6,3,3,P.hair);R(c,hx+8,hy-5,3,2,P.hair);R(c,hx-2,hy-4,2,2,P.hair);R(c,hx+11,hy-3,2,2,P.hair);
    R(c,hx+4,hy-5,2,1,P.hairL);R(c,hx+1,hy-2,3,1,P.hairL);R(c,hx+7,hy-2,2,1,P.hairL);
    R(c,hx-1,hy+1,12,2,P.band);R(c,hx-1,hy+2,12,1,P.bandD);
    const wv = Math.round(Math.sin(f / 6) * 1.5) + (st.band || 0);
    R(c,hx+11,hy+2+wv,3,2,P.band);R(c,hx+13,hy+3-wv,3,2,P.band);R(c,hx+15,hy+4+wv,2,1,P.bandD);
    // arms
    const A = st.arms || 'down', ay = ty;
    const fist = (x,y)=>{R(c,x,y,3,3,P.skin);R(c,x,y+2,3,1,P.skinD)};
    const hand = (x,y)=>{R(c,x,y,4,4,P.skin);R(c,x+1,y-1,1,1,P.skin);R(c,x+3,y-1,1,1,P.skin);R(c,x,y+3,4,1,P.skinD)};
    const sleeve = (x,y,w,h,dark)=>R(c,x,y,w,h,dark?P.giD:P.gi);
    if (A === 'wave') { sleeve(ox+6,ay+1,3,8,1);fist(ox+6,ay+9);const w=Math.floor(f/7)%2;sleeve(ox+23,ay-7,3,9);R(c,ox+23,ay-8,3,1,P.wrist);hand(ox+23+w,ay-12); }
    else if (A === 'cheer') { sleeve(ox+5,ay-8,3,10,1);R(c,ox+5,ay-9,3,1,P.wrist);fist(ox+5,ay-12);sleeve(ox+24,ay-8,3,10);R(c,ox+24,ay-9,3,1,P.wrist);fist(ox+24,ay-12); }
    else if (A === 'swing') { const k=(f%2)?1:-1; sleeve(ox+6,ay+1+k,3,8,1);fist(ox+6,ay+9+k);sleeve(ox+23,ay+1-k,3,8);fist(ox+23,ay+9-k); }
    else { sleeve(ox+6,ay+1,3,8,1);R(c,ox+6,ay+8,3,1,P.wrist);fist(ox+6,ay+9);sleeve(ox+23,ay+1,3,8);R(c,ox+23,ay+8,3,1,P.wrist);fist(ox+23,ay+9); }
  }
  // draw buddy with a dark pixel outline onto any canvas (scaled to fit)
  function drawBuddy(canvas, st, f) {
    paintBuddy(st, f);
    ssx.clearRect(0,0,40,44); ssx.drawImage(SB,0,0); ssx.globalCompositeOperation='source-in'; ssx.fillStyle='#07051a'; ssx.fillRect(0,0,40,44); ssx.globalCompositeOperation='source-over';
    const d = canvas.getContext('2d'); d.imageSmoothingEnabled = false; d.clearRect(0,0,canvas.width,canvas.height);
    const k = Math.floor(Math.min(canvas.width / 40, canvas.height / 44));
    const x = Math.floor((canvas.width - 40*k) / 2), y = canvas.height - 44*k;
    [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dx,dy]) => d.drawImage(SS, x+dx*k, y+dy*k, 40*k, 44*k));
    d.drawImage(SB, x, y, 40*k, 44*k);
  }
  // poses used by the game
  const POSE = {
    idle: (f) => ((f % 220) < 60 ? { arms:'wave', mouth:'grin' } : { arms:'down', y:(Math.floor(f/16)%2) }),
    walk: (f) => ({ arms:'swing', legs: (f % 2) ? 'stepL' : 'stepR', y: (f % 2) ? -1 : 0, band: 1 }),
    jump: (f) => ({ arms:'cheer', legs:'jump', mouth:'grin', band: 2 }),
    land: () => ({ arms:'down', legs:'squash', mouth:'grin', eyes:'happy' }),
    cheer: (f) => { const up = Math.sin(((f % 20) / 20) * Math.PI); return { arms:'cheer', legs: up > .15 ? 'jump' : 'squash', y: -Math.round(up*6), mouth:'grin', eyes:'happy' }; }
  };
  function drawSprite(canvas, frame, pose) { drawBuddy(canvas, POSE[pose || 'idle'](frame), frame); }

  /* ---------------- HUD ---------------- */
  const hud = document.querySelector(".hud");
  const fortCell = document.createElement("div");
  fortCell.className = "hud-cell";
  fortCell.innerHTML = '<span class="hud-label">FORTUNES</span><span id="hud-fortunes">0/' + years.length + "</span>";
  hud.insertBefore(fortCell, hud.querySelector(".hud-buttons"));
  const soundBtn = document.createElement("button");
  soundBtn.className = "pbtn small";
  soundBtn.textContent = "🔊";
  soundBtn.title = "Sound on/off";
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? "🔊" : "🔇";
  });
  hud.querySelector(".hud-buttons").appendChild(soundBtn);
  const styleBtn = document.createElement("button");
  styleBtn.className = "pbtn small";
  styleBtn.title = "Switch picture style";
  const styleLabel = () => { const t = "🖼 " + (imageStyle === "toy" ? "3D" : imageStyle === "pixel" ? "PIXEL" : "PHOTO"); styleBtn.textContent = t; $("level-style").textContent = t; };
  const toggleStyle = (e) => {
    e.stopPropagation();
    imageStyle = imageStyle === "toy" ? "pixel" : imageStyle === "pixel" ? "photo" : "toy";
    styleLabel();
    if (!$("level-modal").hidden) { const keep = $("level-body").scrollTop; openLevel(openIdx); $("level-body").scrollTop = keep; }
  };
  styleBtn.addEventListener("click", toggleStyle);
  $("level-style").addEventListener("click", toggleStyle);
  hud.querySelector(".hud-buttons").insertBefore(styleBtn, soundBtn);

  $("hud-player").textContent = (site.name || "PLAYER").toUpperCase();
  $("title-name").textContent = (site.name || "PLAYER").toUpperCase();
  $("footer-name").textContent = site.name || "";
  $("footer-cohort").textContent = site.cohort || "";

  const revealed = new Set();
  function updateFortunes() {
    $("hud-fortunes").textContent = revealed.size + "/" + years.length;
  }
  function coinPop(el, text) {
    const r = el.getBoundingClientRect();
    const c = document.createElement("div");
    c.className = "coin-pop";
    c.textContent = text;
    c.style.left = r.left + r.width / 2 - 40 + "px";
    c.style.top = r.top - 10 + "px";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 900);
  }

  /* ---------------- SIDE-SCROLL WORLD (treadmill camera) ---------------- */
  const GROUND = 96, SEG = 440, START_X = 200, FIRST_X = 600, BUDDY_H = 92, BOX_GAP = 58;
  const track = $("track"), buddy = $("hero"), far = $("layer-far"), mid = $("layer-mid");
  const ENEMY_COLORS = { past: ["#2ecc71", "#1e8449"], present: ["#a66cff", "#6c3fc4"], near: ["#ff9f1c", "#b35c00"], long: ["#ff4d6d", "#a4133c"] };
  const n = years.length;
  // alternate: even years = jump ON something (crate first, then enemies), odd years = head-bump an item box
  const stations = years.map((y, i) => ({ i, x: FIRST_X + i * SEG, kind: i === 0 ? "crate" : i % 2 === 0 ? "enemy" : "box", surface: i === 0 ? 72 : 0 }));
  const DOOR_X = FIRST_X + n * SEG + 160;
  const TRACK_W = DOOR_X + 1000;
  track.style.width = TRACK_W + "px";
  far.style.width = TRACK_W + "px";
  mid.style.width = TRACK_W + "px";

  const BUG = [
    "...A........A...",
    "....A......A....",
    "..BBBBBBBBBBBB..",
    ".BBDBBBBBBBBDBB.",
    ".BWKBBBBBBBBWKB.",
    "BBBBBBBBBBBBBBBB",
    "BDBBDBBDBBDBBDBB",
    "BBBBBBBBBBBBBBBB",
    ".BBBBBBBBBBBBBB.",
    "..L..L....L..L..",
    ".L..L......L..L.",
    "................"
  ];
  function drawBug(cv, colors) {
    const c = cv.getContext("2d"), k = 4;
    const col = { A: "#1b1b1b", B: colors[0], D: colors[1], W: "#fff", K: "#000", L: "#1b1b1b" };
    BUG.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") { c.fillStyle = col[ch]; c.fillRect(x * k, y * k, k, k); } }));
  }

  // build scenery
  let html = `<div class="ground-strip"></div><div class="sign start-sign" style="left:${START_X - 150}px"><b>START</b><span>→ to jump</span></div>`;
  let lastWorld = null;
  stations.forEach((st, i) => {
    const y = years[i];
    if (y.section !== lastWorld) {
      lastWorld = y.section;
      html += `<div class="world-banner" style="left:${st.x - 240}px">WORLD ${WORLDS[y.section].n} · ${WORLDS[y.section].name}</div>`;
    }
    html += `<div class="sign" style="left:${st.x - 200}px"><b>${y.year}</b><span>${esc((y.title || "").replace(/^The Year of the /i, ""))}</span></div>`;
    if (st.kind === "crate") html += `<div class="crate" id="obj-${i}" style="left:${st.x - 36}px;bottom:${GROUND}px"></div>`;
    else if (st.kind === "enemy") html += `<canvas class="enemy" id="obj-${i}" width="64" height="48" style="left:${st.x - 32}px;bottom:${GROUND}px"></canvas>`;
    else html += `<div class="qbox" id="obj-${i}" style="left:${st.x - 32}px;bottom:${GROUND + BUDDY_H + BOX_GAP}px"><span>馬</span></div>`;
  });
  html += `<div class="door-building" style="left:${DOOR_X - 120}px"><div class="db-sign">THE OPEN DOOR</div><div class="db-door"></div></div>`;
  track.insertAdjacentHTML("afterbegin", html);
  stations.forEach((st, i) => { if (st.kind === "enemy") drawBug($("obj-" + i), ENEMY_COLORS[years[i].section]); });

  // parallax layers
  let farHTML = "", midHTML = "";
  for (let x = 80; x < TRACK_W; x += 420) farHTML += `<div class="cloud" style="left:${x}px;top:${110 + ((x / 420) % 3) * 60}px"></div>`;
  for (let x = 0; x < TRACK_W; x += 520) midHTML += `<div class="hill ${((x / 520) % 2) ? "h2" : "h1"}" style="left:${x}px"></div>`;
  far.innerHTML = farHTML;
  mid.innerHTML = midHTML;

  // buddy position + camera
  let bx = START_X, by = 0, busy = false, pos = -1; // pos: index of the last year revealed (-1 = start, n = finished)
  function setBuddy(x, y) {
    bx = x; by = y;
    buddy.style.left = x - 42 + "px";
    buddy.style.bottom = GROUND + y + "px";
    const maxCam = Math.max(0, TRACK_W - innerWidth);
    const cam = Math.min(maxCam, Math.max(0, x - innerWidth * 0.32));
    track.style.transform = `translateX(${-cam}px)`;
    far.style.transform = `translateX(${-cam * 0.15}px)`;
    mid.style.transform = `translateX(${-cam * 0.45}px)`;
  }
  function hudFor(i) {
    const y = years[Math.max(0, Math.min(n - 1, i))];
    $("hud-world").textContent = WORLDS[y.section].n;
    $("hud-year").textContent = y.year;
  }

  // jump tween: parabola from (x0,y0) to (x1,y1)
  function arc(x1, y1, peak, dur, pose, onPeak, onDone) {
    busy = true;
    const x0 = bx, y0 = by, t0 = performance.now();
    let f = 0, peaked = false;
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur);
      setBuddy(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p + peak * 4 * p * (1 - p));
      drawSprite(buddy, ++f, pose);
      if (!peaked && p >= 0.5) { peaked = true; onPeak && onPeak(); }
      if (p < 1) requestAnimationFrame(step);
      else {
        setBuddy(x1, y1);
        drawSprite(buddy, 0, "land");
        setTimeout(() => { busy = false; onDone && onDone(); }, 110);
      }
    })(t0);
  }
  function walk(x1, onDone) {
    busy = true;
    const x0 = bx, dur = Math.abs(x1 - x0) * 1.5, t0 = performance.now();
    let f = 0;
    const timer = setInterval(() => { drawSprite(buddy, ++f, "walk"); if (f % 2) SFX.step(); }, 110);
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur);
      setBuddy(x0 + (x1 - x0) * p, 0);
      if (p < 1) requestAnimationFrame(step);
      else { clearInterval(timer); busy = false; onDone && onDone(); }
    })(t0);
  }

  // big year that pops out of whatever he hit
  function yearPop(el, year) {
    const r = el.getBoundingClientRect();
    const d = document.createElement("div");
    d.className = "year-pop";
    d.textContent = year;
    d.style.left = r.left + r.width / 2 + "px";
    d.style.top = r.top - 20 + "px";
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1100);
  }
  function reveal(i) {
    pos = i;
    hudFor(i);
    yearPop($("obj-" + i), years[i].year);
    setTimeout(() => openLevel(i), 650);
  }
  // hop down if standing on the crate, then walk on the ground to x
  function groundTo(x, then) {
    const go = () => (Math.abs(bx - x) < 4 ? then() : walk(x, then));
    if (by > 0) arc(bx + 70, 0, 50, 380, "jump", null, go);
    else go();
  }
  // STOMP station: jump onto the crate / enemy -> year appears
  function stompAt(i, quiet) {
    const st = stations[i], obj = $("obj-" + i);
    SFX.jump();
    arc(st.x, st.surface, 150 + Math.abs(st.surface - by) / 2, 700, "jump", null, () => {
      if (st.kind === "enemy" && !obj.classList.contains("squished")) { obj.classList.add("squished"); SFX.stomp(); }
      else if (st.kind === "crate") SFX.stomp();
      if (quiet) { pos = i; hudFor(i); quiet(); } else reveal(i);
    });
  }
  // BOX station: walk up under the box, jump, hit it with his head -> year appears
  function bumpAt(i, quiet) {
    const st = stations[i], box = $("obj-" + i);
    groundTo(st.x, () => {
      SFX.jump();
      arc(st.x, 0, BOX_GAP + 4, 420, "jump", () => {
        box.classList.remove("hit"); void box.offsetWidth; box.classList.add("hit");
        if (!box.classList.contains("used")) { box.classList.add("used"); SFX.coin(); } else SFX.step();
      }, () => { if (quiet) { pos = i; hudFor(i); quiet(); } else reveal(i); });
    });
  }
  function goTo(i, quiet) { stations[i].kind === "box" ? bumpAt(i, quiet) : stompAt(i, quiet); }
  function finish() {
    groundTo(stations[n - 1].x + 120, () => walk(DOOR_X, () => {
      buddy.classList.add("entering");
      SFX.clear();
      setTimeout(() => { buddy.classList.remove("entering"); pos = n; showClear(); }, 700);
    }));
  }

  function next() {
    if (busy || anyOverlay() || pos >= n) return;
    const i = pos + 1;
    if (i >= n) return finish();
    goTo(i);
  }
  function prev() {
    if (busy || anyOverlay() || pos < 0) return;
    const i = pos >= n ? n - 1 : pos - 1;
    if (i < 0) { SFX.jump(); return arc(START_X, 0, 150, 650, "jump", null, () => { pos = -1; hudFor(0); }); }
    const st = stations[i];
    SFX.jump();
    arc(st.x, st.surface, 150, 650, "jump", null, () => { pos = i; hudFor(i); });
  }

  // idle animation
  let hf = 0;
  setInterval(() => { if (!busy) drawSprite(buddy, ++hf, "idle"); }, 60);
  addEventListener("resize", () => setBuddy(bx, by));
  setBuddy(START_X, 0);

  // on-screen controls + click/tap anywhere + swipe
  $("btn-left").addEventListener("click", (e) => { e.stopPropagation(); prev(); });
  $("btn-right").addEventListener("click", (e) => { e.stopPropagation(); next(); });
  // keep keyboard focus inside the game (needed when it runs inside a frame)
  const grabFocus = () => { try { window.focus(); } catch (e) {} };
  grabFocus();
  document.addEventListener("pointerdown", grabFocus, true);
  // click/tap the world: right side = jump forward, left side = back
  $("world").addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    if (e.clientX > innerWidth * 0.35) next(); else prev();
  });
  let tx = null;
  $("world").addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  $("world").addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (dx < -40) next(); else if (dx > 40) prev();
  });

  /* ---------------- LEVEL CONTENT ---------------- */
  let imageStyle = site.imageStyle || "toy";
  const imgFor = (y) => imageStyle === "toy" ? `images/toy/${y.year}.jpg` : imageStyle === "pixel" ? `images/pixel/${y.year}.png` : (y.image || `images/toy/${y.year}.jpg`);
  styleLabel();

  function levelHTML(y, i, opts = {}) {
    const st = status(y);
    const w = WORLDS[y.section];
    const fortune = opts.revealAll
      ? `<div class="scroll-paper"><span class="tag">FORTUNE</span>${val(y.fortune)}</div>`
      : `<button class="fortune-block" data-i="${i}">? FORTUNE BLOCK — TAP TO REVEAL</button>
         <div class="scroll-paper" data-fortune="${i}" hidden><span class="tag">FORTUNE</span><span class="typed"></span></div>`;

    const tuesday = y.tuesday
      ? `<div class="item"><span class="icon">⏰</span><div><span class="sec-label">A TUESDAY IN ${y.year}</span><p>${esc(y.tuesday)}</p></div></div>`
      : "";
    const dish = y.dish
      ? `<div class="item"><span class="icon">🍲</span><div><span class="sec-label">POWER-UP · FAVORITE DISH</span><strong>${esc(y.dish.name)}</strong>${y.dish.photo ? `<img class="dish-photo" src="${esc(y.dish.photo)}" alt="${esc(y.dish.name)}" onerror="this.remove()" />` : ""}<p>${esc(y.dish.story)}</p></div></div>`
      : "";
    const qa = y.qa
      ? `<details class="qa"${opts.revealAll ? " open" : ""}><summary>▶ STAGE NOTES · REFLECTION Q&amp;A</summary><dl>${y.qa
          .map(([q, a]) => `<dt>${esc(q)}</dt><dd>${val(a)}</dd>`)
          .join("")}</dl></details>`
      : "";

    return `
      <div class="lv-head">
        <span class="badge">LEVEL ${w.n}-${i + 1}</span>
        <span class="badge">WORLD ${w.n} · ${w.name}</span>
        <span class="badge ${st}">${statusText[st]}</span>
      </div>
      <div class="lv-year">${y.year}</div>
      <h2 class="lv-title">${y.title ? esc(y.title) : "The Year of the ____"}</h2>
      <div class="lv-grid">
        <figure class="photo">
          <img src="${esc(imgFor(y))}" alt="${y.year}" onerror="this.parentElement.classList.add('empty'); this.remove();" />
          <div class="ph">INSERT PHOTO<br />${esc(imgFor(y))}</div>
        </figure>
        <div>
          ${fortune}
          <span class="sec-label">STORY · REFLECTION</span>
          <p class="story">${val(y.reflection)}</p>
          ${tuesday}
          ${dish}
          ${qa}
        </div>
      </div>`;
  }

  function typeOut(el, text) {
    el.textContent = "";
    el.classList.remove("done");
    let k = 0;
    const timer = setInterval(() => {
      el.textContent = text.slice(0, ++k);
      if (k >= text.length) { clearInterval(timer); el.classList.add("done"); }
    }, 18);
  }

  function bindFortune(container) {
    container.querySelectorAll(".fortune-block").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = +btn.dataset.i;
        const y = years[i];
        btn.classList.add("bump");
        SFX.coin();
        coinPop(btn, "+1 FORTUNE");
        setTimeout(() => {
          btn.hidden = true;
          const paper = container.querySelector(`[data-fortune="${i}"]`);
          paper.hidden = false;
          typeOut(paper.querySelector(".typed"), y.fortune || "To be added");
        }, 220);
        if (!revealed.has(i)) {
          revealed.add(i);
          updateFortunes();

        }
      });
    });
  }

  /* ---------------- MODALS ---------------- */
  function show(id) { $(id).hidden = false; }
  function hide(id) { $(id).hidden = true; }
  function anyOverlay() {
    return [...document.querySelectorAll(".modal")].some((m) => !m.hidden) || !$("clear-screen").hidden || !$("title-screen").hidden;
  }
  let openIdx = 0;
  function openLevel(i) {
    openIdx = i;
    const body = $("level-body");
    body.innerHTML = levelHTML(years[i], i);
    body.scrollTop = 0;
    bindFortune(body);
    $("level-count").textContent = `${i + 1} / ${n}`;
    $("level-prev").disabled = i === 0;
    $("level-next").textContent = i === n - 1 ? "FINISH ★" : "NEXT ▶";
    show("level-modal");
    SFX.open();
  }
  $("level-next").addEventListener("click", () => {
    hide("level-modal");
    pos = openIdx;
    next();
  });
  $("level-prev").addEventListener("click", () => {
    const i = openIdx;
    if (i === 0) return;
    hide("level-modal");
    const st = stations[i - 1];
    SFX.jump();
    arc(st.x, st.surface, 150, 650, "jump", null, () => { pos = i - 1; hudFor(i - 1); openLevel(i - 1); });
  });
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => (b.closest(".modal").hidden = true)));
  document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; }));

  /* ---------------- STATS (TIGER) ---------------- */
  $("btn-tiger").addEventListener("click", () => {
    const t = site.tiger || {};
    $("tiger-body").innerHTML = `
      <div class="stats-head">
        <canvas id="stats-hero" width="96" height="106"></canvas>
        <div>
          <h2>PLAYER 1: ${esc((site.name || "").toUpperCase())}</h2>
          <p>CLASS: EARTH TIGER 虎 · BORN ${esc(t.myYear || "")}<br />RIDING THE YEAR OF THE FIRE HORSE 馬</p>
        </div>
      </div>
      <div class="block"><span class="sec-label">MY TRAITS</span>
        <div class="chips">${(t.myTraits || []).map((x) => `<span class="chip mine">${esc(x)}</span>`).join("")}</div>
        <p class="story">${val(t.personal)}</p></div>
      <div class="block"><span class="sec-label">TIGER CLASS TRAITS</span>
        <div class="chips">${(t.traits || []).map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        <p class="story">${esc(t.challenges || "")}</p></div>
      <div class="block"><span class="sec-label">TIGER × HORSE · CO-OP BONUS</span><p class="story">${esc(t.horseLink || "")}</p></div>
      <div class="block"><span class="sec-label">TIGER YEARS</span>
        <div class="tiger-years">${(t.years || []).map(([y, e]) => `<div class="${y === t.myYear ? "mine" : ""}"><b>${esc(y)}</b>${esc(e)}${y === t.myYear ? "<br>← ME" : ""}</div>`).join("")}</div>
        <p class="small-note">${esc(t.yearsNote || "")} ${esc(t.lucky || "")}</p></div>`;
    let sf = 0; const sh = $("stats-hero"); const sTimer = setInterval(() => { if ($("tiger-modal").hidden) clearInterval(sTimer); else drawSprite(sh, ++sf, "idle"); }, 60);
    show("tiger-modal");
    SFX.open();
  });

  /* ---------------- READ ALL ---------------- */
  $("btn-scroll").addEventListener("click", () => {
    $("scroll-body").innerHTML =
      `<h2 class="all-title">📜 ALL LEVELS · THE YEAR OF THE HORSE</h2>` +
      years.map((y, i) => `<section class="all-level">${levelHTML(y, i, { revealAll: true })}</section>`).join("") +
      `<section class="all-level"><span class="sec-label">CLOSING · A FORTUNE TO MYSELF</span><div class="scroll-paper">${val(site.closingFortune)}</div></section>`;
    $("scroll-body").scrollTop = 0;
    show("scroll-modal");
  });

  /* ---------------- GAME CLEAR ---------------- */
  function showClear() {
    $("closing-fortune").innerHTML = val(site.closingFortune);
    $("corner-list").innerHTML = (site.corner || []).map((c) => `<li>★ ${esc(c)}</li>`).join("");
    show("clear-screen");
    SFX.clear();
  }
  $("btn-again").addEventListener("click", () => hide("clear-screen"));

  /* ---------------- TITLE ---------------- */
  let tf = 0;
  const titleAnim = setInterval(() => drawSprite($("title-hero"), ++tf, (tf % 120) < 40 ? "cheer" : "idle"), 60);
  function start() {
    hide("title-screen");
    clearInterval(titleAnim);
    SFX.start();
    grabFocus();
  }
  $("btn-start").addEventListener("click", start);

  /* ---------------- KEYBOARD ---------------- */
  window.addEventListener("keydown", (e) => {
    if (!$("title-screen").hidden) {
      if (["Enter", " ", "ArrowRight"].includes(e.key)) { e.preventDefault(); start(); }
      return;
    }
    if (e.key === "Escape") {
      document.querySelectorAll(".modal").forEach((m) => (m.hidden = true));
      hide("clear-screen");
      return;
    }
    if (!$("level-modal").hidden) {
      if (e.key === "ArrowRight") $("level-next").click();
      if (e.key === "ArrowLeft") $("level-prev").click();
      return;
    }
    if (anyOverlay()) return;
    if (["ArrowRight", "ArrowUp", " ", "d", "D"].includes(e.key)) { e.preventDefault(); next(); }
    if (["ArrowLeft", "a", "A"].includes(e.key)) { e.preventDefault(); prev(); }
    if (e.key === "Enter" && pos >= 0 && pos < n) openLevel(pos);
  });
})();
