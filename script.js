// Helper selector
const $ = s => document.querySelector(s);

// DOM Elements
const intro = $("#intro"), experience = $("#experience"), openBtn = $("#openBtn"), wishBtn = $("#wishBtn");
const heroTitle = $("#heroTitle"), heroSubtitle = $("#heroSubtitle"), heroSmall = $("#heroSmall");
const toast = $("#toast"), toastMessage = $("#toastMessage"), flash = $("#flash"), confetti = $("#confetti");
const themeBtn = $("#themeBtn"), musicBtn = $("#musicBtn"), audio = $("#birthdayAudio");
const memoryOrbit = $("#memoryOrbit"), modal = $("#modal"), modalImage = $("#modalImage"), modalCaption = $("#modalCaption");
const modalClose = $("#modalClose"), prevBtn = $("#prevBtn"), nextBtn = $("#nextBtn");
const sceneContainer = $("#sceneContainer"), customWishInput = $("#customWishInput"), clearWishBtn = $("#clearWishBtn");
const wishListBtn = $("#wishListBtn"), wishListModal = $("#wishListModal"), wishModalClose = $("#wishModalClose");
const wishListContainer = $("#wishListContainer"), clearAllWishesBtn = $("#clearAllWishesBtn");
const charSpeech = $("#charSpeech"), flyingWishContainer = $("#flyingWishContainer");

// Default memory items
const memories = [
  ["birthday-1.jpg", "Nhớ cái mặt thúi này quá 💕"],
  ["birthday-2.jpg", "Muốn hun cucdang quá chừng à 🌟"],
  ["birthday-3.jpg", "Nhớ cucdang quá đi thôi ✨"],
  ["birthday-4.jpg", "Ước gì ở cạnh cucdang ngay bây giờ 💖"],
  ["birthday-5.jpg", "Cute quá vậy con 🌸"],
  ["birthday-6.jpg", "Nhớ bà cụ non này quá 🍀"],
  ["birthday-7.jpg", "Thấy cưng quá con 🥰"],
  ["birthday-8.jpg", "Hun con nha 👑"]
];

// Local wishes log
let wishHistory = JSON.parse(localStorage.getItem("vipBirthdayWishes") || "[]");

// Generate Stars
function makeStars() {
  const s = $("#stars");
  if (!s) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 35; i++) {
    const x = document.createElement("span");
    x.style.cssText = `position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:${1+Math.random()*3}px;height:${1+Math.random()*3}px;border-radius:50%;background:#fff;opacity:${0.25+Math.random()*0.7};box-shadow:0 0 10px #fff;animation:twinkle ${1.5+Math.random()*3}s ease-in-out infinite alternate`;
    frag.appendChild(x);
  }
  s.appendChild(frag);
}

// Generate Floating Balloons
function makeBalloons() {
  const b = $("#balloons");
  if (!b) return;
  const colors = ["#ff7ebb", "#a478ff", "#ffdf73", "#60c5ff", "#ff9e9e"];
  colors.forEach((c, i) => {
    const el = document.createElement("i");
    el.style.cssText = `position:absolute;left:${6 + i * 20}%;bottom:-100px;width:44px;height:56px;border-radius:50% 50% 45% 45%;background:${c};opacity:.18;filter:blur(.2px);box-shadow:inset -7px -8px 10px rgba(0,0,0,.15);animation:balloonFloat ${12 + i * 2}s ${i * 0.9}s linear infinite`;
    b.appendChild(el);
  });
}

// Generate 360-Degree Spinning Memory Orbit Elements
function makeMemories() {
  if (!memoryOrbit) return;
  memoryOrbit.innerHTML = "";
  const radiusX = Math.min(innerWidth * 0.42, 390);
  const radiusY = Math.min(innerHeight * 0.18, 140); // Flatter 3D vertical depth to avoid overlapping text & controls
  memories.forEach((m, i) => {
    const el = document.createElement("button");
    el.className = "memory";
    const angle = (i / memories.length) * Math.PI * 2;
    el.style.left = `calc(50% + ${Math.cos(angle) * radiusX}px)`;
    el.style.top = `calc(50% + ${Math.sin(angle) * radiusY}px)`;
    el.innerHTML = `<img src="assets/images/${m[0]}" alt="${m[1]}" onerror="this.src='data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgPlaceholder(i))}'">`;
    el.dataset.index = i;
    el.addEventListener("click", () => openModal(i));
    memoryOrbit.appendChild(el);
  });
}

function svgPlaceholder(i) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="650"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#ff7ebb"/><stop offset="1" stop-color="#a478ff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="48%" text-anchor="middle" fill="white" font-size="34" font-family="sans-serif">Kỷ niệm ${i+1}</text><text x="50%" y="55%" text-anchor="middle" fill="white" font-size="18" font-family="sans-serif">Happy Birthday</text></svg>`;
}

// Memory Modal Controls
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

// Wish Input Controls
if (clearWishBtn) {
  clearWishBtn.onclick = () => {
    customWishInput.value = "";
    customWishInput.focus();
  };
}
if (customWishInput) {
  customWishInput.addEventListener("keydown", e => {
    if (e.key === "Enter") blowCandle();
  });
}

// Confetti burst
function burstConfetti() {
  confetti.innerHTML = "";
  const frag = document.createDocumentFragment();
  const colors = ["#ff7ebb", "#a478ff", "#ffdf73", "#ffffff", "#60c5ff", "#ff5e98"];
  for (let i = 0; i < 140; i++) {
    const p = document.createElement("i");
    p.className = "confetti-piece";
    p.style.background = colors[i % colors.length];
    p.style.left = `${Math.random() * 100}%`;
    p.style.setProperty("--x", `${(Math.random() - 0.5) * 350}px`);
    p.style.setProperty("--r", `${Math.random() * 1000 - 500}deg`);
    p.style.animationDelay = `${Math.random() * 0.7}s`;
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    frag.appendChild(p);
  }
  confetti.appendChild(frag);
  setTimeout(() => confetti.innerHTML = "", 4800);
}

// Advanced HTML5 Canvas Fireworks Engine
const fwCanvas = $("#fireworksCanvas");
const fwCtx = fwCanvas ? fwCanvas.getContext("2d") : null;
let fireworksParticles = [];
let isFireworksActive = false;

function resizeFwCanvas() {
  if (!fwCanvas) return;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeFwCanvas);
resizeFwCanvas();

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
    this.radius = Math.random() * 2.5 + 1;
  }
  update() {
    this.vx *= 0.98;
    this.vy *= 0.98;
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

function launchFireworksExplosion(cx, cy) {
  const colors = ["#ff7ebb", "#ffd700", "#a478ff", "#60c5ff", "#ffffff", "#ff4d8d"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 45; i++) {
    fireworksParticles.push(new FireworkParticle(cx, cy, color));
  }
}

function animateFireworks() {
  if (!fwCtx) return;
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

  for (let i = fireworksParticles.length - 1; i >= 0; i--) {
    const p = fireworksParticles[i];
    p.update();
    p.draw(fwCtx);
    if (p.alpha <= 0) {
      fireworksParticles.splice(i, 1);
    }
  }

  if (isFireworksActive || fireworksParticles.length > 0) {
    requestAnimationFrame(animateFireworks);
  }
}

function startFireworksShow(durationMs = 4000) {
  isFireworksActive = true;
  animateFireworks();

  const interval = setInterval(() => {
    const rx = Math.random() * (fwCanvas.width * 0.8) + (fwCanvas.width * 0.1);
    const ry = Math.random() * (fwCanvas.height * 0.4) + (fwCanvas.height * 0.05);
    launchFireworksExplosion(rx, ry);
  }, 260);

  setTimeout(() => {
    clearInterval(interval);
    isFireworksActive = false;
  }, durationMs);
}

// Sparkle Burst
function sparkleBurst() {
  const wrap = $("#sparkles");
  if (!wrap) return;
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("i");
    s.textContent = "✦";
    s.style.cssText = `position:absolute;left:50%;top:35%;color:#fff;font-size:${10+Math.random()*16}px;--x:${(Math.random()-.5)*550}px;--y:${(Math.random()-.5)*450}px;animation:burst .9s ease-out forwards;opacity:.9`;
    wrap.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

// Floating Heart Particles around Hugging Couple
function spawnCoupleHearts() {
  const container = $("#heartBubbles");
  if (!container) return;
  container.innerHTML = "";
  const hearts = ["💖", "💕", "✨", "💗", "🌸", "🥰"];
  for (let i = 0; i < 10; i++) {
    const h = document.createElement("span");
    h.textContent = hearts[i % hearts.length];
    h.style.cssText = `position:absolute;left:${15 + Math.random() * 70}%;top:${20 + Math.random() * 50}%;font-size:${14 + Math.random() * 16}px;animation:heartFloat 1.8s ease-out forwards;animation-delay:${i * 0.12}s`;
    container.appendChild(h);
    setTimeout(() => h.remove(), 2800);
  }
}

// Boy Hugs Girl Scene Trigger
function triggerBoyHugGirlScene() {
  sceneContainer.classList.add("hugged");
  spawnCoupleHearts();
  if (charSpeech) charSpeech.classList.add("show");
}

// Fly Wish Up & Camera Tracking Effect
function launchFlyingWishAnimation(wishText) {
  if (!flyingWishContainer) return;
  flyingWishContainer.innerHTML = "";

  // Create flying wish bubble
  const wishBubble = document.createElement("div");
  wishBubble.className = "flying-wish-bubble";
  wishBubble.textContent = `✨ ${wishText} ✨`;
  flyingWishContainer.appendChild(wishBubble);

  // Trigger camera pan-up effect
  experience.classList.add("camera-pan-up");

  // As the wish approaches the top stars (~3.2s)
  setTimeout(() => {
    sparkleBurst();
    startFireworksShow(4000);
  }, 2800);

  // Return camera smoothly after wish ascends into the sky
  setTimeout(() => {
    experience.classList.remove("camera-pan-up");
    wishBubble.remove();
  }, 4200);
}

// Show Toast Notification
function showToast(msg) {
  toastMessage.textContent = msg || "Điều ước của cucdang đã được gửi thành công! ✨";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}

// Main "Make a Wish" Handler
function blowCandle() {
  const wishText = (customWishInput && customWishInput.value.trim()) 
    ? customWishInput.value.trim() 
    : "Mong rằng tuổi mới sẽ mang đến cho cucdang thật nhiều hạnh phúc và niềm vui!";

  // Save wish to history
  const newWishObj = { id: Date.now(), text: wishText, time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) };
  wishHistory.unshift(newWishObj);
  localStorage.setItem("vipBirthdayWishes", JSON.stringify(wishHistory));
  updateWishListUI();

  // 1. Toast Notification
  showToast("✨ Điều ước của cucdang đã được gửi thành công! ✨");

  // 2. Extinguish candle flames & Smoke
  const flames = document.querySelectorAll(".flame");
  const smoke = $("#smoke");
  flames.forEach(f => {
    f.style.animation = "flame 0.08s ease-in-out infinite";
  });

  setTimeout(() => {
    flames.forEach(f => {
      f.style.opacity = "0";
      f.style.transform = "translateX(-50%) scale(0.2)";
    });
  }, 400);

  setTimeout(() => {
    if (smoke) smoke.style.opacity = "1";
  }, 450);

  // 3. Launch Wish Flying Up + Camera Tracking Effect!
  launchFlyingWishAnimation(wishText);

  // 4. Male Character Steps In & Warmly Hugs Female Character!
  setTimeout(() => {
    triggerBoyHugGirlScene();
    burstConfetti();
    if (flash) flash.classList.add("active");
  }, 800);

  // Update headers gently
  setTimeout(() => {
    heroTitle.textContent = "ĐIỀU ƯỚC ĐÃ GỬI TỚI VÌ SAO ✨";
    heroSubtitle.textContent = `"${wishText}"`;
    heroSmall.textContent = "Cảm ơn vì đã cùng tạo nên khoảnh khắc tuyệt vời này 💖";
  }, 2200);
}

// Wish History Modal UI & Deletion Features
function updateWishListUI() {
  if (!wishListContainer) return;
  if (wishHistory.length === 0) {
    wishListContainer.innerHTML = `<p class="empty-wishes">Chưa có điều ước nào được gửi. Hãy thực hiện điều ước đầu tiên nhé!</p>`;
    return;
  }
  wishListContainer.innerHTML = wishHistory.map((w, idx) => `
    <div class="wish-item">
      <span class="wish-item-text">✨ "${w.text}"</span>
      <div class="wish-item-right">
        <span class="wish-item-time">${w.time}</span>
        <button class="delete-single-wish" onclick="deleteSingleWish(${idx})" title="Xóa điều ước này">🗑️</button>
      </div>
    </div>
  `).join("");
}

window.deleteSingleWish = function(index) {
  wishHistory.splice(index, 1);
  localStorage.setItem("vipBirthdayWishes", JSON.stringify(wishHistory));
  updateWishListUI();
  showToast("Đã xóa điều ước!");
};

if (clearAllWishesBtn) {
  clearAllWishesBtn.onclick = () => {
    if (wishHistory.length === 0) return;
    wishHistory = [];
    localStorage.setItem("vipBirthdayWishes", JSON.stringify([]));
    updateWishListUI();
    showToast("Đã xóa tất cả nhật ký điều ước! 🗑️");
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
if (wishListModal) {
  wishListModal.addEventListener("click", e => {
    if (e.target === wishListModal) {
      wishListModal.classList.remove("open");
      wishListModal.setAttribute("aria-hidden", "true");
    }
  });
}

// Audio Player & Toggle
function playMusic() {
  audio.play().then(() => {
    musicBtn.textContent = "🔊";
    localStorage.setItem("birthdayMusic", "on");
  }).catch(() => {
    musicBtn.textContent = "🔇";
  });
}

if (musicBtn) {
  musicBtn.onclick = () => {
    if (audio.paused) playMusic();
    else {
      audio.pause();
      musicBtn.textContent = "🔇";
      localStorage.setItem("birthdayMusic", "off");
    }
  };
}

// Open Button (Intro -> Experience)
if (openBtn) {
  openBtn.onclick = () => {
    intro.classList.add("hidden");
    experience.setAttribute("aria-hidden", "false");
    if (localStorage.getItem("birthdayMusic") === "on") playMusic();
    else playMusic();
  };
}

// Theme Toggle
if (themeBtn) {
  themeBtn.onclick = () => {
    experience.classList.toggle("light");
    const isLight = experience.classList.contains("light");
    themeBtn.textContent = isLight ? "☀" : "☾";
    localStorage.setItem("birthdayTheme", isLight ? "light" : "dark");
  };
  if (localStorage.getItem("birthdayTheme") === "light") {
    experience.classList.add("light");
    themeBtn.textContent = "☀";
  }
}

// Particle Canvas Background
const particleCanvas = $("#particleCanvas");
const pCtx = particleCanvas ? particleCanvas.getContext("2d") : null;
let particles = [];

function resizeParticles() {
  if (!particleCanvas) return;
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
  initParticles();
}

function initParticles() {
  particles = Array.from({ length: Math.min(80, Math.floor(window.innerWidth / 14)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.8 + 0.4,
    v: Math.random() * 0.25 + 0.05,
    a: Math.random() * 0.5 + 0.1
  }));
}

function animateParticles() {
  if (!pCtx) return;
  pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach(p => {
    p.y -= p.v;
    if (p.y < -5) p.y = window.innerHeight + 5;
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(255, 220, 255, ${p.a})`;
    pCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", resizeParticles);
resizeParticles();
animateParticles();

// Interactive Pointer Sparkles
let lastSparkleTime = 0;
window.addEventListener("pointermove", e => {
  const now = performance.now();
  if (now - lastSparkleTime < 50) return;
  lastSparkleTime = now;

  const s = document.createElement("i");
  s.textContent = "✦";
  s.style.cssText = `position:fixed;z-index:90;pointer-events:none;left:${e.clientX}px;top:${e.clientY}px;color:#fff;font-size:${8+Math.random()*9}px;filter:drop-shadow(0 0 6px #ff7ebb);animation:cursorSpark .7s ease-out forwards`;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 700);
});

const cursorStyle = document.createElement("style");
cursorStyle.textContent = "@keyframes cursorSpark{to{transform:translate(${(Math.random()-0.5)*24}px,-30px) rotate(100deg) scale(0);opacity:0}}";
document.head.appendChild(cursorStyle);

// Initialize Page Elements
if (wishBtn) wishBtn.onclick = blowCandle;
makeStars();
makeBalloons();
makeMemories();
updateWishListUI();
