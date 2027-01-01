// ---------- Utilities ----------
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---------- Mobile Nav Toggle ----------
const mobileToggle = document.getElementById('mobileToggle');
const mobileNav = document.getElementById('mobileNav');
if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Hero Interactive Discord Preview ----------
const previewData = {
  security: {
    channel: '#security-alerts',
    cmd: '/security setup punishment:quarantine max_channel_ops:3 min_account_days:3',
    embedClass: '',
    title: 'Anti-Nuke Shield Armed',
    desc: 'Toggle any protection module live via /config_security, and fine-tune rate limits or account age gates with /security setup.',
    fields: [
      ['Toggle Panel', '/config_security (on/off)'],
      ['Channel / Role Ops', 'Max 3 per minute'],
      ['Emergency Ready', '/panic_mode & /lockdown'],
      ['Server Audit', '/scan_server · /dashboard']
    ]
  },
  honeypot: {
    channel: '#honeypot-logs',
    cmd: '/honeypot channel:#trap hidden:yes random_name:yes owner_fallback:yes',
    embedClass: 'cyan',
    title: 'Enhanced Honeypot Triggered',
    desc: 'Raider posted in #trap-84a2. Messages purged from the last 5 minutes and member punished automatically.',
    fields: [
      ['Channel Mode', 'Hidden + Auto-Rename (6h)'],
      ['Admin Fallback', 'Purge & alert owner'],
      ['Owner Fallback', 'Purge & alert channel'],
      ['Backup Snapshot', '/backup restore WUYS-XXXXXX']
    ]
  },
  casino: {
    channel: '#casino-floor',
    cmd: '/sweep bet:500 mines:3  ·  /3cay bet:250  ·  /blackjack bet:all',
    embedClass: 'magenta',
    title: 'Wuys Coin Economy & Casino',
    desc: 'Earn Wuys Coin with /daily (500 WC + streak bonuses) and /work, bank safely with /deposit, or risk it in 9 casino games + Tic Tac Toe.',
    fields: [
      ['Min Casino Bet', '100 WC'],
      ['Daily / Work', '500 WC / 100–300 WC'],
      ['Top Games', 'Blackjack · Sweep · 3 Cay'],
      ['Leaderboard', '/leaderboard (/lb) Top 10']
    ]
  },
  branding: {
    channel: '#server-setup',
    cmd: '/customize name:"Altheris Guard" avatar:<image> banner:<image>',
    embedClass: 'emerald',
    title: 'Per-Server Profile Applied ($0.00/mo)',
    desc: 'Your server now has its own custom bot nickname, avatar, banner, and bio — completely free with no subscription required.',
    fields: [
      ['Custom Name', 'Free · No limits'],
      ['Custom Avatar', 'Free · Instant override'],
      ['Custom Banner', 'Free · No paywall'],
      ['Custom Emoji', '/emojiupload (.zip bulk)']
    ]
  }
};

const previewChannel = document.getElementById('previewChannel');
const previewBody = document.getElementById('previewBody');
const showcaseTabs = [...document.querySelectorAll('.showcase-tab')];

function renderPreview(key) {
  const item = previewData[key];
  if (!item || !previewBody) return;
  if (previewChannel) previewChannel.textContent = item.channel;

  const fieldsHtml = item.fields
    .map(([k, v]) => `<div><div class="dc-field-k">${escapeHtml(k)}</div><div class="dc-field-v">${escapeHtml(v)}</div></div>`)
    .join('');

  previewBody.innerHTML = `
    <div class="dc-cmd-used">Used <span>${escapeHtml(item.cmd)}</span></div>
    <div class="dc-msg">
      <div class="dc-avatar">
        <img src="assets/wuysbot.png" alt="Wuys Bot" onerror="this.style.display='none';this.nextElementSibling.style.display='inline';">
        <span style="display:none;font-family:var(--font-display);font-weight:700;color:#fff;">W</span>
      </div>
      <div style="flex:1;min-width:0;">
        <div class="dc-author-row">
          <span class="dc-name">Wuys Bot</span>
          <span class="app-tag">✓ APP</span>
          <span class="dc-time">Today at 19:26</span>
        </div>
        <div class="dc-embed ${item.embedClass}">
          <div class="dc-embed-title">${escapeHtml(item.title)}</div>
          <div class="dc-embed-desc">${escapeHtml(item.desc)}</div>
          <div class="dc-fields">${fieldsHtml}</div>
        </div>
      </div>
    </div>
  `;
}

renderPreview('security');
showcaseTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    showcaseTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderPreview(tab.dataset.preview);
  });
});

// ---------- Replace 9 Bots Stack Checker ----------
const botToggleBtns = [...document.querySelectorAll('.bot-toggle-btn')];
const termItems = [...document.querySelectorAll('.term-item')];
const replacedCountBadge = document.getElementById('replacedCountBadge');
const toggleAllBotsBtn = document.getElementById('toggleAllBotsBtn');

function tr(enText, viText) {
  return window.WUYS_I18N ? window.WUYS_I18N.t(enText, viText) : enText;
}

function syncStackHighlights() {
  const activeBots = new Set(
    botToggleBtns.filter((b) => b.classList.contains('selected')).map((b) => b.dataset.bot)
  );
  const activeCount = [...activeBots].filter((id) => id !== 'arcane' && id !== 'serverstats').length;
  if (replacedCountBadge) {
    replacedCountBadge.textContent = tr(`${activeCount} Replaced`, `Đã thay ${activeCount}`);
  }
  termItems.forEach((item) => {
    item.classList.toggle('highlighted', activeBots.has(item.dataset.bot));
  });
}

botToggleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('selected');
    syncStackHighlights();
  });
});

if (toggleAllBotsBtn) {
  toggleAllBotsBtn.addEventListener('click', () => {
    const coreBtns = botToggleBtns.filter((b) => !b.classList.contains('soon'));
    const allSelected = coreBtns.every((b) => b.classList.contains('selected'));
    coreBtns.forEach((b) => b.classList.toggle('selected', !allSelected));
    toggleAllBotsBtn.textContent = allSelected
      ? tr('Select All 11', 'Chọn cả 11')
      : tr('Clear Selection', 'Bỏ chọn tất cả');
    syncStackHighlights();
  });
}

if (window.WUYS_I18N) {
  window.WUYS_I18N.onChange(() => {
    syncStackHighlights();
    if (toggleAllBotsBtn) {
      const coreBtns = botToggleBtns.filter((b) => !b.classList.contains('soon'));
      const allSelected = coreBtns.every((b) => b.classList.contains('selected'));
      toggleAllBotsBtn.textContent = allSelected
        ? tr('Clear Selection', 'Bỏ chọn tất cả')
        : tr('Select All 11', 'Chọn cả 11');
    }
    renderCommands();
  });
}

syncStackHighlights();

// ---------- Complete Command Explorer ----------
const cmdData = window.WUYS_COMMAND_DATA;
const catPillsEl = document.getElementById('catPills');
const cmdGridEl = document.getElementById('cmdGrid');
const cmdCountText = document.getElementById('cmdCountText');
const cmdCatNote = document.getElementById('cmdCatNote');
const cmdSearchInput = document.getElementById('cmdSearchInput');
const permBtns = [...document.querySelectorAll('.perm-btn')];

let activeCategory = 'all';
let activePerm = 'all';
let searchQuery = '';

function renderCategoryPills() {
  if (!cmdData || !catPillsEl) return;
  const counts = {};
  cmdData.commands.forEach((c) => {
    counts[c.category] = (counts[c.category] || 0) + 1;
  });

  const allPill = `
    <button type="button" class="cat-pill ${activeCategory === 'all' ? 'active' : ''}" data-cat="all" role="tab">
      <span>All</span>
      <span class="cat-count">${cmdData.commands.length}</span>
    </button>
  `;

  const catHtml = cmdData.categories
    .map((cat) => `
      <button type="button" class="cat-pill ${activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}" role="tab">
        <span>${escapeHtml(cat.label)}</span>
        <span class="cat-count">${counts[cat.id] || 0}</span>
      </button>
    `)
    .join('');

  catPillsEl.innerHTML = allPill + catHtml;

  catPillsEl.querySelectorAll('.cat-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.cat;
      catPillsEl.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p === pill));
      renderCommands();
    });
  });
}

function renderCommands() {
  if (!cmdData || !cmdGridEl) return;
  const q = searchQuery.trim().toLowerCase();

  const filtered = cmdData.commands.filter((c) => {
    if (activeCategory !== 'all' && c.category !== activeCategory) return false;
    if (activePerm !== 'all' && c.permTier !== activePerm) return false;
    if (!q) return true;
    const hay = `${c.name} ${c.desc} ${c.perm} ${c.args.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  if (cmdCountText) {
    cmdCountText.textContent = tr(
      `Showing ${filtered.length} of ${cmdData.commands.length} commands`,
      `Đang hiện ${filtered.length} / ${cmdData.commands.length} lệnh`
    );
  }

  if (cmdCatNote) {
    const catObj = cmdData.categories.find((cat) => cat.id === activeCategory);
    cmdCatNote.textContent = catObj
      ? catObj.note
      : tr(
          'Conventions: <required> · [optional=default] · WC = Wuys Coin · CD = Cooldown',
          'Quy ước: <bắt buộc> · [tùy chọn=mặc định] · WC = Wuys Coin · CD = Chờ'
        );
  }

  if (!filtered.length) {
    cmdGridEl.innerHTML = `<div class="cmd-empty">No commands match "${escapeHtml(searchQuery)}". Try clearing a filter or searching another keyword.</div>`;
    return;
  }

  cmdGridEl.innerHTML = filtered
    .map((c) => {
      const permClass = c.permTier === 'owner' ? 'owner' : c.permTier === 'admin' ? 'admin' : c.permTier === 'staff' ? 'staff' : '';
      const cdHtml = c.cd ? `<span class="cd-badge">CD ${escapeHtml(c.cd)}</span>` : '';
      const argsHtml = c.args.length
        ? `<div class="cmd-args">${c.args.map((a) => `<span class="cmd-arg">${escapeHtml(a)}</span>`).join('')}</div>`
        : '';
      const cleanCopyCmd = c.name.split(',')[0].replace(/\s*\([^)]*\)/g, '').trim();

      return `
        <article class="cmd-card">
          <div class="cmd-card-top">
            <div class="cmd-name-group">
              <code class="cmd-name">${escapeHtml(c.name)}</code>
              <button type="button" class="cmd-copy-btn" data-cmd="${escapeHtml(cleanCopyCmd)}">Copy</button>
            </div>
            <div class="cmd-badges">
              ${cdHtml}
              <span class="perm-badge ${permClass}">${escapeHtml(c.perm)}</span>
            </div>
          </div>
          <p class="cmd-desc">${escapeHtml(c.desc)}</p>
          ${argsHtml}
        </article>
      `;
    })
    .join('');

  cmdGridEl.querySelectorAll('.cmd-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await copyText(btn.dataset.cmd || '');
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 1500);
    });
  });
}

if (cmdSearchInput) {
  cmdSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCommands();
  });
}

permBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activePerm = btn.dataset.perm;
    permBtns.forEach((b) => b.classList.toggle('active', b === btn));
    renderCommands();
  });
});

renderCategoryPills();
renderCommands();

// ---------- Deep Configuration Reference Tabs ----------
const deepConfigBody = document.getElementById('deepConfigBody');
const deepTabs = [...document.querySelectorAll('.deep-tab')];

function renderDeepTab(key) {
  if (!cmdData || !deepConfigBody) return;
  if (key === 'honeypot') {
    deepConfigBody.innerHTML = cmdData.deepConfigs.honeypot
      .map((item) => `<div class="deep-item"><code>${escapeHtml(item.flag)}</code><span>${escapeHtml(item.meaning)}</span></div>`)
      .join('');
    return;
  }
  if (key === 'security') {
    const itemsHtml = cmdData.deepConfigs.security
      .map((item) => `<div class="deep-item"><code>${escapeHtml(item.flag)}</code><span>${escapeHtml(item.meaning)}</span></div>`)
      .join('');
    deepConfigBody.innerHTML =
      itemsHtml +
      `<div class="deep-item" style="grid-column:1/-1;"><code>Note on re-running /security setup</code><span>Blank numeric, punishment, or timezone fields reset back to their defaults. Configured alert channels and quarantine roles remain preserved.</span></div>`;
    return;
  }
  deepConfigBody.innerHTML = `
    <div class="deep-item">
      <code>Whitelist Scopes (/whitelist add_user &amp; add_role)</code>
      <span>${cmdData.meta.whitelistScopes.map((s) => `<code>${escapeHtml(s)}</code>`).join(' ')}</span>
    </div>
    <div class="deep-item">
      <code>Welcome &amp; Goodbye Placeholders</code>
      <span>${cmdData.meta.placeholders.welcomeGoodbye.map((p) => `<code>${escapeHtml(p)}</code>`).join(' ')}</span>
    </div>
  `;
}

renderDeepTab('honeypot');
deepTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    deepTabs.forEach((t) => t.classList.toggle('active', t === tab));
    renderDeepTab(tab.dataset.deep);
  });
});

// ---------- Free Branding Studio (#customize) ----------
const customizationPool = [
  {
    id: 1,
    name: 'Cyber Warden',
    avatarSrc: 'assets/wuysbot_customization_1.png',
    bannerSrc: 'assets/wuysbot_customization_1.png',
    fallbackEmoji: 'W',
    avatarBg: 'linear-gradient(135deg, #7c3aed, #d946ef)',
    bannerBg: 'linear-gradient(120deg, #5865F2, #d946ef, #06b6d4)'
  },
  {
    id: 2,
    name: 'Altheris Guard',
    avatarSrc: 'assets/wuysbot_customization_2.png',
    bannerSrc: 'assets/wuysbot_customization_2.png',
    fallbackEmoji: 'A',
    avatarBg: 'linear-gradient(135deg, #0ea5e9, #1e3a8a)',
    bannerBg: 'linear-gradient(120deg, #0284c7, #312e81, #0f172a)'
  },
  {
    id: 3,
    name: 'Xiaolin Assistant',
    avatarSrc: 'assets/wuysbot_customization_3.png',
    bannerSrc: 'assets/wuysbot_customization_3.png',
    fallbackEmoji: 'X',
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

function applyCustomization(av, bn, labelText, activeIdx = -1) {
  if (mockNameInput) mockNameInput.value = av.name;
  if (mockAvatar) mockAvatar.style.background = 'transparent';
  if (mockAvatarFallback) {
    mockAvatarFallback.textContent = av.fallbackEmoji;
    mockAvatarFallback.style.display = 'none';
  }
  if (mockAvatarImg) {
    mockAvatarImg.style.display = 'block';
    mockAvatarImg.src = av.avatarSrc;
  }
  if (mockBanner) mockBanner.style.background = bn.bannerBg;
  if (mockBannerImg) {
    mockBannerImg.style.opacity = '1';
    mockBannerImg.src = bn.bannerSrc;
  }
  if (mockAssetLabel) mockAssetLabel.textContent = labelText;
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
  const av = customizationPool[avIdx];
  const bn = customizationPool[bnIdx];
  applyCustomization(av, bn, `Avatar #${av.id} · Banner #${bn.id}`, avIdx === bnIdx ? avIdx : -1);
}

randomizeCustomization();

presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    revokeUploads();
    const idx = Number(btn.dataset.preset);
    const chosen = customizationPool[idx];
    if (chosen) applyCustomization(chosen, chosen, `Preset 0${chosen.id}`, idx);
  });
});

const randomizePresetBtn = document.getElementById('randomizePresetBtn');
if (randomizePresetBtn) randomizePresetBtn.addEventListener('click', randomizeCustomization);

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
      mockAssetLabel.textContent = uploadedBannerUrl ? 'Custom Avatar · Custom Banner' : 'Custom Avatar · Preset Banner';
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
      mockAssetLabel.textContent = uploadedAvatarUrl ? 'Custom Avatar · Custom Banner' : 'Preset Avatar · Custom Banner';
    }
    setActivePreset(-1);
  });
}

// ---------- Replaced Bot Name Cycler (#why-instead) ----------
if (document.getElementById('replacedBotCycle')) {
  const replacedBots = [
    'RaidProtect',
    'Honeypot',
    'ECHO',
    'Carl-bot',
    'Dyno',
    'Mimu',
    'AuthGG',
    'Reaction Role',
    'EmpyManager',
    'Counting',
    'Word Chain Bot Indently'
  ];
  let rIdx = 0;
  setInterval(() => {
    const el = document.getElementById('replacedBotCycle');
    if (!el) return;
    el.style.opacity = '0';
    setTimeout(() => {
      const target = document.getElementById('replacedBotCycle');
      if (!target) return;
      rIdx = (rIdx + 1) % replacedBots.length;
      target.textContent = replacedBots[rIdx];
      target.style.opacity = '1';
    }, 200);
  }, 2400);
}

// ---------- Bot Comparison Filter Buttons (All / Unnecessary / Useful) ----------
const vsFilterBtns = [...document.querySelectorAll('.vs-filter-btn')];
const vsMemberRows = [...document.querySelectorAll('.dc-member-row[data-bot-kind]')];

vsFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.vsFilter;
    vsFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    vsMemberRows.forEach((row) => {
      const kind = row.dataset.botKind;
      if (mode === 'all') {
        row.classList.remove('hidden-row', 'dimmed');
      } else if (mode === 'useful') {
        row.classList.toggle('hidden-row', kind !== 'unnecessary' && kind !== 'wuys');
        row.classList.remove('dimmed');
      } else if (mode === 'unnecessary') {
        row.classList.toggle('hidden-row', kind !== 'extra');
        row.classList.remove('dimmed');
      }
    });
  });
});

// ---------- Bot Count Vote Checkbox ----------
const voteYes = document.getElementById('voteYes');
const voteNo = document.getElementById('voteNo');
const botVoteStatus = document.getElementById('botVoteStatus');
const VOTE_KEY = 'wuys_bot_count_vote';

function renderVoteState(val) {
  if (voteYes) {
    voteYes.checked = val === 'yes';
    voteYes.closest('.bot-vote-opt')?.classList.toggle('checked', val === 'yes');
  }
  if (voteNo) {
    voteNo.checked = val === 'no';
    voteNo.closest('.bot-vote-opt')?.classList.toggle('checked', val === 'no');
  }
  if (botVoteStatus) {
    if (val === 'yes') {
      botVoteStatus.textContent = tr(
        'Vote recorded: 2 bots wins — cleaner, safer, and $0.',
        'Đã ghi nhận bình chọn: 2 bot gọn gàng, an toàn và 0đ.'
      );
    } else if (val === 'no') {
      botVoteStatus.textContent = tr(
        'Vote recorded: You prefer 14 separate bots.',
        'Đã ghi nhận bình chọn: Bạn thích dùng 14 bot riêng lẻ.'
      );
    } else {
      botVoteStatus.textContent = '';
    }
  }
}

if (voteYes && voteNo) {
  let savedVote = '';
  try { savedVote = localStorage.getItem(VOTE_KEY) || ''; } catch { savedVote = ''; }
  renderVoteState(savedVote);

  [voteYes, voteNo].forEach((box) => {
    box.addEventListener('change', () => {
      const next = box.checked ? box.value : '';
      try {
        if (next) localStorage.setItem(VOTE_KEY, next);
        else localStorage.removeItem(VOTE_KEY);
      } catch { /* ignore */ }
      renderVoteState(next);
    });
  });

  if (window.WUYS_I18N) {
    window.WUYS_I18N.onChange(() => {
      const cur = voteYes.checked ? 'yes' : voteNo.checked ? 'no' : '';
      renderVoteState(cur);
    });
  }
}

// ---------- Donation Copy Buttons ----------
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const def = btn.dataset.label || 'Copy';
    await copyText(btn.dataset.copy || '');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      btn.textContent = def;
      btn.classList.remove('copied');
    }, 1800);
  });
});
