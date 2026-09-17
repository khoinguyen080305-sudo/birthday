/**
 * ROMANTIC BIRTHDAY WEB EXPERIENCE
 * Dedicated to: Ngô Nguyễn Thúy Vy (Cucdang) - 18/09/2005
 */

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const introScreen = document.getElementById("introScreen");
  const openGiftBtn = document.getElementById("openGiftBtn");
  const mainSanctuary = document.getElementById("mainSanctuary");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const audio = document.getElementById("birthdayAudio");

  const cakeInteractive = document.getElementById("cakeInteractive");
  const candleFlame = document.getElementById("candleFlame");
  const candleSmoke = document.getElementById("candleSmoke");
  const cakeTouchHint = document.getElementById("cakeTouchHint");
  const heroMessage = document.getElementById("heroMessage");

  const galleryTrack = document.getElementById("galleryTrack");
  const galleryPrevBtn = document.getElementById("galleryPrevBtn");
  const galleryNextBtn = document.getElementById("galleryNextBtn");
  const galleryIndicators = document.getElementById("galleryIndicators");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  const romanticToast = document.getElementById("romanticToast");
  const toastText = document.getElementById("toastText");

  // Memory Gallery Data (8 Photos)
  const memories = [
    { src: "birthday-1.jpg", caption: "Cucdang tuổi 21 thật rạng rỡ và xinh đẹp 💖" },
    { src: "birthday-2.jpg", caption: "Nụ cười tỏa nắng làm tan chảy trái tim ox 🌸" },
    { src: "birthday-3.jpg", caption: "Luôn vui tươi và hạnh phúc như này em nhé ✨" },
    { src: "birthday-4.jpg", caption: "Gương mặt đáng yêu nhất trên thế giới 🥰" },
    { src: "birthday-5.jpg", caption: "Công chúa nhỏ của ox 👑" },
    { src: "birthday-6.jpg", caption: "Khoảnh khắc nào bên em cũng thật bình yên 🍀" },
    { src: "birthday-7.jpg", caption: "Chúc em tuổi mới vạn sự may mắn và thành công 💫" },
    { src: "birthday-8.jpg", caption: "Mãi yêu em, chúc mừng sinh nhật Cucdang! 🎉" }
  ];

  let candleExtinguished = false;

  // ==========================================
  // 1. AMBIENT STARFIELD & METEOR ENGINE
  // ==========================================
  const starCanvas = document.getElementById("starfieldCanvas");
  const sCtx = starCanvas ? starCanvas.getContext("2d") : null;
  let stars = [];
  let meteors = [];

  function resizeStarfield() {
    if (!starCanvas) return;
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    const starCount = Math.min(100, Math.floor(window.innerWidth / 12));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      radius: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.7 + 0.3,
      twinkleSpeed: Math.random() * 0.015 + 0.005
    }));
  }

  function spawnMeteor() {
    if (Math.random() < 0.012 && meteors.length < 2) {
      meteors.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * (starCanvas.height * 0.4),
        length: Math.random() * 70 + 40,
        speed: Math.random() * 8 + 5,
        alpha: 1
      });
    }
  }

  function drawStarfield() {
    if (!sCtx) return;
    sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

    // Render Twinkling Stars
    stars.forEach(s => {
      s.alpha += s.twinkleSpeed;
      if (s.alpha > 1 || s.alpha < 0.2) s.twinkleSpeed = -s.twinkleSpeed;

      sCtx.beginPath();
      sCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      sCtx.fillStyle = `rgba(255, 235, 200, ${s.alpha})`;
      sCtx.fill();
    });

    // Render Shooting Stars
    spawnMeteor();
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.speed;
      m.y += m.speed * 0.6;
      m.alpha -= 0.015;

      const grad = sCtx.createLinearGradient(m.x, m.y, m.x - m.length, m.y - m.length * 0.6);
      grad.addColorStop(0, `rgba(255, 220, 160, ${m.alpha})`);
      grad.addColorStop(1, 'rgba(255, 220, 160, 0)');

      sCtx.beginPath();
      sCtx.moveTo(m.x, m.y);
      sCtx.lineTo(m.x - m.length, m.y - m.length * 0.6);
      sCtx.strokeStyle = grad;
      sCtx.lineWidth = 1.8;
      sCtx.stroke();

      if (m.alpha <= 0 || m.x > starCanvas.width || m.y > starCanvas.height) {
        meteors.splice(i, 1);
      }
    }

    requestAnimationFrame(drawStarfield);
  }

  window.addEventListener("resize", resizeStarfield);
  resizeStarfield();
  drawStarfield();

  // ==========================================
  // 2. FLOATING SKY LANTERNS SYSTEM
  // ==========================================
  const lanternCanvas = document.getElementById("lanternCanvas");
  const lCtx = lanternCanvas ? lanternCanvas.getContext("2d") : null;
  let lanterns = [];

  function resizeLanterns() {
    if (!lanternCanvas) return;
    lanternCanvas.width = window.innerWidth;
    lanternCanvas.height = window.innerHeight;
  }

  class SkyLantern {
    constructor(text = "", isCustom = false) {
      this.x = isCustom ? window.innerWidth / 2 + (Math.random() * 80 - 40) : Math.random() * window.innerWidth;
      this.y = isCustom ? window.innerHeight - 80 : window.innerHeight + Math.random() * 200;
      this.width = isCustom ? 40 : Math.random() * 14 + 18;
      this.height = this.width * 1.35;
      this.speedY = isCustom ? Math.random() * 1.2 + 2.0 : Math.random() * 0.6 + 0.4;
      this.swaySpeed = Math.random() * 0.02 + 0.01;
      this.swayAmount = Math.random() * 1.2 + 0.6;
      this.angle = Math.random() * Math.PI * 2;
      this.text = text;
      this.isCustom = isCustom;
      this.alpha = 1;
    }

    update() {
      this.y -= this.speedY;
      this.angle += this.swaySpeed;
      this.x += Math.sin(this.angle) * this.swayAmount;
      if (!this.isCustom && this.y < -100) {
        this.y = window.innerHeight + 100;
        this.x = Math.random() * window.innerWidth;
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);

      // Warm Lantern Halo
      const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.width * 1.6);
      glow.addColorStop(0, 'rgba(255, 215, 120, 0.7)');
      glow.addColorStop(0.5, 'rgba(255, 133, 161, 0.25)');
      glow.addColorStop(1, 'rgba(255, 133, 161, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.width * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Lantern Body Shape
      ctx.beginPath();
      ctx.moveTo(this.x - this.width / 2, this.y - this.height / 2);
      ctx.quadraticCurveTo(this.x, this.y - this.height / 2 - 6, this.x + this.width / 2, this.y - this.height / 2);
      ctx.lineTo(this.x + this.width * 0.4, this.y + this.height / 2);
      ctx.quadraticCurveTo(this.x, this.y + this.height / 2 + 4, this.x - this.width * 0.4, this.y + this.height / 2);
      ctx.closePath();

      const grad = ctx.createLinearGradient(this.x, this.y - this.height / 2, this.x, this.y + this.height / 2);
      grad.addColorStop(0, '#ffe8a3');
      grad.addColorStop(0.5, '#ff9ebb');
      grad.addColorStop(1, '#8338ec');
      ctx.fillStyle = grad;
      ctx.fill();

      // Inner Flame Core
      ctx.beginPath();
      ctx.arc(this.x, this.y + this.height * 0.28, this.width * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#ffe8a3';
      ctx.fill();

      // Wish Tag if custom
      if (this.text) {
        ctx.font = '600 12.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(0,0,0,0.8)';
        ctx.fillText(`✨ ${this.text} ✨`, this.x, this.y - this.height / 2 - 10);
      }

      ctx.restore();
    }
  }

  function initAmbientLanterns() {
    lanterns = Array.from({ length: 12 }, () => new SkyLantern());
  }

  function animateLanterns() {
    if (!lCtx) return;
    lCtx.clearRect(0, 0, lanternCanvas.width, lanternCanvas.height);

    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.update();
      l.draw(lCtx);
      if (l.isCustom && l.y < -150) {
        lanterns.splice(i, 1);
      }
    }
    requestAnimationFrame(animateLanterns);
  }

  window.addEventListener("resize", resizeLanterns);
  resizeLanterns();
  initAmbientLanterns();
  animateLanterns();

  // ==========================================
  // 3. FESTIVE FIREWORKS CELEBRATION ENGINE
  // ==========================================
  const fwCanvas = document.getElementById("fireworksCanvas");
  const fwCtx = fwCanvas ? fwCanvas.getContext("2d") : null;
  let fireworks = [];

  function resizeFireworks() {
    if (!fwCanvas) return;
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }

  class FireworkParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.02 + 0.012;
      this.gravity = 0.07;
      this.radius = Math.random() * 2.2 + 1.0;
    }
    update() {
      this.vx *= 0.96;
      this.vy *= 0.96;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    }
    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  function launchExplosion(cx, cy) {
    const colors = ["#ffd166", "#ff85a1", "#ffccd5", "#c77dff", "#ffffff"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 45; i++) {
      fireworks.push(new FireworkParticle(cx, cy, color));
    }
  }

  function animateFireworks() {
    if (!fwCtx) return;
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

    for (let i = fireworks.length - 1; i >= 0; i--) {
      const p = fireworks[i];
      p.update();
      p.draw(fwCtx);
      if (p.alpha <= 0) fireworks.splice(i, 1);
    }
    if (fireworks.length > 0) requestAnimationFrame(animateFireworks);
  }

  function triggerFireworksShow(durationMs = 2800) {
    const interval = setInterval(() => {
      const rx = Math.random() * (fwCanvas.width * 0.8) + (fwCanvas.width * 0.1);
      const ry = Math.random() * (fwCanvas.height * 0.4) + (fwCanvas.height * 0.08);
      launchExplosion(rx, ry);
      animateFireworks();
    }, 280);

    setTimeout(() => clearInterval(interval), durationMs);
  }

  window.addEventListener("resize", resizeFireworks);
  resizeFireworks();

  // ==========================================
  // 4. MUSIC CONTROLLER & PRELUDE UNLOCK
  // ==========================================
  function playMusic() {
    audio.play().then(() => {
      musicToggleBtn.classList.add("playing");
    }).catch(() => {
      musicToggleBtn.classList.remove("playing");
    });
  }

  function toggleMusic() {
    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
      musicToggleBtn.classList.remove("playing");
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", toggleMusic);
  }

  if (openGiftBtn) {
    openGiftBtn.addEventListener("click", () => {
      introScreen.classList.add("hidden");
      mainSanctuary.classList.add("active");
      mainSanctuary.setAttribute("aria-hidden", "false");
      playMusic();
      triggerFireworksShow(3000);
    });
  }

  // ==========================================
  // 5. CAKE DIRECT TOUCH TO EXTINGUISH FLAME
  // ==========================================
  function showToast(msg) {
    if (!romanticToast || !toastText) return;
    toastText.textContent = msg;
    romanticToast.classList.add("show");
    setTimeout(() => romanticToast.classList.remove("show"), 3200);
  }

  function toggleCandleFlame(e) {
    if (e) e.stopPropagation();
    if (!candleFlame) return;

    if (candleExtinguished) {
      // Re-light the candle
      candleExtinguished = false;
      candleFlame.classList.remove("extinguished");
      candleFlame.style.display = "block";
      candleFlame.style.opacity = "1";
      if (candleSmoke) candleSmoke.classList.remove("active");
      if (cakeTouchHint) cakeTouchHint.textContent = "✨ Chạm nhẹ vào ngọn nến để thổi tắt ✨";
      showToast("✨ Nến sinh nhật đã được thắp sáng lại! 🎂");
    } else {
      // Extinguish the candle
      candleExtinguished = true;
      candleFlame.classList.add("extinguished");
      candleFlame.style.display = "none";
      candleFlame.style.opacity = "0";
      if (candleSmoke) candleSmoke.classList.add("active");
      if (cakeTouchHint) cakeTouchHint.textContent = "💖 Đã thổi tắt nến! Chạm lần nữa để thắp lại 🎂";
      if (heroMessage) heroMessage.textContent = "✨ \"Mong mọi điều ước tuổi 21 của Cucdang đều thành hiện thực!\" ✨";

      // Launch a sky lantern & celebratory sparks
      lanterns.push(new SkyLantern("Chúc mừng sinh nhật Cucdang!", true));
      triggerFireworksShow(3200);
      showToast("🎂 Chúc mừng sinh nhật tuổi 21 rực rỡ, Cucdang! 💖");
    }
  }

  if (cakeInteractive) {
    cakeInteractive.addEventListener("click", toggleCandleFlame);
  }
  const candleWrapper = document.getElementById("candleWrapper");
  if (candleWrapper) {
    candleWrapper.addEventListener("click", toggleCandleFlame);
  }
  const cakeElement = document.getElementById("cakeElement");
  if (cakeElement) {
    cakeElement.addEventListener("click", toggleCandleFlame);
  }

  // ==========================================
  // 6. MEMORY GALLERY & CAROUSEL
  // ==========================================
  function renderGallery() {
    if (!galleryTrack) return;
    galleryTrack.innerHTML = "";
    galleryIndicators.innerHTML = "";

    memories.forEach((mem, index) => {
      // Card Item
      const item = document.createElement("div");
      item.className = "memory-item";
      item.innerHTML = `
        <div class="memory-img-box">
          <img src="assets/images/${mem.src}" alt="${mem.caption}" loading="lazy" onerror="this.src='data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgPlaceholder(index))}';">
        </div>
        <p class="memory-caption">${mem.caption}</p>
      `;

      item.addEventListener("click", () => openLightbox(index));
      galleryTrack.appendChild(item);

      // Indicator Dot
      const dot = document.createElement("div");
      dot.className = `indicator-dot ${index === 0 ? "active" : ""}`;
      dot.addEventListener("click", () => {
        const cardWidth = 284; // width + gap
        galleryTrack.scrollTo({ left: index * cardWidth, behavior: "smooth" });
      });
      galleryIndicators.appendChild(dot);
    });

    // Update active indicator on scroll
    galleryTrack.addEventListener("scroll", () => {
      const scrollPos = galleryTrack.scrollLeft;
      const cardWidth = 284;
      const activeIdx = Math.round(scrollPos / cardWidth);
      document.querySelectorAll(".indicator-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === activeIdx);
      });
    });
  }

  function svgPlaceholder(index) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#ff85a1"/><stop offset="1" stop-color="#ffd166"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="24" font-family="sans-serif">Kỷ Niệm ${index + 1} 💖</text></svg>`;
  }

  if (galleryPrevBtn && galleryNextBtn && galleryTrack) {
    galleryPrevBtn.addEventListener("click", () => {
      galleryTrack.scrollBy({ left: -300, behavior: "smooth" });
    });
    galleryNextBtn.addEventListener("click", () => {
      galleryTrack.scrollBy({ left: 300, behavior: "smooth" });
    });
  }

  // Lightbox Modal
  function openLightbox(index) {
    const mem = memories[index];
    lightboxImg.src = `assets/images/${mem.src}`;
    lightboxImg.onerror = () => lightboxImg.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgPlaceholder(index))}`;
    lightboxCaption.textContent = mem.caption;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  // ==========================================
  // 7. SUBTLE CURSOR STARDUST
  // ==========================================
  let lastSparkTime = 0;
  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastSparkTime < 50) return;
    lastSparkTime = now;

    const spark = document.createElement("span");
    spark.textContent = Math.random() > 0.5 ? "✦" : "✨";
    spark.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      color: #ffd166;
      font-size: ${Math.random() * 8 + 8}px;
      pointer-events: none;
      z-index: 120;
      opacity: 0.8;
      filter: drop-shadow(0 0 6px rgba(255,209,102,0.6));
      animation: stardustFade 0.8s ease-out forwards;
    `;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 800);
  });

  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes stardustFade {
      0% { transform: translate(0, 0) scale(1); opacity: 0.9; }
      100% { transform: translate(${(Math.random() - 0.5) * 20}px, -20px) scale(0); opacity: 0; }
    }
  `;
  document.head.appendChild(styleSheet);

  // Initialize
  renderGallery();
});
