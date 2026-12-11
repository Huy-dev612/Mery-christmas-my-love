// Falling snow canvas. Resizes with the viewport and pauses when tab is hidden.
(() => {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, flakes = [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = () => Math.min(110, Math.floor((width * height) / 10500));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: count() }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + .6,
      speed: Math.random() * .8 + .35,
      drift: (Math.random() - .5) * .55,
      alpha: Math.random() * .55 + .25
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,250,244,${f.alpha})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.speed;
      f.x += f.drift + Math.sin(f.y * .012) * .25;
      if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
      if (f.x < -5) f.x = width + 5;
      if (f.x > width + 5) f.x = -5;
    }
    if (!reduceMotion && !document.hidden) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });
  if (!reduceMotion) requestAnimationFrame(draw);
  else {
    // Static, sparse snow for visitors who prefer reduced motion.
    flakes.slice(0, 25).forEach(f => {
      ctx.beginPath(); ctx.fillStyle = "rgba(255,250,244,.55)";
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    });
  }
})();
