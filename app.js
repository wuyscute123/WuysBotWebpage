document.documentElement.classList.add('js');

// ---------- Clipboard Copy Handler ----------
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy copy
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

document.querySelectorAll('.copy-donate-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const textToCopy = btn.dataset.copy || '';
    const defaultLabel = btn.dataset.label || 'Copy';
    const labelSpan = btn.querySelector('span');

    await copyText(textToCopy);

    if (labelSpan) labelSpan.textContent = 'Copied!';
    btn.classList.add('copied');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      if (labelSpan) labelSpan.textContent = defaultLabel;
      btn.classList.remove('copied');
    }, 1800);
  });
});

// ---------- Profile Customizer (#s4) ----------
const customizationPool = [
  {
    id: 1,
    name: 'Cyber Warden',
    avatarSrc: 'assets/wuysbot_customization_1.png',
    bannerSrc: 'assets/wuysbot_customization_1.png',
    fallbackEmoji: '🤖',
    avatarBg: 'linear-gradient(135deg, #7c3aed, #d946ef)',
    bannerBg: 'linear-gradient(120deg, #5865F2, #d946ef, #06b6d4)'
  },
  {
    id: 2,
    name: 'Altheris Guard',
    avatarSrc: 'assets/wuysbot_customization_2.png',
    bannerSrc: 'assets/wuysbot_customization_2.png',
    fallbackEmoji: '⚔️',
    avatarBg: 'linear-gradient(135deg, #0ea5e9, #1e3a8a)',
    bannerBg: 'linear-gradient(120deg, #0284c7, #312e81, #0f172a)'
  },
  {
    id: 3,
    name: 'Xiaolin Assistant',
    avatarSrc: 'assets/wuysbot_customization_3.png',
    bannerSrc: 'assets/wuysbot_customization_3.png',
    fallbackEmoji: '🌸',
    avatarBg: 'linear-gradient(135deg, #f43f5e, #ec4899)',
    bannerBg: 'linear-gradient(120deg, #be123c, #db2777, #701a75)'
  }
];

const mockNameInput = document.getElementById('mockNameInput');
const mockAvatar = document.getElementById('mockAvatar');
const mockAvatarImg = document.getElementById('mockAvatarImg');
const mockAvatarFallback = document.getElementById('mockAvatarFallback');
const mockBanner = document.getElementById('mockBanner');
const mockBannerImg = document.getElementById('mockBannerImg');
const mockAssetLabel = document.getElementById('mockAssetLabel');
const uploadAvatarInput = document.getElementById('uploadAvatarInput');
const uploadBannerInput = document.getElementById('uploadBannerInput');
const presetButtons = [...document.querySelectorAll('.preset-btn')];

let uploadedAvatarUrl = null;
let uploadedBannerUrl = null;

if (mockAvatarImg && mockAvatarFallback) {
  mockAvatarImg.addEventListener('error', () => {
    mockAvatarImg.style.display = 'none';
    mockAvatarFallback.style.display = 'inline';
  });
  mockAvatarImg.addEventListener('load', () => {
    mockAvatarImg.style.display = 'block';
    mockAvatarFallback.style.display = 'none';
  });
}

if (mockBannerImg) {
  mockBannerImg.addEventListener('error', () => {
    mockBannerImg.style.opacity = '0';
  });
  mockBannerImg.addEventListener('load', () => {
    mockBannerImg.style.opacity = '1';
  });
}

function setActivePreset(idx) {
  presetButtons.forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.preset) === idx);
  });
}

function applyCustomization(avatarItem, bannerItem, labelText, activeIdx = -1) {
  if (mockNameInput) mockNameInput.value = avatarItem.name;
  if (mockAvatar) mockAvatar.style.background = avatarItem.avatarBg;
  if (mockAvatarFallback) {
    mockAvatarFallback.textContent = avatarItem.fallbackEmoji;
    mockAvatarFallback.style.display = 'none';
  }
  if (mockAvatarImg) {
    mockAvatarImg.style.display = 'block';
    mockAvatarImg.src = avatarItem.avatarSrc;
  }

  if (mockBanner) mockBanner.style.background = bannerItem.bannerBg;
  if (mockBannerImg) {
    mockBannerImg.style.opacity = '1';
    mockBannerImg.src = bannerItem.bannerSrc;
  }

  if (mockAssetLabel) {
    mockAssetLabel.textContent = labelText || `Avatar #${avatarItem.id} · Banner #${bannerItem.id}`;
  }
  setActivePreset(activeIdx);
}

function revokeUploads() {
  if (uploadedAvatarUrl) {
    URL.revokeObjectURL(uploadedAvatarUrl);
    uploadedAvatarUrl = null;
  }
  if (uploadedBannerUrl) {
    URL.revokeObjectURL(uploadedBannerUrl);
    uploadedBannerUrl = null;
  }
  if (uploadAvatarInput) uploadAvatarInput.value = '';
  if (uploadBannerInput) uploadBannerInput.value = '';
}

function randomizeCustomization() {
  revokeUploads();
  const avIdx = Math.floor(Math.random() * customizationPool.length);
  const bnIdx = Math.floor(Math.random() * customizationPool.length);
  const randomAvatar = customizationPool[avIdx];
  const randomBanner = customizationPool[bnIdx];
  applyCustomization(
    randomAvatar,
    randomBanner,
    `Avatar #${randomAvatar.id} · Banner #${randomBanner.id}`,
    avIdx === bnIdx ? avIdx : -1
  );
}

randomizeCustomization();

presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    revokeUploads();
    const idx = Number(btn.dataset.preset);
    const chosen = customizationPool[idx];
    if (!chosen) return;
    applyCustomization(chosen, chosen, `Preset 0${chosen.id}`, idx);
  });
});

const randomizeBtn = document.getElementById('randomizePresetBtn');
if (randomizeBtn) randomizeBtn.addEventListener('click', randomizeCustomization);

const resetUploadBtn = document.getElementById('resetUploadBtn');
if (resetUploadBtn) resetUploadBtn.addEventListener('click', randomizeCustomization);

if (uploadAvatarInput) {
  uploadAvatarInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    if (uploadedAvatarUrl) URL.revokeObjectURL(uploadedAvatarUrl);
    uploadedAvatarUrl = URL.createObjectURL(file);

    if (mockAvatarFallback) mockAvatarFallback.style.display = 'none';
    if (mockAvatarImg) {
      mockAvatarImg.style.display = 'block';
      mockAvatarImg.src = uploadedAvatarUrl;
    }
    if (mockAssetLabel) {
      mockAssetLabel.textContent = uploadedBannerUrl
        ? 'Custom Avatar · Custom Banner'
        : 'Custom Avatar · Preset Banner';
    }
    setActivePreset(-1);
  });
}

if (uploadBannerInput) {
  uploadBannerInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    if (uploadedBannerUrl) URL.revokeObjectURL(uploadedBannerUrl);
    uploadedBannerUrl = URL.createObjectURL(file);

    if (mockBannerImg) {
      mockBannerImg.style.opacity = '1';
      mockBannerImg.src = uploadedBannerUrl;
    }
    if (mockAssetLabel) {
      mockAssetLabel.textContent = uploadedAvatarUrl
        ? 'Custom Avatar · Custom Banner'
        : 'Preset Avatar · Custom Banner';
    }
    setActivePreset(-1);
  });
}

// ---------- Scroll Reveal Observer ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.rv').forEach((el) => {
  const siblings = [...el.parentNode.children];
  el.style.transitionDelay = `${(siblings.indexOf(el) % 4) * 65}ms`;
  revealObserver.observe(el);
});

setTimeout(() => {
  document.querySelectorAll('.rv:not(.in)').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add('in');
    }
  });
}, 900);

// ---------- 12-Chapter Narrator Sidebar Sync ----------
const secs = [...document.querySelectorAll('.sec')];
const numEl = document.getElementById('chNum');
const ttlEl = document.getElementById('chTitle');
const navLinks = [...document.querySelectorAll('.nav a')];
const progressFill = document.getElementById('progressFill');
let activeIdx = 0;

function setChapter(idx, animate = true) {
  if (idx < 0 || idx >= secs.length) return;
  const target = secs[idx];
  if (numEl) numEl.textContent = String(idx + 1).padStart(2, '0');
  if (ttlEl) ttlEl.textContent = target.dataset.t || '';

  if (animate && idx !== activeIdx) {
    [numEl, ttlEl].forEach((node) => {
      if (!node) return;
      node.classList.remove('swap');
      void node.offsetWidth;
      node.classList.add('swap');
    });
  }
  activeIdx = idx;

  const targetHref = `#${target.id}`;
  navLinks.forEach((link) => {
    link.classList.toggle('on', link.getAttribute('href') === targetHref);
  });

  if (progressFill) {
    const pct = ((idx + 1) / secs.length) * 100;
    progressFill.style.height = `${pct}%`;
  }
}

setChapter(0, false);

const chapterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const idx = secs.indexOf(entry.target);
      if (idx !== -1) setChapter(idx, true);
    });
  },
  { rootMargin: '-40% 0px -40% 0px' }
);

secs.forEach((sec) => chapterObserver.observe(sec));

// ---------- Mobile Drawer Toggle ----------
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}
