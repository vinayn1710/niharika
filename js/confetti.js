/* ==========================================================================
   CONFETTI & PARTICLE CANVAS ENGINE (HARDWARE ACCELERATED 60FPS)
   Pre-rendered offscreen canvas caching for lag-free performance
   ========================================================================== */

class ParticleEngine {
  constructor() {
    this.canvas = document.getElementById('bgCanvas');
    this.ctx = this.canvas.getContext('2d', { alpha: true, desynchronized: true });
    this.bgParticles = [];
    this.confettiParticles = [];
    this.symbols = ['💖', '💕', '🐾', '✨', '🌸', '🎂'];
    this.symbolCache = {};
    this.isPaused = false;
    
    this.createSymbolCache();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    document.addEventListener('visibilitychange', () => {
      this.isPaused = document.hidden;
    });

    this.initBgParticles();
    requestAnimationFrame((t) => this.animate(t));
  }

  createSymbolCache() {
    this.symbolCache = {};
    const baseSize = 40;
    this.symbols.forEach(sym => {
      const offCanvas = document.createElement('canvas');
      offCanvas.width = baseSize;
      offCanvas.height = baseSize;
      const oCtx = offCanvas.getContext('2d');
      oCtx.font = '28px sans-serif';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';
      oCtx.fillText(sym, baseSize / 2, baseSize / 2);
      this.symbolCache[sym] = offCanvas;
    });
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  initBgParticles() {
    this.bgParticles = [];
    // Full rich background particle density (up to 20 particles)
    const particleCount = Math.min(20, Math.max(10, Math.floor(window.innerWidth / 70)));
    for (let i = 0; i < particleCount; i++) {
      const size = Math.floor(18 + Math.random() * 16);
      this.bgParticles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: size,
        symbol: this.symbols[Math.floor(Math.random() * this.symbols.length)],
        speedY: 0.3 + Math.random() * 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        swayAngle: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.02,
        opacity: 0.25 + Math.random() * 0.45
      });
    }
  }

  triggerConfetti() {
    // Full rich celebratory confetti burst (35 particles per burst)
    if (this.confettiParticles.length > 50) {
      this.confettiParticles.splice(0, this.confettiParticles.length - 20);
    }
    for (let i = 0; i < 35; i++) {
      const size = Math.floor(20 + Math.random() * 20);
      this.confettiParticles.push({
        x: this.canvas.width / 2,
        y: this.canvas.height / 2,
        symbol: this.symbols[Math.floor(Math.random() * this.symbols.length)],
        size: size,
        vx: (Math.random() - 0.5) * 14,
        vy: -9 - Math.random() * 10,
        gravity: 0.35,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.15,
        opacity: 1
      });
    }
  }

  animate(currentTime) {
    if (this.isPaused) {
      requestAnimationFrame((t) => this.animate(t));
      return;
    }

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 1. Render floating background particles with graceful sway using fast drawImage
    for (let i = 0; i < this.bgParticles.length; i++) {
      const p = this.bgParticles[i];
      p.y -= p.speedY;
      p.swayAngle += p.swaySpeed;
      p.x += p.speedX + Math.sin(p.swayAngle) * 0.45;

      if (p.y < -40) {
        p.y = this.canvas.height + 40;
        p.x = Math.random() * this.canvas.width;
      }

      const img = this.symbolCache[p.symbol];
      if (img) {
        this.ctx.globalAlpha = p.opacity;
        this.ctx.drawImage(img, p.x, p.y, p.size, p.size);
      }
    }

    // 2. Render active confetti burst using fast drawImage
    for (let i = this.confettiParticles.length - 1; i >= 0; i--) {
      const c = this.confettiParticles[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += c.gravity;
      c.rotation += c.rotSpeed;
      c.opacity -= 0.015;

      if (c.opacity <= 0 || c.y > this.canvas.height + 50) {
        this.confettiParticles.splice(i, 1);
        continue;
      }

      const img = this.symbolCache[c.symbol];
      if (img) {
        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, c.opacity);
        this.ctx.translate(c.x, c.y);
        this.ctx.rotate(c.rotation);
        this.ctx.drawImage(img, -c.size / 2, -c.size / 2, c.size, c.size);
        this.ctx.restore();
      }
    }

    requestAnimationFrame((t) => this.animate(t));
  }
}

// Instantiate Global Engine
let particleEngine;
window.addEventListener('DOMContentLoaded', () => {
  particleEngine = new ParticleEngine();
});
