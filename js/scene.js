/* The river scene in the home page hero. */
(() => {
  'use strict';

  /* roundRect fallback for older Safari */
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y, x + w, y, r);
      this.closePath();
    };
  }

  const $ = id => document.getElementById(id);
  const cv    = $('river');
  const ctx   = cv.getContext('2d');
  const sk    = $('sky');
  const sctx  = sk.getContext('2d');
  const scene = $('scene');
  const bg    = $('bg');
  const bctx  = bg.getContext('2d');
  const bgn   = $('bgn');
  const bnctx = bgn.getContext('2d');
  const hero  = $('hero');
  const btnSound = $('btnSound');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEP = 10;                       // px between wave samples
  const clamp  = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand   = (a, b) => a + Math.random() * (b - a);
  const smooth = x => x * x * (3 - 2 * x);
  const TAU = Math.PI * 2;

  function mulberry(seed) {
    return () => {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let q = Math.imul(seed ^ seed >>> 15, 1 | seed);
      q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q;
      return ((q ^ q >>> 14) >>> 0) / 4294967296;
    };
  }

  let W, H, dpr, waterY, raftX, s, cvTop, cvH, skH, sunX;
  let dprCap = Math.min(window.devicePixelRatio || 1, 2);
  let t = 0;

  /* ---------- day / night state ----------
     site.js decides the theme and sets it on <html>; this follows it. */
  const isNight = () => document.documentElement.classList.contains('night');
  let target = isNight() ? 1 : 0;
  let night = target;            // linear 0..1
  let nm = smooth(night);        // eased value used for all blending
  let lastNm = -1;

  /* ---------- water layers ---------- */
  const L = {
    back:  { off: -18, a1: 5,  k1: 0.0060, s1: 0.50, p: 1.0, a2: 3, k2: 0.0130, s2: 0.70, rip: 0.0,
             top: '#8fbac6', bot: '#5f9aae', topN: '#2b5068', botN: '#1d3b52', crest: 'rgba(255,255,255,.35)' },
    mid:   { off:   0, a1: 9,  k1: 0.0050, s1: 0.80, p: 0.0, a2: 4, k2: 0.0110, s2: 1.10, rip: 1.0,
             top: '#4a8ea3', bot: '#1f6179', topN: '#1c4258', botN: '#0f2b40', crest: 'rgba(255,255,255,.4)' },
    front: { off:  20, a1: 8,  k1: 0.0042, s1: 0.60, p: 2.5, a2: 4, k2: 0.0095, s2: 0.90, rip: 0.6,
             top: '#15566e', bot: '#0b2f3f', topN: '#0e2f43', botN: '#061a28', crest: 'rgba(255,255,255,.28)' }
  };
  const layerList = [L.back, L.mid, L.front];

  /* ---------- ripples (parallel arrays, rebuilt per frame) ---------- */
  const ripples = [];
  let nr = 0;
  const rx = [], rk = [], rph = [];

  function addRipple(x, amp) {
    ripples.push({ x, t, amp });
    if (ripples.length > 14) ripples.shift();
  }

  function prepRipples() {
    nr = 0;
    for (let i = ripples.length - 1; i >= 0; i--) {
      const age = t - ripples[i].t;
      if (age > 4.5) { ripples.splice(i, 1); continue; }
    }
    for (const r of ripples) {
      const age = t - r.t;
      rx[nr]  = r.x;
      rk[nr]  = r.amp * Math.exp(-age * 1.1);
      rph[nr] = age * 7;
      nr++;
    }
  }

  function ySurface(x, l) {
    let y = l.base
          + l.a1 * Math.sin(x * l.k1 + t * l.s1 + l.p)
          + l.a2 * Math.sin(x * l.k2 - t * l.s2);
    if (l.rip && nr) {
      for (let i = 0; i < nr; i++) {
        const d = Math.abs(x - rx[i]);
        y += l.rip * rk[i] * Math.sin(d * 0.045 - rph[i]) / (1 + d * 0.004);
      }
    }
    return y;
  }

  /* ---------- colours ---------- */
  const FOX = '#e8672b', FOX_DARK = '#b9461a', CREAM = '#fbf3e6', SOCK = '#2a1810';

  /* ---------- sound (all synthesised, no audio files) ---------- */
  const Snd = (() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    let ac = null, master = null, nightGain = null, noiseBrown = null, noiseWhite = null;
    let on = false, offTimer = 0;

    const ok = () => on && ac;

    function lfo(freq, depth, param) {
      const o = ac.createOscillator();
      o.frequency.value = freq;
      const g = ac.createGain();
      g.gain.value = depth;
      o.connect(g); g.connect(param);
      o.start();
    }

    function cricket(freq, pulse, gate, level) {
      const o = ac.createOscillator();
      o.type = 'sine'; o.frequency.value = freq;
      const a = ac.createGain(); a.gain.value = 0.5; lfo(pulse, 0.5, a.gain);   // fast chirp pulses
      const b = ac.createGain(); b.gain.value = 0.5; lfo(gate, 0.5, b.gain);    // slow on/off phrasing
      const l = ac.createGain(); l.gain.value = level;
      o.connect(a); a.connect(b); b.connect(l); l.connect(nightGain);
      o.start();
    }

    function build() {
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0;
      const comp = ac.createDynamicsCompressor();
      master.connect(comp); comp.connect(ac.destination);

      noiseBrown = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate);
      noiseWhite = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      let d = noiseBrown.getChannelData(0), last = 0;
      for (let i = 0; i < d.length; i++) {
        last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        d[i] = last * 3.5;
      }
      d = noiseWhite.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

      /* water bed: slow, soft lapping */
      const src = ac.createBufferSource();
      src.buffer = noiseBrown; src.loop = true;
      const lp = ac.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.5;
      const wg = ac.createGain(); wg.gain.value = 0.32;
      lfo(0.11, 150, lp.frequency);
      lfo(0.17, 0.1, wg.gain);
      src.connect(lp); lp.connect(wg); wg.connect(master);
      src.start();

      /* crickets, faded in with the night */
      nightGain = ac.createGain();
      nightGain.gain.value = 0;
      nightGain.connect(master);
      cricket(4380, 21.0, 2.3, 0.03);
      cricket(4710, 17.5, 1.6, 0.022);
    }

    function tone(type, f0, f1, dur, vol, delay = 0) {
      const t0 = ac.currentTime + delay;
      const o = ac.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, t0);
      o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.15);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(master);
      o.start(t0); o.stop(t0 + dur + 0.05);
    }

    function burst(freq, q, dur, vol, delay = 0) {
      const t0 = ac.currentTime + delay;
      const n = ac.createBufferSource();
      n.buffer = noiseWhite;
      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = q;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      n.connect(bp); bp.connect(g); g.connect(master);
      n.start(t0, Math.random() * 0.6); n.stop(t0 + dur + 0.05);
    }

    return {
      get on() { return on; },
      toggle() {
        if (!AC) return false;
        if (!ac) build();
        on = !on;
        clearTimeout(offTimer);
        if (on) ac.resume();
        master.gain.setTargetAtTime(on ? 0.85 : 0, ac.currentTime, 0.25);
        if (!on) offTimer = setTimeout(() => { if (!on && ac) ac.suspend(); }, 1400);
        return on;
      },
      hidden(h) {
        if (!ac || !on) return;
        if (h) ac.suspend(); else ac.resume();
      },
      setNight(n) { if (nightGain) nightGain.gain.value = n; },
      plop(v = 1) { if (!ok()) return; tone('sine', 640, 170, 0.16, 0.22 * v); burst(1500, 1.2, 0.1, 0.12 * v); },
      splash(v = 1) { if (!ok()) return; burst(900, 0.8, 0.24, 0.26 * v); tone('sine', 300, 110, 0.14, 0.09 * v); },
      yip() { if (!ok()) return; tone('triangle', 620, 980, 0.09, 0.15); tone('triangle', 980, 760, 0.1, 0.11, 0.09); },
      chirps(n) {
        if (!ok()) return;
        let d = 0;
        for (let i = 0; i < n; i++) {
          const f = rand(2300, 3600);
          tone('sine', f, f * 1.28, 0.07, 0.05, d);
          if (Math.random() < 0.6) tone('sine', f * 1.2, f * 0.95, 0.06, 0.04, d + 0.08);
          d += rand(0.14, 0.26);
        }
      },
      hoot() {
        if (!ok()) return;
        tone('sine', 430, 370, 0.32, 0.1);
        tone('sine', 410, 330, 0.5, 0.09, 0.45);
      }
    };
  })();

  /* ---------- pre-rendered sprites (raft, tail, fox body, fish) ---------- */
  let spr = {};

  function makeSprite(w, h, ox, oy, fn) {
    const c = document.createElement('canvas');
    c.width  = Math.ceil(w * s * dpr);
    c.height = Math.ceil(h * s * dpr);
    const g = c.getContext('2d');
    g.scale(s * dpr, s * dpr);
    g.translate(ox, oy);
    fn(g);

    /* night twin: same sprite tinted blue, cross-faded in at draw time */
    const n = document.createElement('canvas');
    n.width = c.width; n.height = c.height;
    const ng = n.getContext('2d');
    ng.drawImage(c, 0, 0);
    ng.globalCompositeOperation = 'source-atop';
    ng.fillStyle = 'rgba(12,30,72,.5)';
    ng.fillRect(0, 0, n.width, n.height);

    return { c, n, w, h, ox, oy };
  }

  function blit(sp) {
    ctx.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
    if (nm > 0.002) {
      ctx.globalAlpha = nm;
      ctx.drawImage(sp.n, -sp.ox, -sp.oy, sp.w, sp.h);
      ctx.globalAlpha = 1;
    }
  }

  function makeGlow(r, g, b) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0,    `rgba(${r},${g},${b},1)`);
    gr.addColorStop(0.25, `rgba(${r},${g},${b},.45)`);
    gr.addColorStop(1,    `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr;
    x.fillRect(0, 0, 64, 64);
    return c;
  }
  const GLOW_FLY  = makeGlow(215, 255, 140);
  const GLOW_LAMP = makeGlow(255, 190, 100);

  function buildSprites() {
    spr.raft = makeSprite(264, 34, 132, 2, g => {
      g.fillStyle = '#7b4f2c';
      g.beginPath(); g.roundRect(-122, 12, 244, 18, 9); g.fill();
      g.fillStyle = '#93623a';
      g.beginPath(); g.roundRect(-122, 12, 244, 8, 4); g.fill();
      g.fillStyle = '#c99a62';
      g.beginPath(); g.roundRect(-130, 0, 260, 14, 5); g.fill();
      g.fillStyle = 'rgba(70,40,16,.28)';
      for (const px of [-65, 0, 65]) g.fillRect(px - 0.75, 1, 1.5, 12);
      for (const px of [-90, 90]) {
        g.fillStyle = '#efe0bd';
        g.fillRect(px - 4, 0, 8, 28);
        g.fillStyle = 'rgba(120,90,40,.35)';
        g.fillRect(px - 4, 6, 8, 1.5);
        g.fillRect(px - 4, 16, 8, 1.5);
      }
    });

    spr.tail = makeSprite(102, 78, 122, 78, g => {
      const tail = new Path2D();
      tail.moveTo(-24, -6);
      tail.bezierCurveTo(-70, 2, -104, -18, -98, -56);
      tail.bezierCurveTo(-80, -38, -58, -36, -32, -42);
      tail.closePath();
      g.fillStyle = FOX;
      g.fill(tail);
      g.save();
      g.clip(tail);
      g.beginPath();
      g.arc(-100, -54, 17, 0, Math.PI * 2);
      g.fillStyle = CREAM;
      g.fill();
      g.restore();
    });

    spr.fox = makeSprite(110, 112, 38, 110, g => {
      /* back leg */
      g.fillStyle = FOX_DARK;
      g.beginPath(); g.roundRect(-34, -14, 18, 14, 4); g.fill();
      g.fillStyle = SOCK;
      g.beginPath(); g.roundRect(-34, -6, 18, 6, 3); g.fill();

      /* body */
      const body = new Path2D();
      body.moveTo(-34, 0);
      body.bezierCurveTo(-42, -30, -24, -58, 6, -64);
      body.bezierCurveTo(22, -66, 32, -50, 30, -30);
      body.lineTo(30, 0);
      body.closePath();
      g.fillStyle = FOX;
      g.fill(body);

      /* chest */
      g.save();
      g.clip(body);
      g.beginPath();
      g.moveTo(32, 2);
      g.lineTo(32, -40);
      g.bezierCurveTo(26, -56, 16, -60, 10, -54);
      g.bezierCurveTo(8, -32, 10, -14, 16, 2);
      g.closePath();
      g.fillStyle = CREAM;
      g.fill();
      g.restore();

      /* front paws */
      g.fillStyle = SOCK;
      g.beginPath(); g.roundRect(12, -9, 18, 9, 4); g.fill();

      /* head */
      g.beginPath();
      g.moveTo(2, -66);
      g.lineTo(0, -104);
      g.lineTo(19, -88);
      g.lineTo(31, -106);
      g.lineTo(37, -84);
      g.lineTo(68, -70);
      g.lineTo(38, -57);
      g.lineTo(16, -56);
      g.closePath();
      g.fillStyle = FOX;
      g.fill();

      /* inner ears */
      g.fillStyle = SOCK;
      g.beginPath(); g.moveTo(5, -76); g.lineTo(4, -95); g.lineTo(14, -85); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(30, -85); g.lineTo(31, -99); g.lineTo(35, -83); g.closePath(); g.fill();

      /* cheek */
      g.fillStyle = CREAM;
      g.beginPath();
      g.moveTo(17, -56); g.lineTo(40, -68); g.lineTo(68, -70); g.lineTo(38, -57);
      g.closePath();
      g.fill();

      /* nose */
      g.fillStyle = SOCK;
      g.beginPath(); g.arc(67, -70, 3.6, 0, Math.PI * 2); g.fill();
    });

    /* little silver fish, nose pointing right */
    spr.fish = makeSprite(44, 24, 22, 12, g => {
      const body = new Path2D();
      body.moveTo(17, 0);
      body.bezierCurveTo(12, -9, -4, -9, -13, -1.5);
      body.lineTo(-13, 1.5);
      body.bezierCurveTo(-4, 9, 12, 9, 17, 0);
      body.closePath();
      g.fillStyle = '#5f93a8';
      g.fill(body);
      g.save();
      g.clip(body);
      g.fillStyle = '#eef3ea';
      g.fillRect(-14, 1.2, 34, 10);
      g.fillStyle = 'rgba(232,103,43,.75)';
      g.fillRect(-10, -0.9, 20, 1.6);
      g.restore();
      g.fillStyle = '#4a7d92';
      g.beginPath();
      g.moveTo(-12, 0); g.lineTo(-21, -7.5); g.quadraticCurveTo(-18, 0, -21, 7.5);
      g.closePath(); g.fill();
      g.beginPath();
      g.moveTo(2, -7.4); g.lineTo(-4, -11); g.lineTo(-6, -6.5);
      g.closePath(); g.fill();
      g.fillStyle = '#10303c';
      g.beginPath(); g.arc(11, -1.8, 1.3, 0, TAU); g.fill();
    });
  }

  /* ---------- static background (drawn once per resize, day + night) ---------- */
  const PAL = {
    day: {
      sky: [[0, '#bfd6de'], [0.58, '#e3edee'], [0.74, '#f1ede2'], [1, '#f1ede2']],
      cloud: '255,255,255', cloudK: 1,
      ridge1: ['#a9c4cd', '#c5d8dc'], ridge2: ['#8cafbb', '#a5c3cc'],
      mist: '241,237,226', mistA: 0.6
    },
    night: {
      sky: [[0, '#07142b'], [0.58, '#142f52'], [0.74, '#27496b'], [1, '#27496b']],
      cloud: '150,175,215', cloudK: 0.5,
      ridge1: ['#1d3a58', '#27486a'], ridge2: ['#142d47', '#1d3b57'],
      mist: '90,125,165', mistA: 0.45
    }
  };

  const TW = [];                 // twinkling stars (drawn live on the sky canvas)

  function buildStars() {
    const rnd = mulberry(33);
    TW.length = 0;
    for (let i = 0; i < 24; i++) {
      TW.push({ x: rnd() * W, y: rnd() * waterY * 0.7, r: 0.9 + rnd() * 1.1,
                a: 0.5 + rnd() * 0.5, sp: 0.8 + rnd() * 2.2, ph: rnd() * TAU });
    }
  }

  function paintScene(cnv, g, N) {
    const P = N ? PAL.night : PAL.day;
    const ox = W * 0.04, oy = H * 0.02;
    cnv.width  = Math.round(W * 1.08 * dpr);
    cnv.height = Math.round(H * 1.04 * dpr);
    g.setTransform(dpr, 0, 0, dpr, ox * dpr, oy * dpr);

    /* sky */
    const sky = g.createLinearGradient(0, -oy, 0, H + oy);
    for (const [o, c] of P.sky) sky.addColorStop(o, c);
    g.fillStyle = sky;
    g.fillRect(-ox, -oy, W + ox * 2, H + oy * 2);

    /* stars (night only) */
    if (N) {
      const rnd = mulberry(91);
      for (let i = 0; i < 170; i++) {
        const x = -ox + rnd() * (W + ox * 2);
        const y = -oy + rnd() * (waterY * 0.86 + oy);
        const r = 0.35 + Math.pow(rnd(), 4) * 1.3;
        const a0 = 0.3 + rnd() * 0.7;
        const fade = Math.pow(clamp(1 - y / (waterY * 0.9), 0, 1), 0.6);
        g.fillStyle = `rgba(236,243,255,${(a0 * fade).toFixed(3)})`;
        g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      }
    }

    /* soft clouds */
    const clouds = [
      [W * 0.30, H * 0.10, W * 0.20, 0.30],
      [W * 0.80, H * 0.20, W * 0.24, 0.28],
      [W * 0.55, H * 0.40, W * 0.28, 0.22],
      [W * 0.10, H * 0.46, W * 0.18, 0.20]
    ];
    for (const [cx, cy, r, a] of clouds) {
      g.save();
      g.translate(cx, cy);
      g.scale(1, 0.2);
      const cg = g.createRadialGradient(0, 0, 0, 0, 0, r);
      cg.addColorStop(0, `rgba(${P.cloud},${a * P.cloudK})`);
      cg.addColorStop(1, `rgba(${P.cloud},0)`);
      g.fillStyle = cg;
      g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
      g.restore();
    }

    /* sun by day, moon by night */
    const r = Math.min(W, H) * 0.17;
    if (!N) {
      const cx = sunX;
      const cy = waterY - r * 0.55;
      const halo = g.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 2.6);
      halo.addColorStop(0, 'rgba(250,228,190,0.55)');
      halo.addColorStop(1, 'rgba(250,228,190,0)');
      g.fillStyle = halo;
      g.fillRect(cx - r * 2.6, cy - r * 2.6, r * 5.2, r * 5.2);
      g.beginPath();
      g.arc(cx, cy, r, 0, TAU);
      g.fillStyle = '#f8e3c0';
      g.fill();
    } else {
      const rm = r * 0.62;
      const cx = sunX;
      const cy = waterY - r * 1.7;
      const halo = g.createRadialGradient(cx, cy, rm * 0.9, cx, cy, rm * 3.4);
      halo.addColorStop(0, 'rgba(170,200,255,0.32)');
      halo.addColorStop(1, 'rgba(170,200,255,0)');
      g.fillStyle = halo;
      g.fillRect(cx - rm * 3.4, cy - rm * 3.4, rm * 6.8, rm * 6.8);
      g.beginPath();
      g.arc(cx, cy, rm, 0, TAU);
      g.fillStyle = '#f2efdf';
      g.fill();
      g.fillStyle = 'rgba(180,180,165,.33)';
      for (const [dx, dy, k] of [[-0.32, -0.2, 0.22], [0.28, 0.16, 0.16], [-0.08, 0.42, 0.12], [0.36, -0.36, 0.1], [-0.42, 0.3, 0.08]]) {
        g.beginPath(); g.arc(cx + dx * rm, cy + dy * rm, k * rm, 0, TAU); g.fill();
      }
    }

    /* distant hills */
    function ridge(base, amp, seed, c1, c2) {
      const grad = g.createLinearGradient(0, base - amp, 0, base + 30);
      grad.addColorStop(0, c1);
      grad.addColorStop(1, c2);
      g.beginPath();
      g.moveTo(-ox, base + 60);
      for (let x = -ox; x <= W + ox + 14; x += 14) {
        const h = Math.sin(x * 0.0035 + seed) * 0.5
                + Math.sin(x * 0.009 + seed * 2) * 0.3
                + Math.sin(x * 0.021 + seed * 3) * 0.2;
        g.lineTo(x, base - amp * (0.55 + 0.45 * h));
      }
      g.lineTo(W + ox + 14, base + 60);
      g.closePath();
      g.fillStyle = grad;
      g.fill();
    }
    ridge(waterY - 34, H * 0.10, 1.3, P.ridge1[0], P.ridge1[1]);
    ridge(waterY - 14, H * 0.055, 4.1, P.ridge2[0], P.ridge2[1]);

    /* mist hugging the water */
    const mist = g.createLinearGradient(0, waterY - 90, 0, waterY + 10);
    mist.addColorStop(0, `rgba(${P.mist},0)`);
    mist.addColorStop(1, `rgba(${P.mist},${P.mistA})`);
    g.fillStyle = mist;
    g.fillRect(-ox, waterY - 90, W + ox * 2, 100);
  }

  function drawBackground() {
    paintScene(bg,  bctx,  false);
    paintScene(bgn, bnctx, true);
  }

  /* ---------- fireflies ---------- */
  const flies = [];
  function buildFlies() {
    flies.length = 0;
    const n = clamp(Math.round(W / 70), 8, 22);
    for (let i = 0; i < n; i++) {
      flies.push({
        x: rand(0, W),
        y: clamp(rand(waterY - H * 0.34, waterY - 45), 20, waterY),
        ax: rand(18, 55), ay: rand(8, 24),
        sp: rand(0.15, 0.4), ph: rand(0, TAU),
        bs: rand(0.8, 1.7), ph2: rand(0, TAU),
        d: rand(14, 26) * clamp(s, 0.8, 1.3)
      });
    }
  }

  /* ---------- sizing ---------- */
  let skyDirty = true;

  function resize() {
    dpr = dprCap;
    W = hero.clientWidth;
    H = hero.clientHeight;
    waterY = H * 0.72;
    raftX  = W > 720 ? W * 0.7 : W * 0.5;
    sunX   = raftX + (W > 720 ? W * 0.05 : 0);
    s = clamp(W / 900, 0.78, 1.5);

    cvTop = Math.max(0, Math.floor(waterY - 170 * s - 30));
    cvH   = H - cvTop;
    cv.style.top    = cvTop + 'px';
    cv.style.height = cvH + 'px';
    cv.width  = Math.round(W * dpr);
    cv.height = Math.round(cvH * dpr);

    skH = Math.ceil(waterY);
    sk.style.height = skH + 'px';
    sk.width  = Math.round(W * dpr);
    sk.height = Math.round(skH * dpr);
    skyDirty = true;

    const n = Math.ceil(W / STEP) + 2;
    for (const l of layerList) {
      l.base = waterY + l.off * (H / 800 + 0.4) * 0.8;
      l.ys = new Float32Array(n);
      ctx.setTransform(dpr, 0, 0, dpr, 0, -cvTop * dpr);
      const g = ctx.createLinearGradient(0, waterY - 40, 0, H);
      g.addColorStop(0, l.top);
      g.addColorStop(1, l.bot);
      l.grad = g;
      const gn = ctx.createLinearGradient(0, waterY - 40, 0, H);
      gn.addColorStop(0, l.topN);
      gn.addColorStop(1, l.botN);
      l.gradN = gn;
    }

    buildSprites();
    buildStars();
    buildFlies();
    drawBackground();
    applyBlend(true);
    if (reduce) { prepRipples(); draw(); drawSky(); }
  }

  /* cross-fade the static scenery and tell the audio mixer how dark it is */
  function applyBlend(force) {
    if (!force && Math.abs(nm - lastNm) < 0.002) return;
    lastNm = nm;
    bgn.style.opacity = nm.toFixed(3);
    Snd.setNight(nm);
  }

  /* ---------- splash droplets ---------- */
  const drops = [];
  function spray(x, y, n, p) {
    for (let i = 0; i < n; i++) {
      drops.push({
        x: x + rand(-6, 6) * s, y,
        vx: rand(-60, 60) * s * p,
        vy: -rand(90, 200) * s * p,
        life: 1, r: rand(1, 2.3) * s
      });
    }
    while (drops.length > 70) drops.shift();
  }

  function updateDrops(dt) {
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.vy += 700 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.life -= dt * 1.6;
      if (d.life <= 0 || d.y > waterY + 60) drops.splice(i, 1);
    }
  }

  function drawDrops() {
    if (!drops.length) return;
    ctx.fillStyle = '#ffffff';
    for (const d of drops) {
      ctx.globalAlpha = clamp(d.life, 0, 1) * 0.85;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- jumping fish ---------- */
  const fish = [];
  let nextFish = 2.2;

  function spawnFish(x0) {
    const dir = Math.random() < 0.5 ? -1 : 1;
    fish.push({
      x: x0,
      y: ySurface(x0, L.mid) + 16 * s,
      vx: dir * rand(55, 105) * s,
      vy: -rand(330, 450) * s,
      g: 900 * s,
      above: false,
      age: 0
    });
  }

  function spawnFishRandom() {
    for (let i = 0; i < 8; i++) {
      const x = rand(W * 0.06, W * 0.94);
      if (Math.abs(x - raftX) > 175 * s) { spawnFish(x); return; }
    }
  }

  function updateFish(dt) {
    for (let i = fish.length - 1; i >= 0; i--) {
      const f = fish[i];
      f.age += dt;
      f.vy += f.g * dt;
      f.x  += f.vx * dt;
      f.y  += f.vy * dt;
      const sy = ySurface(f.x, L.mid);
      if (!f.above && f.y < sy) {
        f.above = true;
        addRipple(f.x, 7);
        spray(f.x, sy, 7, 0.6);
        Snd.plop(0.6);
      } else if (f.above && f.y > sy) {
        addRipple(f.x, 8);
        spray(f.x, sy, 9, 0.8);
        Snd.splash(0.4);
        fish.splice(i, 1);
      } else if (f.age > 4) {
        fish.splice(i, 1);
      }
    }
  }

  /* Drawn before the mid layer so the water itself hides the part still below the surface. */
  function drawFish() {
    for (const f of fish) {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(Math.atan2(f.vy, f.vx));
      if (f.vx < 0) ctx.scale(1, -1);
      ctx.scale(s, s);
      blit(spr.fish);
      ctx.restore();
    }
  }

  /* ---------- birds, fireflies, stars (sky canvas) ---------- */
  const birds = [];
  let nextFlock = 3.2, nextAmb = 6, nextShoot = 8;
  let shoot = null;
  let curBx = 0, curBy = 0;

  function spawnFlock() {
    const dir  = Math.random() < 0.5 ? 1 : -1;
    const n    = 3 + (Math.random() * 4 | 0);
    const base = rand(0.09, 0.34) * H;
    const spd  = rand(70, 110) * clamp(W / 900, 0.8, 1.4);
    const x0   = dir > 0 ? -60 : W + 60;
    const sc   = rand(0.8, 1.25) * s;
    for (let i = 0; i < n; i++) {
      const row  = (i + 1) >> 1;
      const side = i % 2 === 1 ? -1 : 1;
      birds.push({
        x: x0 - dir * row * 26 * sc,
        y: base + (i === 0 ? 0 : side * row * 11 * sc),
        vx: dir * spd,
        ph: rand(0, TAU), fs: rand(7, 9.5),
        sc: sc * rand(0.9, 1.1), bob: rand(0, TAU)
      });
    }
    Snd.chirps(3);
  }

  function updateSky(dt) {
    /* birds, by day */
    if (t > nextFlock) {
      if (nm < 0.35 && birds.length === 0) spawnFlock();
      nextFlock = t + rand(14, 28);
    }
    for (let i = birds.length - 1; i >= 0; i--) {
      const b = birds[i];
      b.x += b.vx * dt;
      b.y += Math.sin(t * 0.9 + b.bob) * 6 * dt;
      if ((b.vx > 0 && b.x > W + 90) || (b.vx < 0 && b.x < -90)) birds.splice(i, 1);
    }

    /* fish */
    if (t > nextFish) { spawnFishRandom(); nextFish = t + rand(3.5, 8); }

    /* shooting star, deep night only */
    if (!shoot && nm > 0.9 && t > nextShoot) {
      const dir = Math.random() < 0.5 ? 1 : -1;
      const sp  = rand(520, 760) * clamp(W / 900, 0.8, 1.4);
      const ang = rand(0.35, 0.6);
      shoot = { x: rand(0.2, 0.8) * W, y: rand(0.04, 0.24) * H,
                vx: dir * Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0 };
      nextShoot = t + rand(10, 24);
    }
    if (shoot) {
      shoot.x += shoot.vx * dt;
      shoot.y += shoot.vy * dt;
      shoot.life += dt;
      if (shoot.life > 0.9) shoot = null;
    }

    /* ambient calls: songbirds by day, an owl by night (only when sound is on) */
    if (Snd.on && t > nextAmb) {
      if (nm < 0.3) Snd.chirps(1 + (Math.random() * 3 | 0));
      else if (nm > 0.7) Snd.hoot();
      nextAmb = t + rand(6, 15);
    }
  }

  function drawSky() {
    const need = nm > 0.01 || birds.length > 0 || shoot;
    if (!need) {
      if (skyDirty) { sctx.clearRect(0, 0, W, skH); skyDirty = false; }
      return;
    }
    skyDirty = true;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, W, skH);

    if (nm > 0.01) {
      /* twinkling stars (offset to follow the parallax of the painted sky) */
      for (const q of TW) {
        const a = q.a * (0.5 + 0.5 * Math.sin(t * q.sp + q.ph)) * nm;
        if (a < 0.03) continue;
        sctx.fillStyle = `rgba(240,246,255,${a.toFixed(3)})`;
        sctx.beginPath();
        sctx.arc(q.x + curBx, q.y + curBy, q.r, 0, TAU);
        sctx.fill();
      }

      /* fireflies */
      sctx.globalCompositeOperation = 'lighter';
      for (const f of flies) {
        const a = Math.pow(Math.max(0, Math.sin(t * f.bs + f.ph2)), 3) * nm * 0.9;
        if (a < 0.02) continue;
        const x = f.x + Math.sin(t * f.sp + f.ph) * f.ax;
        const y = f.y + Math.cos(t * f.sp * 0.8 + f.ph * 1.7) * f.ay;
        sctx.globalAlpha = a;
        sctx.drawImage(GLOW_FLY, x - f.d / 2, y - f.d / 2, f.d, f.d);
      }
      sctx.globalAlpha = 1;
      sctx.globalCompositeOperation = 'source-over';

      /* shooting star */
      if (shoot) {
        const a = 1 - shoot.life / 0.9;
        const tx = shoot.x - shoot.vx * 0.16, ty = shoot.y - shoot.vy * 0.16;
        const gr = sctx.createLinearGradient(tx, ty, shoot.x, shoot.y);
        gr.addColorStop(0, 'rgba(255,255,255,0)');
        gr.addColorStop(1, `rgba(255,255,255,${(0.9 * a).toFixed(3)})`);
        sctx.strokeStyle = gr;
        sctx.lineWidth = 1.6;
        sctx.lineCap = 'round';
        sctx.beginPath();
        sctx.moveTo(tx, ty);
        sctx.lineTo(shoot.x, shoot.y);
        sctx.stroke();
      }
    }

    /* birds */
    if (birds.length) {
      sctx.globalAlpha = 1 - nm;
      sctx.strokeStyle = 'rgba(32,76,96,.8)';
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      for (const b of birds) {
        const flap = Math.sin(t * b.fs + b.ph);
        const w  = 11 * b.sc;
        const ty = -flap * w * 0.5;
        sctx.lineWidth = 1.7 * b.sc;
        sctx.beginPath();
        sctx.moveTo(b.x - w, b.y + ty);
        sctx.quadraticCurveTo(b.x - w * 0.45, b.y + ty * 0.15 - w * 0.32, b.x, b.y);
        sctx.quadraticCurveTo(b.x + w * 0.45, b.y + ty * 0.15 - w * 0.32, b.x + w, b.y + ty);
        sctx.stroke();
      }
      sctx.globalAlpha = 1;
    }
  }

  /* ---------- fox state ---------- */
  let foxY = 0, foxV = 0;          // hop
  let dip = 0, dipV = 0;           // raft dips when the fox lands
  let squintUntil = 0, blinkEnd = 0, nextBlink = 2;

  function hop() {
    if (foxY === 0) {
      foxV = -210;
      squintUntil = t + 0.7;
      addRipple(raftX, 6);
      Snd.yip();
    }
  }

  function updateFox(dt) {
    if (foxY < 0 || foxV < 0) {
      foxV += 720 * dt;
      foxY += foxV * dt;
      if (foxY >= 0) {
        foxY = 0; foxV = 0;
        dipV += 90;
        addRipple(raftX, 9);
        for (const side of [-1, 1]) {
          const x = raftX + side * 115 * s;
          spray(x, ySurface(x, L.mid), 4, 0.6);
        }
        Snd.splash(0.35);
      }
    }
    dipV += (-140 * dip - 8 * dipV) * dt;
    dip  += dipV * dt;

    if (t > nextBlink) {
      blinkEnd = t + 0.14;
      nextBlink = t + 2.5 + Math.random() * 3.5;
    }
  }

  /* ---------- drawing ---------- */
  function drawLayer(l) {
    const ys = l.ys, n = ys.length;
    for (let i = 0; i < n; i++) ys[i] = ySurface(i * STEP, l);

    ctx.beginPath();
    ctx.moveTo(0, ys[0]);
    for (let i = 1; i < n; i++) ctx.lineTo(i * STEP, ys[i]);
    ctx.lineTo((n - 1) * STEP, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    if (nm < 0.999) { ctx.fillStyle = l.grad; ctx.fill(); }
    if (nm > 0.001) {
      ctx.globalAlpha = nm;
      ctx.fillStyle = l.gradN;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.beginPath();
    ctx.moveTo(0, ys[0]);
    for (let i = 1; i < n; i++) ctx.lineTo(i * STEP, ys[i]);
    ctx.strokeStyle = l.crest;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawLantern() {
    /* hangs from a pole on the right-hand post; lit after dark */
    ctx.fillStyle = '#6b4526';
    ctx.fillRect(88.5, -40, 3, 40);
    ctx.fillStyle = '#3a2616';
    ctx.beginPath(); ctx.moveTo(80, -56); ctx.lineTo(90, -65); ctx.lineTo(100, -56); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.roundRect(82, -56, 16, 20, 3); ctx.fill();
    ctx.fillStyle = '#e4c78e';
    ctx.beginPath(); ctx.roundRect(84.5, -53.5, 11, 15, 2); ctx.fill();

    if (nm > 0.01) {
      const flick = 0.92 + 0.08 * Math.sin(t * 9) + 0.03 * Math.sin(t * 23);
      ctx.globalAlpha = nm;
      ctx.fillStyle = '#ffd37a';
      ctx.beginPath(); ctx.roundRect(84.5, -53.5, 11, 15, 2); ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.6 * nm * flick;
      ctx.drawImage(GLOW_LAMP, 90 - 95, -46 - 95, 190, 190);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }
  }

  function drawRaft() {
    const x  = raftX + Math.sin(t * 0.35) * 10 * s;          // slow drift
    const sl = (ySurface(x + 50 * s, L.mid) - ySurface(x - 50 * s, L.mid)) / (100 * s);
    const ang = Math.atan(sl) * 0.9 + Math.sin(t * 0.9) * 0.012;
    const y  = ySurface(x, L.mid) - 8 * s + dip * s + Math.sin(t * 1.3) * 1.2;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.scale(s, s);

    blit(spr.raft);
    drawLantern();

    /* fox, standing at 10 on the deck */
    ctx.translate(10, foxY);

    ctx.save();
    ctx.translate(-30, -22);
    ctx.rotate(Math.sin(t * 1.6) * 0.07 + (foxY < 0 ? -0.12 : 0));
    ctx.translate(30, 22);
    blit(spr.tail);
    ctx.restore();

    blit(spr.fox);

    /* eye: blinks now and then, squints when the fox hops */
    const closed = t < squintUntil ? 0.25 : (t < blinkEnd ? 0.1 : 1);
    ctx.fillStyle = SOCK;
    ctx.beginPath();
    ctx.ellipse(40, -75.5, 6, Math.max(0.8, 2.6 * closed), -0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /* a shimmering path of moonlight on the foreground water */
  function drawMoonPath() {
    if (nm < 0.02) return;
    const y0 = L.front.base + 4 * s;
    for (let i = 0; i < 14; i++) {
      const y = y0 + i * i * 0.9 * s + i * 7 * s;
      if (y > H) break;
      const w = (18 + i * 12) * s * (0.7 + 0.3 * Math.sin(t * 1.7 + i * 1.9));
      const x = sunX + Math.sin(t * 0.8 + i * 2.3) * (6 + i * 1.5);
      const a = nm * 0.26 * (1 - i / 15) * (0.6 + 0.4 * Math.sin(t * 2.1 + i * 3.1));
      ctx.fillStyle = `rgba(238,242,225,${a.toFixed(3)})`;
      ctx.fillRect(x - w / 2, y, w, 2.2 * s + i * 0.12);
    }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, -cvTop * dpr);
    ctx.clearRect(0, cvTop, W, cvH);
    drawLayer(L.back);
    drawFish();
    drawLayer(L.mid);
    drawRaft();
    drawDrops();
    drawLayer(L.front);
    drawMoonPath();
  }

  /* ---------- theme + sound controls ---------- */
  function applyTheme() {
    target = isNight() ? 1 : 0;
    if (reduce && W) {
      night = target;
      nm = smooth(night);
      applyBlend(true);
      prepRipples(); draw(); drawSky();
    }
  }
  document.addEventListener('themechange', applyTheme);

  btnSound.addEventListener('click', () => {
    const on = Snd.toggle();
    btnSound.setAttribute('aria-pressed', String(on));
    if (on) { nextAmb = t + 2; Snd.splash(0.4); }
  });

  /* ---------- input ---------- */
  let lastRipX = -999, lastRipT = 0;
  let tpx = 0, tpy = 0, px = 0, py = 0;      // parallax target / current
  let touched = false;

  function markTouched() {
    if (touched) return;
    touched = true;
    hero.classList.add('touched');
  }

  const onCtl = e => e.target.closest && e.target.closest('a, button');

  /* pointer position inside the hero, whatever the scroll offset */
  const heroY = e => e.clientY - hero.getBoundingClientRect().top;

  hero.addEventListener('pointermove', e => {
    if (reduce) return;
    const y = heroY(e);
    tpx = e.clientX / W - 0.5;
    tpy = y / H - 0.5;
    if (y < waterY - 30) return;
    if (Math.abs(e.clientX - lastRipX) > 40 && t - lastRipT > 0.05) {
      addRipple(e.clientX, 5);
      lastRipX = e.clientX; lastRipT = t;
    }
  }, { passive: true });

  /* click, not pointerdown: a swipe to scroll should not make a splash */
  hero.addEventListener('click', e => {
    if (onCtl(e) || reduce) return;
    const y = heroY(e);
    if (y < waterY - 210 * s) return;
    markTouched();
    const nearRaft = Math.abs(e.clientX - raftX) < 150 * s &&
                     y < waterY + 90;
    if (nearRaft) {
      hop();
    } else {
      addRipple(e.clientX, 14);
      Snd.splash(0.5);
      /* now and then, a fish answers the tap */
      if (y > waterY - 20 && Math.random() < 0.3) {
        const fx = clamp(e.clientX + rand(-50, 50), 20, W - 20);
        if (Math.abs(fx - raftX) > 140 * s) spawnFish(fx);
      }
    }
  }, { passive: true });

  /* ---------- loop with adaptive quality ---------- */
  let raf = null, last = 0, ema = 16, frames = 0, bgX = 1e9, bgY = 1e9;

  function frame(ts) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (ts - last) / 1000 || 0.016);
    const ms = ts - last;
    last = ts;
    t += dt;

    /* if the device struggles, quietly drop pixel density */
    if (ms > 0 && ms < 200) ema = ema * 0.92 + ms * 0.08;
    if (++frames > 90 && ema > 26 && dprCap > 1) {
      dprCap = Math.max(1, dprCap - 0.5);
      frames = 0; ema = 16;
      resize();
    }

    /* ease towards day or night */
    if (night !== target) {
      night += clamp(target - night, -dt / 2.6, dt / 2.6);
      nm = smooth(night);
      applyBlend(false);
    }

    /* gentle parallax on the scenery (compositor only) */
    px += (tpx - px) * 0.06;
    py += (tpy - py) * 0.06;
    const bx = Math.round(-px * 18 * 10) / 10;
    const by = Math.round(-py * 8 * 10) / 10;
    curBx = bx; curBy = by;

    prepRipples();
    updateFox(dt);
    updateFish(dt);
    updateDrops(dt);
    updateSky(dt);
    draw();
    drawSky();

    if (bx !== bgX || by !== bgY) {
      scene.style.transform = `translate3d(${bx}px,${by}px,0)`;
      bgX = bx; bgY = by;
    }
  }

  /* ---------- start ---------- */
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (hero.clientWidth !== W || hero.clientHeight !== H) resize();
    }, 120);
  });

  resize();
  applyTheme();

  if (!reduce) {
    /* run only while the scene is on screen and the tab is visible */
    let onScreen = true;
    const sync = () => {
      const run = onScreen && !document.hidden;
      Snd.hidden(!run);
      if (!run && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (run && !raf) raf = requestAnimationFrame(ts => { last = ts; frame(ts); });
    };
    new IntersectionObserver(es => { onScreen = es[es.length - 1].isIntersecting; sync(); }).observe(hero);
    document.addEventListener('visibilitychange', sync);
    sync();
  } else {
    t = 2.4;
    prepRipples();
    draw();
    drawSky();
  }
})();
