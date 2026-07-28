/* =========================================================
   PRINCESS TAYEBA — 6TH BIRTHDAY WEBSITE
   Main Script — vanilla JS + GSAP
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ================= CONFIG ================= */
  // 👉 Change the birthday message here
  const BIRTHDAY_LETTER =
`Happy Birthday Princess! 👑✨

Wishing you all the love, happiness, and sweetness in the world!

Stay blessed. Stay happy. Keep shining forever.

To the sweetest princess, Happy Birthday!
May your life always be filled with smiles.

With lots of love,
Your Brother ❤️`;

  document.getElementById('letterText').textContent = BIRTHDAY_LETTER;

  // 👉 Set the next celebration date here (used by countdown)
  const NEXT_EVENT_DATE = (() => {
    const now = new Date();
    let target = new Date(now.getFullYear(2026), 6, 28, 22, 35, 0); // default: New Year's Eve
    if (target < now) target = new Date(now.getFullYear() + 1, 11, 31, 20, 0, 0);
    return target;
  })();

  // 👉 Gallery photos — replace src with real photos in assets/images/
  const GALLERY_PHOTOS = [
    { src: 'assets/images/photo1.jpg', caption: 'A Little Star Is Born', emoji: '👶' },
    { src: 'assets/images/photo2.jpg', caption: 'First Birthday',        emoji: '😄' },
    { src: 'assets/images/photo3.jpg', caption: 'Second Birthday',     emoji: '🧸' },
    { src: 'assets/images/photo4.jpg', caption: 'Third Birthday',       emoji: '🎨' },
    { src: 'assets/images/photo5.jpg', caption: 'Fourth Birthday',       emoji: '📚' },
    { src: 'assets/images/photo6.jpg', caption: 'Fifth Birthday',  emoji: '👑' },
    { src: 'assets/images/photo7.jpg', caption: 'Sixth Birthday',  emoji: '👸' },
    { src: 'assets/images/photo8.jpg', caption: 'Seventh Birthday',  emoji: '🧓' },
  ];

  gsap.registerPlugin(ScrollTrigger);

  /* ================= LOADER ================= */
  const loader = document.getElementById('loader');
  const loaderBarFill = document.querySelector('.loader-bar-fill');
  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) { progress = 100; clearInterval(loadInterval); }
    loaderBarFill.style.width = progress + '%';
    if (progress === 100) {
      setTimeout(() => {
        loader.classList.add('hide');
        document.getElementById('intro').classList.add('show');
      }, 350);
    }
  }, 220);

  /* ================= INTRO -> ENTER SITE ================= */
  const intro = document.getElementById('intro');
  const enterBtn = document.getElementById('enterBtn');
  const bgMusic = document.getElementById('bgMusic');
  const musicPlayer = document.getElementById('musicPlayer');

  enterBtn.addEventListener('click', () => {
    intro.classList.add('hide');
    intro.classList.remove('show');

    // start music after user interaction (autoplay policy compliant)
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
      musicPlayer.classList.add('playing');
    }).catch(() => { /* file may be missing until user adds one */ });

    // hero entrance animation
    gsap.timeline()
      .from('.hero-castle-wrap', { y: 80, opacity: 0, duration: 1.4, ease: 'power3.out' })
      .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.7, ease: 'power2.out' }, '-=0.6')
      .from('.hero-title', { scale: 0.7, opacity: 0, duration: 1, ease: 'back.out(1.6)' }, '-=0.4')
      .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-cta', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3');
  });

  /* ================= MUSIC PLAYER ================= */
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const progressBar = document.getElementById('progressBar');
  const volumeBar = document.getElementById('volumeBar');

  playPauseBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().catch(()=>{});
      musicPlayer.classList.add('playing');
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'block';
    } else {
      bgMusic.pause();
      musicPlayer.classList.remove('playing');
      playIcon.style.display = 'block';
      pauseIcon.style.display = 'none';
    }
  });

  bgMusic.addEventListener('timeupdate', () => {
    if (bgMusic.duration) progressBar.value = (bgMusic.currentTime / bgMusic.duration) * 100;
  });
  progressBar.addEventListener('input', () => {
    if (bgMusic.duration) bgMusic.currentTime = (progressBar.value / 100) * bgMusic.duration;
  });
  volumeBar.addEventListener('input', () => { bgMusic.volume = volumeBar.value / 100; });
  bgMusic.volume = 0.5;

  /* ================= CURSOR GLOW + FAIRY DUST ================= */
  const cursorGlow = document.getElementById('cursor-glow');
  const fairyContainer = document.getElementById('fairy-dust-container');
  let lastDust = 0;

  window.addEventListener('pointermove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';

    const now = Date.now();
    if (now - lastDust > 60) {
      lastDust = now;
      spawnFairyDust(e.clientX, e.clientY);
    }
  });

  function spawnFairyDust(x, y) {
    const dust = document.createElement('div');
    dust.className = 'fairy-dust';
    dust.style.left = x + 'px';
    dust.style.top = y + 'px';
    dust.style.setProperty('--dx', (Math.random() * 30 - 15) + 'px');
    dust.style.animationDuration = (0.8 + Math.random() * 0.6) + 's';
    fairyContainer.appendChild(dust);
    setTimeout(() => dust.remove(), 1500);
  }

  /* ================= BACKGROUND CANVAS: STARS, NEBULA, HEARTS, SHOOTING STARS ================= */
  const bgCanvas = document.getElementById('bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');
  let W, H;
  function resizeBg() { W = bgCanvas.width = window.innerWidth; H = bgCanvas.height = document.body.scrollHeight; }
  resizeBg();
  window.addEventListener('resize', () => { resizeBg(); });

  // stars
  const STAR_COUNT = 160;
  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.6 + 0.4,
    tw: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.02 + 0.01
  }));

  // floating hearts
  const HEART_COUNT = 14;
  const hearts = Array.from({ length: HEART_COUNT }, () => resetHeart());
  function resetHeart(y) {
    return {
      x: Math.random() * W,
      y: y !== undefined ? y : Math.random() * H,
      size: Math.random() * 10 + 8,
      speed: Math.random() * 0.4 + 0.2,
      drift: Math.random() * 0.6 - 0.3,
      opacity: Math.random() * 0.35 + 0.15
    };
  }

  // shooting stars
  let shootingStars = [];
  function maybeSpawnShootingStar() {
    if (Math.random() < 0.006) {
      shootingStars.push({
        x: Math.random() * W * 0.6,
        y: Math.random() * H * 0.3,
        len: 120 + Math.random() * 80,
        speed: 8 + Math.random() * 6,
        life: 1
      });
    }
  }

  function drawHeart(ctx, x, y, size, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ff8fc7';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x, y - size / 2, x - size, y - size / 2, x - size, y);
    ctx.bezierCurveTo(x - size, y + size / 2, x, y + size, x, y + size * 1.3);
    ctx.bezierCurveTo(x, y + size, x + size, y + size / 2, x + size, y);
    ctx.bezierCurveTo(x + size, y - size / 2, x, y - size / 2, x, y);
    ctx.fill();
    ctx.restore();
  }

  function animateBg() {
    bgCtx.clearRect(0, 0, W, H);

    // nebula glow blobs
    const nebulaGrad = bgCtx.createRadialGradient(W * 0.75, H * 0.15, 0, W * 0.75, H * 0.15, W * 0.5);
    nebulaGrad.addColorStop(0, 'rgba(255,95,162,0.10)');
    nebulaGrad.addColorStop(1, 'rgba(255,95,162,0)');
    bgCtx.fillStyle = nebulaGrad;
    bgCtx.fillRect(0, 0, W, H);

    // stars twinkle
    stars.forEach(s => {
      s.tw += s.speed;
      const alpha = 0.5 + Math.sin(s.tw) * 0.5;
      bgCtx.beginPath();
      bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(255,247,224,${alpha})`;
      bgCtx.fill();
    });

    // hearts float upward
    hearts.forEach(h => {
      h.y -= h.speed;
      h.x += h.drift;
      if (h.y < -20) Object.assign(h, resetHeart(H + 20));
      drawHeart(bgCtx, h.x, h.y, h.size, h.opacity);
    });

    // shooting stars
    maybeSpawnShootingStar();
    shootingStars.forEach(s => {
      bgCtx.save();
      bgCtx.strokeStyle = `rgba(255,255,255,${s.life})`;
      bgCtx.lineWidth = 2;
      bgCtx.beginPath();
      bgCtx.moveTo(s.x, s.y);
      bgCtx.lineTo(s.x - s.len, s.y - s.len * 0.4);
      bgCtx.stroke();
      bgCtx.restore();
      s.x += s.speed;
      s.y += s.speed * 0.4;
      s.life -= 0.02;
    });
    shootingStars = shootingStars.filter(s => s.life > 0);

    requestAnimationFrame(animateBg);
  }
  animateBg();

  /* ================= FIREWORKS CANVAS (scroll-triggered ambient + final scene) ================= */
  function createFireworksController(canvas, opts = {}) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let running = false;
    let rafId = null;

    function resize() {
      canvas.width = canvas.clientWidth || window.innerWidth;
      canvas.height = canvas.clientHeight || window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function launch(x, y, colorSet) {
      const colors = colorSet || ['#ffd77a', '#ff5fa2', '#c9a7f0', '#fff9f0', '#ffb3d1'];
      const count = 46;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = Math.random() * 4 + 2;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 2.4 + 1.2
        });
      }
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045; // gravity
        p.life -= 0.014;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      particles = particles.filter(p => p.life > 0);
      if (running || particles.length) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    function start() {
      if (rafId) return;
      running = true;
      loop();
    }
    function stop() { running = false; }

    return { launch, start, stop, resize };
  }

  // Ambient fireworks layered over whole page (used sparingly, triggered by final scene / surprises)
  const finalCanvas = document.getElementById('finalFireworks');
  const finalFw = createFireworksController(finalCanvas);

  ScrollTrigger.create({
    trigger: '#final',
    start: 'top 60%',
    onEnter: () => {
      finalFw.start();
      let count = 0;
      const fwInterval = setInterval(() => {
        finalFw.launch(Math.random() * finalCanvas.width, Math.random() * finalCanvas.height * 0.6 + 40);
        count++;
        if (count > 10) clearInterval(fwInterval);
      }, 500);
      gsap.fromTo('.final-crown', { scale: 0, rotate: -20 }, { scale: 1, rotate: 0, duration: 1, ease: 'back.out(2)' });
      gsap.fromTo('.final-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, delay: 0.2 });
      gsap.fromTo('.final-sub', { opacity: 0 }, { opacity: 1, duration: 1, delay: 0.6 });
    },
    once: true
  });

  /* ================= SCROLL REVEAL ANIMATIONS ================= */
  const revealTargets = [
    '.countdown-section .section-title', '.countdown-box',
    '.gift-section .section-title', '.gift-stage',
    '.gallery-section .section-title', '.gallery-card',
    '.timeline-item',
    '.cake-section .section-title', '.cake-stage', '.wish-btn',
    '.letter-section .section-title', '.envelope-stage',
    '.surprise-hidden'
  ];
  revealTargets.forEach(sel => {
    gsap.utils.toArray(sel).forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        delay: (i % 6) * 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
  });

  gsap.utils.toArray('.section-title').forEach(el => {
    gsap.fromTo(el, { letterSpacing: '0px', opacity: 0 }, {
      opacity: 1, duration: 1.1, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });

  // parallax hero castle
  gsap.to('.hero-castle-wrap', {
    y: 60,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  /* ================= COUNTDOWN TIMER ================= */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  function updateCountdown() {
    const now = new Date();
    let diff = NEXT_EVENT_DATE - now;
    if (diff < 0) diff = 0;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    cdDays.textContent = String(d).padStart(2, '0');
    cdHours.textContent = String(h).padStart(2, '0');
    cdMins.textContent = String(m).padStart(2, '0');
    cdSecs.textContent = String(s).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ================= MAGIC GIFT BOX ================= */
  const giftBox = document.getElementById('giftBox');
  const giftMessage = document.getElementById('giftMessage');
  giftBox.addEventListener('click', () => {
    if (giftBox.classList.contains('opened')) return;
    giftBox.classList.add('opened');
    giftMessage.classList.add('show');

    // golden particle burst using the finalFw controller repurposed at gift location
    const rect = giftBox.getBoundingClientRect();
    const burstCanvas = document.getElementById('fireworks-canvas');
    const burstCtx = burstCanvas.getContext('2d');
    burstCanvas.width = window.innerWidth;
    burstCanvas.height = window.innerHeight;
    const burstController = createFireworksController(burstCanvas);
    burstController.start();
    burstController.launch(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#ffd77a', '#fff6c8', '#ff5fa2']);
    setTimeout(() => burstController.stop(), 1800);

    gsap.fromTo(giftBox, { scale: 1 }, { scale: 1.08, duration: 0.3, yoyo: true, repeat: 1, ease: 'power1.inOut' });
  });

  /* ================= GALLERY ================= */
  const galleryGrid = document.getElementById('galleryGrid');
  GALLERY_PHOTOS.forEach((photo, i) => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.dataset.index = i;
    const img = new Image();
    img.onload = () => { card.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" loading="lazy"><div class="gallery-caption">${photo.caption}</div>`; };
    img.onerror = () => { card.innerHTML = `<div class="placeholder-photo">${photo.emoji}</div><div class="gallery-caption">${photo.caption}</div>`; };
    img.src = photo.src;
    galleryGrid.appendChild(card);
  });

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  let currentPhotoIndex = 0;

  function openLightbox(index) {
    currentPhotoIndex = index;
    const photo = GALLERY_PHOTOS[index];
    lbImg.src = photo.src;
    lbImg.alt = photo.caption;
    lbImg.onerror = () => { lbImg.style.display = 'none'; };
    lbImg.onload = () => { lbImg.style.display = 'block'; };
    lightbox.classList.add('show');
  }
  function closeLightbox() { lightbox.classList.remove('show'); }
  function navPhoto(dir) {
    currentPhotoIndex = (currentPhotoIndex + dir + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    openLightbox(currentPhotoIndex);
  }

  galleryGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.gallery-card');
    if (card) openLightbox(Number(card.dataset.index));
  });
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => navPhoto(-1));
  document.getElementById('lbNext').addEventListener('click', () => navPhoto(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('show')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navPhoto(-1);
    if (e.key === 'ArrowRight') navPhoto(1);
  });

  /* ================= CAKE / BLOW CANDLES ================= */
  const candles = document.getElementById('candles');
  const wishBtn = document.getElementById('wishBtn');

  function blowCandles() {
    if (candles.classList.contains('blown')) return;
    candles.classList.add('blown');

    // confetti + smoke burst
    const rect = candles.getBoundingClientRect();
    const burstCanvas = document.getElementById('fireworks-canvas');
    burstCanvas.width = window.innerWidth;
    burstCanvas.height = window.innerHeight;
    const burstController = createFireworksController(burstCanvas);
    burstController.start();
    burstController.launch(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setTimeout(() => burstController.launch(rect.left + rect.width / 2 - 40, rect.top + rect.height / 2 + 10), 150);
    setTimeout(() => burstController.launch(rect.left + rect.width / 2 + 40, rect.top + rect.height / 2 + 10), 300);
    setTimeout(() => burstController.stop(), 2200);

    gsap.fromTo('#cakeEl', { y: 0 }, { y: -8, duration: 0.2, yoyo: true, repeat: 3, ease: 'power1.inOut' });
  }

  wishBtn.addEventListener('click', blowCandles);
  candles.addEventListener('click', blowCandles);

  /* ================= LETTER / ENVELOPE ================= */
  const envelope = document.getElementById('envelope');
  envelope.addEventListener('click', () => { envelope.classList.toggle('open'); });

  /* ================= SURPRISE REVEAL ================= */
  const surpriseSection = document.getElementById('surprise');
  const surpriseBtn = document.getElementById('surpriseBtn');
  surpriseBtn.addEventListener('click', () => {
    surpriseSection.classList.add('revealed');
    gsap.fromTo('.reveal-title', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.7)' });

    const burstCanvas = document.getElementById('fireworks-canvas');
    burstCanvas.width = window.innerWidth;
    burstCanvas.height = window.innerHeight;
    const burstController = createFireworksController(burstCanvas);
    burstController.start();
    const rect = surpriseSection.getBoundingClientRect();
    burstController.launch(window.innerWidth / 2, rect.top + 150, ['#ff5fa2', '#ffd77a', '#fff']);
    setTimeout(() => burstController.stop(), 1800);
  });

  /* ================= REGISTER SERVICE WORKER (PWA) — optional, skipped if unsupported ================= */
  if ('serviceWorker' in navigator) {
    // No sw.js shipped by default to keep the project simple; add one if offline support is needed.
  }

});
