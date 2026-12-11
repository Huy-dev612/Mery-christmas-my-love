// Lightweight canvas fireworks + heart particles, triggered by final button
(() => {
  const canvas = document.getElementById("fireworksCanvas");
  const ctx = canvas.getContext("2d");
  const button = document.getElementById("fireworksButton");
  let width = 0, height = 0, particles = [], animationId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + "px"; canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  function burst(x, y, heart = false) {
    const amount = heart ? 24 : 55;
    const hue = heart ? 345 : 35 + Math.random() * 35;
    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount;
      const speed = heart ? 1.5 + Math.random() * 2 : 1.2 + Math.random() * 4;
      particles.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 1, decay: .009 + Math.random() * .012,
        size: heart ? 2.3 : 1.5 + Math.random() * 2,
        color: `hsl(${hue + Math.random() * 25}, 85%, ${65 + Math.random() * 20}%)`,
        symbol: heart ? "♥" : ""
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      p.vy += .018; p.vx *= .99; p.life -= p.decay;
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.symbol) {
        ctx.fillStyle = p.color;
        ctx.font = `${p.size * 5}px serif`;
        ctx.fillText(p.symbol, p.x, p.y);
      } else {
        ctx.beginPath(); ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
    if (particles.length) animationId = requestAnimationFrame(animate);
    else { cancelAnimationFrame(animationId); animationId = null; }
  }

  button.addEventListener("click", () => {
    const centerX = width / 2;
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        burst(width * (.18 + Math.random() * .64), height * (.18 + Math.random() * .48));
      }, i * 260);
    }
    setTimeout(() => burst(centerX, height * .38, true), 500);
    if (!animationId) animationId = requestAnimationFrame(animate);
    if (window.showToast) window.showToast("Bầu trời này dành riêng cho em yêu! ❤️");
  });
})();
