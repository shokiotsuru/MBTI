// ==========================================
// ARCANA TYPE — Pop Sparkle Particles
// ==========================================

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.getElementById('particles-container').appendChild(canvas);

let particles = [];
const particleCount = 40;
const colors = ['#FF6B9D', '#C084FC', '#4EEECA', '#FFD93D', '#FF8E72'];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
  constructor() {
    this.init();
  }

  init() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.opacity = Math.random() * 0.5 + 0.2;
    this.fadeSpeed = Math.random() * 0.01 + 0.005;
    this.isSparkle = Math.random() > 0.8;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.isSparkle) {
      this.opacity -= this.fadeSpeed;
      if (this.opacity <= 0) this.init();
    }

    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.init();
    }
  }

  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;

    if (this.isSparkle) {
      // Draw star shape
      const spikes = 4;
      const outerRadius = this.size * 2;
      const innerRadius = this.size * 0.5;
      let rot = Math.PI / 2 * 3;
      let x = this.x;
      let y = this.y;
      let step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(this.x, this.y - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = this.x + Math.cos(rot) * outerRadius;
        y = this.y + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = this.x + Math.cos(rot) * innerRadius;
        y = this.y + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(this.x, this.y - outerRadius);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

animate();
