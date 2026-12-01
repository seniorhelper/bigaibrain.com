/* Big AI Brain: "Inside the brain, live in 3D" (Dec 2026). No libraries.
   A brain-shaped cloud of neurons rendered with a tiny 3D projector on a 2D canvas.
   Honest scale: one dot stands for NEURONS_PER_DOT real neurons from /api/stats (the HUD says so).
   Signals fire along connections; a burst fires when you chat or feed, new dots glow in when it grows.
   Drag to spin. prefers-reduced-motion: a single still frame. Mount: <div class="lab3d-stage" data-brain3d>. */
(function () {
  "use strict";
  var stage = document.querySelector("[data-brain3d]");
  if (!stage) return;
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PER = 3, MAXDOTS = 1400;
  var cv = document.createElement("canvas"), cx = cv.getContext("2d");
  cv.setAttribute("aria-hidden", "true"); stage.appendChild(cv);
  var hudN = document.getElementById("b3Neurons"), hudC = document.getElementById("b3Conn"), hudS = document.getElementById("b3Stage");
  var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  var seed = 20261012; function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }

  // point inside a brain: two hemispheres (squashed ellipsoids), a cerebellum bump, wrinkled surface
  function brainPoint() {
    for (var t = 0; t < 40; t++) {
      var x = rnd() * 2 - 1, y = rnd() * 2 - 1, z = rnd() * 2 - 1;
      var hx = Math.abs(x) - 0.06; // gap between hemispheres
      var e = (hx * hx) / 0.42 + (y * y) / 0.36 + (z * z) / 0.9; // each hemisphere
      var cb = ((x * x) / 0.2 + ((y - 0.48) * (y - 0.48)) / 0.05 + ((z + 0.62) * (z + 0.62)) / 0.06); // cerebellum
      var wr = 0.06 * Math.sin(9 * z + 4 * y) * Math.sin(7 * x + 3 * z);
      if ((hx > 0 && e < 1 + wr && e > 0.38) || cb < 1) return [x * 1.05, y * 0.85 - 0.05, z];
    }
    return [0, 0, 0];
  }
  var P = [], E = [], pulses = [], born = [];
  function lobeColor(p) { // front = reading (cyan), middle = thinking (violet), back = guessing (rose)
    var t = (p[2] + 1) / 2;
    return t > 0.62 ? [64, 224, 255] : t < 0.36 ? [255, 90, 170] : [150, 110, 255];
  }
  function addPoints(n, glow) {
    for (var i = 0; i < n && P.length < MAXDOTS; i++) {
      var p = brainPoint(); p.c = lobeColor(p); p.g = glow ? 1 : 0; P.push(p);
      // connect to two near neighbours found from a small random sample (cheap and good enough)
      var best = [-1, -1], bd = [9, 9];
      for (var k = 0; k < 24 && P.length > 3; k++) {
        var j = Math.floor(rnd() * (P.length - 1)), q = P[j];
        var d = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]) + (p[2] - q[2]) * (p[2] - q[2]);
        if (d < bd[0]) { bd[1] = bd[0]; best[1] = best[0]; bd[0] = d; best[0] = j; } else if (d < bd[1]) { bd[1] = d; best[1] = j; }
      }
      if (best[0] >= 0 && bd[0] < 0.12) E.push([P.length - 1, best[0]]);
      if (best[1] >= 0 && bd[1] < 0.12) E.push([P.length - 1, best[1]]);
    }
  }
  addPoints(Math.round(1192 / PER), false);

  var rotY = 0.6, rotX = -0.25, vel = RM ? 0 : 0.0028, drag = null;
  function resize() {
    var r = stage.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (RM) draw();
  }
  var proj = [];
  function draw() {
    cx.clearRect(0, 0, W, H);
    var cy = Math.cos(rotY), sy = Math.sin(rotY), cxr = Math.cos(rotX), sxr = Math.sin(rotX);
    var S = Math.min(W, H) * 0.6, ox = W / 2, oy = H / 2, dens = Math.max(0.5, Math.min(1, 600 / Math.max(1, P.length)));
    for (var i = 0; i < P.length; i++) {
      var p = P[i], x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy, y = p[1] * cxr - z * sxr; z = p[1] * sxr + z * cxr;
      var f = 2.6 / (2.6 + z); proj[i] = [ox + x * S * f, oy + y * S * f, z, f];
    }
    cx.globalCompositeOperation = "lighter";
    cx.lineWidth = 0.6;
    for (i = 0; i < E.length; i++) {
      var a = proj[E[i][0]], b = proj[E[i][1]]; if (!a || !b) continue;
      var al = 0.08 + 0.12 * (1 - (a[2] + 1) / 2);
      cx.strokeStyle = "rgba(140,150,255," + al.toFixed(3) + ")";
      cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke();
    }
    for (i = 0; i < P.length; i++) {
      var q = proj[i], c = P[i].c, depth = 1 - (q[2] + 1) / 2, g = P[i].g;
      var r = (1.4 + 1.8 * depth) * q[3] * dens + g * 3, A = 0.45 + 0.55 * depth + g * 0.5;
      cx.fillStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + Math.min(1, A).toFixed(3) + ")";
      cx.beginPath(); cx.arc(q[0], q[1], r, 0, 6.283); cx.fill();
      if (g > 0) P[i].g = Math.max(0, g - 0.008);
    }
    for (i = pulses.length - 1; i >= 0; i--) {
      var pu = pulses[i], e = E[pu.e], s = proj[e[0]], d = proj[e[1]];
      if (!s || !d) { pulses.splice(i, 1); continue; }
      var t = pu.t, px = s[0] + (d[0] - s[0]) * t, py = s[1] + (d[1] - s[1]) * t;
      var gr = cx.createRadialGradient(px, py, 0, px, py, 7);
      gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(0.4, "rgba(64,224,255,.55)"); gr.addColorStop(1, "rgba(64,224,255,0)");
      cx.fillStyle = gr; cx.beginPath(); cx.arc(px, py, 7, 0, 6.283); cx.fill();
      pu.t += pu.v;
      if (pu.t >= 1) { // hop onward along a connected edge so signals travel chains
        pulses.splice(i, 1);
        if (pu.hops > 0) for (var k = 0; k < 6; k++) { var n = Math.floor(Math.random() * E.length); if (E[n][0] === e[1] || E[n][1] === e[1]) { pulses.push({ e: n, t: 0, v: pu.v, hops: pu.hops - 1 }); break; } }
      }
    }
    cx.globalCompositeOperation = "source-over";
  }
  function fire(n, hops) { for (var i = 0; i < n && E.length; i++) pulses.push({ e: Math.floor(Math.random() * E.length), t: 0, v: 0.03 + Math.random() * 0.04, hops: hops || 3 }); }
  var on = false, raf = 0, last = 0;
  function loop(ts) {
    raf = 0; if (!on) return;
    if (!drag) rotY += vel;
    if (ts - last > 400 && pulses.length < 60) { fire(2, 4); last = ts; }
    draw(); raf = requestAnimationFrame(loop);
  }
  function start() { if (RM) { draw(); return; } if (!raf) raf = requestAnimationFrame(loop); }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { on = es[es.length - 1].isIntersecting; if (on) start(); }, { rootMargin: "80px 0px" }).observe(stage);
  else { on = true; start(); }

  stage.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX }; stage.style.cursor = "grabbing"; fire(8, 5); });
  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    rotY = drag.ry + (e.clientX - drag.x) * 0.008; rotX = Math.max(-1, Math.min(1, drag.rx + (e.clientY - drag.y) * 0.006));
    if (RM) draw();
  });
  window.addEventListener("pointerup", function () { if (drag) { drag = null; stage.style.cursor = ""; } });
  window.addEventListener("resize", resize); resize();

  // live data from app.js; grow with the real neuron count
  window.addEventListener("bab:stats", function (ev) {
    var s = ev.detail || {}; if (!s.neurons) return;
    var want = Math.min(MAXDOTS, Math.round(s.neurons / PER));
    if (want > P.length) { addPoints(want - P.length, P.length > 0); fire(20, 5); }
    if (hudN) hudN.textContent = (+s.neurons).toLocaleString();
    if (hudC && s.params) hudC.textContent = (+s.params).toLocaleString();
    if (hudS && s.stage) hudS.textContent = (s.stage.emoji ? s.stage.emoji + " " : "") + s.stage.name;
    if (RM) draw();
  });
  // a thought fires when someone chats or feeds
  document.addEventListener("submit", function (e) { if (e.target && (e.target.id === "askForm" || /feed/i.test(e.target.id || e.target.className))) fire(30, 6); }, true);
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-say]")) fire(16, 5); }, true);
})();
