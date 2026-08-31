// Helper selector
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// DOM Elements
const intro = $("#intro"), experience = $("#experience"), openBtn = $("#openBtn"), wishBtn = $("#wishBtn");
const heroName = $("#heroName"), heroQuote = $("#heroQuote");
const toast = $("#toast"), toastMessage = $("#toastMessage"), flash = $("#flash");
const themeBtn = $("#themeBtn"), musicBtn = $("#musicBtn"), audio = $("#birthdayAudio");
const memoryOrbit = $("#memoryOrbit"), modal = $("#modal"), modalImage = $("#modalImage"), modalCaption = $("#modalCaption");
const modalClose = $("#modalClose"), prevBtn = $("#prevBtn"), nextBtn = $("#nextBtn");
const customWishInput = $("#customWishInput"), clearWishBtn = $("#clearWishBtn");
const wishListBtn = $("#wishListBtn"), wishListModal = $("#wishListModal"), wishModalClose = $("#wishModalClose");
const wishListContainer = $("#wishListContainer"), clearAllWishesBtn = $("#clearAllWishesBtn");
const fortuneBtn = $("#fortuneBtn"), fortuneModal = $("#fortuneModal"), fortuneClose = $("#fortuneClose");
const fortuneGrid = $("#fortuneGrid"), fortuneResultText = $("#fortuneResultText");
const rabbitContainer = $("#rabbitContainer"), rabbitSpeech = $("#rabbitSpeech");

// Memory Gallery List
const memories = [
  ["birthday-1.jpg", "Cucdang tuổi 21 thật rạng rỡ 💖"],
  ["birthday-2.jpg", "Cucdang thật xinh đẹp và đáng yêu quá đi 🌕"],
  ["birthday-3.jpg", "Cucdang hãy luôn tươi cười như vậy nhé ✨"],
  ["birthday-4.jpg", "Cucdang thấy cưng quá 🌸"],
  ["birthday-5.jpg", "Cute quá đi Cucdang 👑"],
  ["birthday-6.jpg", "Cucdang là bà cụ non mới nở 🍀"],
  ["birthday-7.jpg", "Mãi luôn vui vẻ và bình an Cucdang nhé 🥰"],
  ["birthday-8.jpg", "Hun mín 😚 Chúc mừng sinh nhật Cucdang! 🎉"]
];

// Local wishes storage
let wishHistory = JSON.parse(localStorage.getItem("thuyVyLunarBirthdayWishes") || "[]");

// ----------------------------------------------------
// 1. STARFIELD & METEOR CANVAS ENGINE
// ----------------------------------------------------
const starCanvas = $("#starfieldCanvas");
const sCtx = starCanvas ? starCanvas.getContext("2d") : null;
let stars = [], meteors = [];

function resizeStarfield() {
  if (!starCanvas) return;
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  initStars();
}

function initStars() {
  stars = Array.from({ length: Math.min(120, Math.floor(window.innerWidth / 10)) }, () => ({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    r: Math.random() * 1.8 + 0.4,
    alpha: Math.random() * 0.8 + 0.2,
    speed: Math.random() * 0.02 + 0.005
  }));
}

function spawnMeteor() {
  if (Math.random() < 0.02) {
    meteors.push({
      x: Math.random() * starCanvas.width,
      y: Math.random() * (starCanvas.height * 0.4),
      length: Math.random() * 80 + 40,
      speed: Math.random() * 10 + 6,
      alpha: 1
    });
  }
}

function drawStarfield() {
  if (!sCtx) return;
  sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

  // Draw Stars
  stars.forEach(s => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.2) s.speed = -s.speed;

    sCtx.beginPath();
    sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sCtx.fillStyle = `rgba(255, 245, 220, ${s.alpha})`;
    sCtx.fill();
  });

  // Draw Shooting Stars / Meteors
  spawnMeteor();
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.x += m.speed;
    m.y += m.speed * 0.6;
    m.alpha -= 0.015;

    const grad = sCtx.createLinearGradient(m.x, m.y, m.x - m.length, m.y - m.length * 0.6);
    grad.addColorStop(0, `rgba(255, 225, 160, ${m.alpha})`);
    grad.addColorStop(1, 'rgba(255, 225, 160, 0)');

    sCtx.beginPath();
    sCtx.moveTo(m.x, m.y);
    sCtx.lineTo(m.x - m.length, m.y - m.length * 0.6);
    sCtx.strokeStyle = grad;
    sCtx.lineWidth = 2;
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


// ----------------------------------------------------
// 2. FLOATING SKY LANTERN CANVAS SYSTEM
// ----------------------------------------------------
const lanternCanvas = $("#lanternCanvas");
const lCtx = lanternCanvas ? lanternCanvas.getContext("2d") : null;
let lanterns = [];

function resizeLanterns() {
  if (!lanternCanvas) return;
  lanternCanvas.width = window.innerWidth;
  lanternCanvas.height = window.innerHeight;
}

class SkyLantern {
  constructor(text = "", isWish = false) {
    this.x = isWish ? window.innerWidth / 2 : Math.random() * window.innerWidth;
    this.y = isWish ? window.innerHeight - 80 : window.innerHeight + Math.random() * 200;
    this.width = isWish ? 42 : Math.random() * 16 + 22;
    this.height = this.width * 1.35;
    this.speedY = isWish ? Math.random() * 1.5 + 2.2 : Math.random() * 0.8 + 0.5;
    this.swaySpeed = Math.random() * 0.03 + 0.01;
    this.swayAmount = Math.random() * 1.5 + 0.5;
    this.angle = Math.random() * Math.PI * 2;
    this.text = text;
    this.isWish = isWish;
    this.alpha = 1;
  }

  update() {
    this.y -= this.speedY;
    this.angle += this.swaySpeed;
    this.x += Math.sin(this.angle) * this.swayAmount;
    if (!this.isWish && this.y < -100) {
      this.y = window.innerHeight + 100;
      this.x = Math.random() * window.innerWidth;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);

    // Lantern Glow
    const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.width * 1.8);
    glow.addColorStop(0, 'rgba(255, 213, 107, 0.8)');
    glow.addColorStop(0.5, 'rgba(255, 122, 162, 0.3)');
    glow.addColorStop(1, 'rgba(255, 122, 162, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.width * 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Lantern Body Shape
    ctx.beginPath();
    ctx.moveTo(this.x - this.width / 2, this.y - this.height / 2);
    ctx.quadraticCurveTo(this.x, this.y - this.height / 2 - 8, this.x + this.width / 2, this.y - this.height / 2);
    ctx.lineTo(this.x + this.width * 0.4, this.y + this.height / 2);
    ctx.quadraticCurveTo(this.x, this.y + this.height / 2 + 5, this.x - this.width * 0.4, this.y + this.height / 2);
    ctx.closePath();

    const grad = ctx.createLinearGradient(this.x, this.y - this.height / 2, this.x, this.y + this.height / 2);
    grad.addColorStop(0, '#ffe8a3');
    grad.addColorStop(0.4, '#ff9ebb');
    grad.addColorStop(1, '#9d4edd');
    ctx.fillStyle = grad;
    ctx.fill();

    // Inner Flame Core
    ctx.beginPath();
    ctx.arc(this.x, this.y + this.height * 0.3, this.width * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#ffe8a3';
    ctx.fill();

    // Wish Text Tag
    if (this.text) {
      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#000000';
      ctx.fillText(`✨ ${this.text} ✨`, this.x, this.y - this.height / 2 - 12);
    }

    ctx.restore();
  }
}

function initAmbientLanterns() {
  lanterns = Array.from({ length: 18 }, () => new SkyLantern());
}

function animateLanterns() {
  if (!lCtx) return;
  lCtx.clearRect(0, 0, lanternCanvas.width, lanternCanvas.height);

  for (let i = lanterns.length - 1; i >= 0; i--) {
    const l = lanterns[i];
    l.update();
    l.draw(lCtx);
    if (l.isWish && l.y < -150) {
      lanterns.splice(i, 1);
    }
  }
  requestAnimationFrame(animateLanterns);
}
window.addEventListener("resize", resizeLanterns);
resizeLanterns();
initAmbientLanterns();
animateLanterns();


// ----------------------------------------------------
// 3. FIREWORKS ENGINE
// ----------------------------------------------------
const fwCanvas = $("#fireworksCanvas");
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
    const speed = Math.random() * 7 + 2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.decay = Math.random() * 0.02 + 0.015;
    this.gravity = 0.08;
    this.radius = Math.random() * 2.5 + 1.2;
  }
  update() {
    this.vx *= 0.97;
    this.vy *= 0.97;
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
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function launchExplosion(cx, cy) {
  const colors = ["#ffd56b", "#ff9ebb", "#9d4edd", "#72efdd", "#ffffff"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 50; i++) {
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

function triggerFireworksShow(durationMs = 3500) {
  const interval = setInterval(() => {
    const rx = Math.random() * (fwCanvas.width * 0.8) + (fwCanvas.width * 0.1);
    const ry = Math.random() * (fwCanvas.height * 0.45) + (fwCanvas.height * 0.05);
    launchExplosion(rx, ry);
    animateFireworks();
  }, 280);

  setTimeout(() => clearInterval(interval), durationMs);
}
window.addEventListener("resize", resizeFireworks);
resizeFireworks();


// ----------------------------------------------------
// 4. ORBITING MEMORY GALLERY
// ----------------------------------------------------
function makeMemories() {
  if (!memoryOrbit) return;
  memoryOrbit.innerHTML = "";
  const radiusX = Math.min(innerWidth * 0.42, 380);
  const radiusY = Math.min(innerHeight * 0.16, 120);

  memories.forEach((m, i) => {
    const el = document.createElement("div");
    el.className = "memory-card";
    const angle = (i / memories.length) * Math.PI * 2;
    el.style.left = `calc(50% + ${Math.cos(angle) * radiusX}px)`;
    el.style.top = `calc(50% + ${Math.sin(angle) * radiusY}px)`;
    el.style.animationDelay = `${(i * 0.55).toFixed(2)}s`;
    el.style.animationDuration = `${3.8 + (i % 3) * 0.5}s`;
    el.innerHTML = `<img src="assets/images/${m[0]}" alt="${m[1]}" onerror="this.src='data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgPlaceholder(i))}'">`;
    el.addEventListener("click", () => openModal(i));
    memoryOrbit.appendChild(el);
  });
}

function svgPlaceholder(i) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#ffd56b"/><stop offset="1" stop-color="#9d4edd"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="48%" text-anchor="middle" fill="white" font-size="28" font-family="sans-serif">Cucdang ✨ ${i+1}</text><text x="50%" y="56%" text-anchor="middle" fill="white" font-size="16" font-family="sans-serif">18-09-2005</text></svg>`;
}

// Lightbox Controls
let currentMemoryIndex = 0;
function openModal(i) {
  currentMemoryIndex = i;
  modalImage.src = `assets/images/${memories[i][0]}`;
  modalImage.onerror = () => modalImage.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svgPlaceholder(i));
  modalCaption.textContent = memories[i][1];
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
function moveModal(d) {
  currentMemoryIndex = (currentMemoryIndex + d + memories.length) % memories.length;
  openModal(currentMemoryIndex);
}
if (modalClose) modalClose.onclick = closeModal;
if (prevBtn) prevBtn.onclick = () => moveModal(-1);
if (nextBtn) nextBtn.onclick = () => moveModal(1);
if (modal) modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });


// ----------------------------------------------------
// 5. CANDLE BLOW & SKY LANTERN WISH RELEASE
// ----------------------------------------------------
function showToast(msg) {
  if (!toastMessage) return;
  toastMessage.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}

function blowCandleAndReleaseWish() {
  const wishText = (customWishInput && customWishInput.value.trim()) 
    ? customWishInput.value.trim() 
    : "Mong tuổi 21 sẽ mang lại cho Cucdang ngập tràn may mắn, niềm vui và thành công!";

  // Save wish to local storage
  const wishObj = {
    id: Date.now(),
    text: wishText,
    time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
  };
  wishHistory.unshift(wishObj);
  localStorage.setItem("thuyVyLunarBirthdayWishes", JSON.stringify(wishHistory));
  updateWishListUI();

  // 1. Toast Notification
  showToast("✨ Điều ước của Cucdang đã được thả bay lên Hằng Nga! 🏮");

  // 2. Extinguish candle flames & Smoke
  const flames = $$(".flame");
  const smoke = $("#smoke");
  flames.forEach(f => {
    f.style.opacity = "0";
    f.style.transform = "translateX(-50%) scale(0.2)";
  });
  if (smoke) smoke.style.opacity = "1";

  // 3. Release Floating Sky Lantern
  lanterns.push(new SkyLantern(wishText, true));

  // 4. Fireworks celebration show
  triggerFireworksShow(4000);

  // 5. Jade Rabbit reaction
  if (rabbitSpeech) {
    rabbitSpeech.textContent = "Điều ước đã bay tới ánh trăng rồi nè! 🏮✨";
    rabbitSpeech.classList.add("show");
  }

  // Update Hero Quote
  setTimeout(() => {
    if (heroQuote) heroQuote.textContent = `"${wishText}" ✨`;
  }, 1200);
}

if (wishBtn) wishBtn.onclick = blowCandleAndReleaseWish;
if (clearWishBtn) {
  clearWishBtn.onclick = () => {
    customWishInput.value = "";
    customWishInput.focus();
  };
}
if (customWishInput) {
  customWishInput.addEventListener("keydown", e => {
    if (e.key === "Enter") blowCandleAndReleaseWish();
  });
}


// ----------------------------------------------------
// 6. FORTUNE CARDS DRAW (GIEO QUẺ TRĂNG RẰM)
// ----------------------------------------------------
const fortunes = [
  "🌸 Quẻ Thỏ Ngọc: Nhan sắc rực rỡ, luôn được mọi người yêu thương trân trọng!",
  "🌕 Quẻ Trăng Rằm: Mọi ước mơ tuổi 21 đều trọn vẹn và thành công viên mãn!",
  "💫 Quẻ Sao Băng: May mắn ngập tràn, tài lộc hanh thông và nhiều cơ hội lớn!",
  "🏮 Quẻ Hoa Đăng: Tâm hồn an yên, bình an và ngập tràn nụ cười hạnh phúc!"
];

if (fortuneGrid) {
  const fCards = $$(".f-card");
  fCards.forEach((card, idx) => {
    card.onclick = () => {
      fCards.forEach(c => c.classList.remove("flipped"));
      card.classList.add("flipped");
      launchExplosion(window.innerWidth / 2, window.innerHeight / 2);
      animateFireworks();
      if (fortuneResultText) fortuneResultText.textContent = fortunes[idx];
    };
  });
}

if (fortuneBtn) {
  fortuneBtn.onclick = () => {
    fortuneModal.classList.add("open");
    fortuneModal.setAttribute("aria-hidden", "false");
  };
}
if (fortuneClose) {
  fortuneClose.onclick = () => {
    fortuneModal.classList.remove("open");
    fortuneModal.setAttribute("aria-hidden", "true");
  };
}


// ----------------------------------------------------
// 7. WISH HISTORY MODAL UI & MANAGEMENT
// ----------------------------------------------------
function updateWishListUI() {
  if (!wishListContainer) return;
  if (wishHistory.length === 0) {
    wishListContainer.innerHTML = `<p class="empty-wishes">Chưa có điều ước nào được thả lên trời. Hãy viết ước nguyện đầu tiên nhé! 🏮</p>`;
    return;
  }
  wishListContainer.innerHTML = wishHistory.map((w, idx) => `
    <div class="wish-item">
      <span class="wish-item-text">🏮 "${w.text}"</span>
      <div class="wish-item-right">
        <span class="wish-item-time">${w.time}</span>
        <button class="delete-single-wish" onclick="deleteWish(${idx})" title="Xóa">🗑️</button>
      </div>
    </div>
  `).join("");
}

window.deleteWish = function(index) {
  wishHistory.splice(index, 1);
  localStorage.setItem("thuyVyLunarBirthdayWishes", JSON.stringify(wishHistory));
  updateWishListUI();
  showToast("Đã xóa điều ước!");
};

if (clearAllWishesBtn) {
  clearAllWishesBtn.onclick = () => {
    wishHistory = [];
    localStorage.setItem("thuyVyLunarBirthdayWishes", JSON.stringify([]));
    updateWishListUI();
    showToast("Đã xóa tất cả nhật ký ước nguyện! 🗑️");
  };
}

if (wishListBtn) {
  wishListBtn.onclick = () => {
    updateWishListUI();
    wishListModal.classList.add("open");
    wishListModal.setAttribute("aria-hidden", "false");
  };
}
if (wishModalClose) {
  wishModalClose.onclick = () => {
    wishListModal.classList.remove("open");
    wishListModal.setAttribute("aria-hidden", "true");
  };
}


// ----------------------------------------------------
// 8. JADE RABBIT INTERACTIVE REACTION
// ----------------------------------------------------
const rabbitQuotes = [
  "Cặp Thỏ Ngọc này là tượng trưng cho ox dành cho cucdang dù ở đâu ox cũng ở bên bx! 🐰💖🐰",
  "Hai chú Thỏ Ngọc gửi trọn yêu thương và may mắn tới Cucdang! 🍡✨",
  "Chúc Cucdang tuổi mới luôn đong đầy niềm vui và hạnh phúc! 🌸🌕",
  "Tuổi 21 thật rực rỡ, vạn sự như ý nhé Cucdang! 🎉🐰"
];

if (rabbitContainer) {
  rabbitContainer.onclick = () => {
    const q = rabbitQuotes[Math.floor(Math.random() * rabbitQuotes.length)];
    if (rabbitSpeech) {
      rabbitSpeech.textContent = q;
      rabbitSpeech.classList.add("show");
      setTimeout(() => rabbitSpeech.classList.remove("show"), 3500);
    }
    launchExplosion(window.innerWidth * 0.75, window.innerHeight * 0.25);
    animateFireworks();
  };
}


// ----------------------------------------------------
// 9. AUDIO & THEME TOGGLE & INTRO GATEWAY
// ----------------------------------------------------
if (musicBtn) {
  musicBtn.classList.add("muted");
}

function playMusic() {
  audio.play().then(() => {
    musicBtn.classList.remove("muted");
    musicBtn.classList.add("playing");
    localStorage.setItem("thuyVyMusic", "on");
  }).catch(() => {
    musicBtn.classList.remove("playing");
    musicBtn.classList.add("muted");
  });
}

if (musicBtn) {
  musicBtn.onclick = () => {
    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
      musicBtn.classList.remove("playing");
      musicBtn.classList.add("muted");
      localStorage.setItem("thuyVyMusic", "off");
    }
  };
}

if (openBtn) {
  openBtn.onclick = () => {
    intro.classList.add("hidden");
    experience.setAttribute("aria-hidden", "false");
    playMusic();
    triggerFireworksShow(3000);
  };
}

if (themeBtn) {
  themeBtn.onclick = () => {
    experience.classList.toggle("light-theme");
    const isLight = experience.classList.contains("light-theme");
    themeBtn.textContent = isLight ? "☀" : "☾";
  };
}


// ----------------------------------------------------
// 10. CURSOR STARDUST PARTICLES
// ----------------------------------------------------
let lastSparkTime = 0;
window.addEventListener("pointermove", e => {
  const now = performance.now();
  if (now - lastSparkTime < 45) return;
  lastSparkTime = now;

  const spark = document.createElement("i");
  spark.textContent = Math.random() > 0.5 ? "✦" : "✨";
  spark.style.cssText = `position:fixed;z-index:100;pointer-events:none;left:${e.clientX}px;top:${e.clientY}px;color:#ffd56b;font-size:${8+Math.random()*8}px;filter:drop-shadow(0 0 6px #ffd56b);animation:cursorFade 0.8s ease-out forwards`;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 800);
});

const cursorStyle = document.createElement("style");
cursorStyle.textContent = "@keyframes cursorFade{to{transform:translate(${(Math.random()-0.5)*20}px,-25px) rotate(90deg) scale(0);opacity:0}}";
document.head.appendChild(cursorStyle);


// Initialize Page
makeMemories();
updateWishListUI();
