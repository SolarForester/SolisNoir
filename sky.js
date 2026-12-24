/* Studio sky — canvas starfield + solar-altitude tint */
(function initSky(){
  const canvas = document.getElementById('sky-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1;
  let starsNear = [], starsFar = [];
  let t0 = performance.now();
  let running = true;
  let solarFrac = 0.5;
  let isDay = true;

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed(){
    const nFar = Math.floor((w * h) / 9000);
    const nNear = Math.floor((w * h) / 28000);
    starsFar = [];
    starsNear = [];
    for (let i = 0; i < nFar; i++) {
      starsFar.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 0.9 + 0.3,
        a: Math.random() * 0.5 + 0.25,
        tw: Math.random() * Math.PI * 2,
        sp: 0.4 + Math.random() * 0.8
      });
    }
    for (let i = 0; i < nNear; i++) {
      const warm = Math.random() > 0.7;
      starsNear.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.6,
        a: Math.random() * 0.35 + 0.45,
        tw: Math.random() * Math.PI * 2,
        sp: 0.3 + Math.random() * 0.6,
        warm: warm
      });
    }
  }

  function paint(now){
    if (!running) return;
    const t = (now - t0) / 1000;

    let top, mid, bot;
    if (isDay) {
      const warmth = Math.max(0, 1 - Math.abs(solarFrac - 0.5) * 2);
      top = 'rgb(8,12,22)';
      mid = 'rgb(' + (12 + warmth * 8) + ',' + (16 + warmth * 6) + ',' + (28 + warmth * 4) + ')';
      bot = 'rgb(' + (14 + warmth * 18) + ',' + (16 + warmth * 10) + ',' + (26 + warmth * 2) + ')';
    } else {
      top = 'rgb(5,7,14)';
      mid = 'rgb(8,10,20)';
      bot = 'rgb(10,12,24)';
    }

    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, top);
    g.addColorStop(0.45, mid);
    g.addColorStop(1, bot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const zg = ctx.createRadialGradient(w * 0.5, h * 0.08, 0, w * 0.5, h * 0.08, w * 0.55);
    if (isDay) {
      zg.addColorStop(0, 'rgba(90,120,170,0.16)');
      zg.addColorStop(1, 'rgba(90,120,170,0)');
    } else {
      zg.addColorStop(0, 'rgba(60,80,130,0.1)');
      zg.addColorStop(1, 'rgba(60,80,130,0)');
    }
    ctx.fillStyle = zg;
    ctx.fillRect(0, 0, w, h);

    const horizonBoost = isDay ? Math.max(0, 1 - Math.min(solarFrac, 1 - solarFrac) * 4) : 0.15;
    if (horizonBoost > 0.05) {
      const hg = ctx.createRadialGradient(w * 0.5, h * 0.92, 0, w * 0.5, h * 0.92, w * 0.7);
      hg.addColorStop(0, 'rgba(212,176,114,' + (0.06 + horizonBoost * 0.1) + ')');
      hg.addColorStop(1, 'rgba(212,176,114,0)');
      ctx.fillStyle = hg;
      ctx.fillRect(0, 0, w, h);
    }

    for (const s of starsFar) {
      const twinkle = reduce ? 1 : (0.7 + 0.3 * Math.sin(t * s.sp + s.tw));
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,255,255,' + (s.a * twinkle * (isDay ? 0.35 : 1)) + ')';
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const s of starsNear) {
      const twinkle = reduce ? 1 : (0.65 + 0.35 * Math.sin(t * s.sp + s.tw));
      const col = s.warm
        ? 'rgba(240,223,192,' + (s.a * twinkle * (isDay ? 0.4 : 1)) + ')'
        : 'rgba(210,225,245,' + (s.a * twinkle * (isDay ? 0.35 : 1)) + ')';
      ctx.beginPath();
      ctx.fillStyle = col;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduce) {
      ctx.globalAlpha = isDay ? 0.03 : 0.055;
      for (let i = 0; i < 3; i++) {
        const cx = (w * (0.2 + i * 0.3) + Math.sin(t * 0.02 + i) * 20) % w;
        const cy = h * (0.25 + i * 0.2);
        const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.25);
        rg.addColorStop(0, 'rgba(140,160,200,0.5)');
        rg.addColorStop(1, 'rgba(140,160,200,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(cx - w * 0.25, cy - w * 0.25, w * 0.5, w * 0.5);
      }
      ctx.globalAlpha = 1;
    }
  }

  let last = 0;
  function frame(now){
    if (!running) return;
    if (now - last > (reduce ? 2000 : 48)) {
      last = now;
      paint(now);
    }
    requestAnimationFrame(frame);
  }

  window.__solisSky = {
    setSolar: function(frac, day){
      solarFrac = Math.max(0, Math.min(1, frac));
      isDay = !!day;
    }
  };

  document.addEventListener('visibilitychange', function(){
    running = document.visibilityState === 'visible';
    if (running) requestAnimationFrame(frame);
  });
  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);
})();
