// Set this after deploying worker/status-worker.js (e.g. 'https://wuysbot.cv/api/status')
// When set, status.html shows real 24/7 last-3-days (72h) uptime history and hides the raw bot URL.
const HISTORY_API_URL = '';

// Fallback endpoints used only while HISTORY_API_URL is empty
const BOT_URL = 'https://rough-rain-daf3.duaadu32.workers.dev/';
const SITE_URL = 'https://wuysbot.cv';

const REFRESH_SECONDS = 30;
const MAX_HISTORY = 24;
const STORAGE_KEY = 'wuys_status_history_v1';

// Mobile nav toggle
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

// Local browser history fallback
function loadHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      bot: Array.isArray(parsed.bot) ? parsed.bot.slice(-MAX_HISTORY) : [],
      site: Array.isArray(parsed.site) ? parsed.site.slice(-MAX_HISTORY) : []
    };
  } catch {
    return { bot: [], site: [] };
  }
}

function saveHistory(hist) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hist));
  } catch {
    // Ignore storage errors
  }
}

let historyData = loadHistory();

function renderLocalBars(containerId, uptimeId, items) {
  const container = document.getElementById(containerId);
  const uptimeEl = document.getElementById(uptimeId);
  if (!container) return;

  container.classList.remove('bars-72');
  const padded = new Array(Math.max(0, MAX_HISTORY - items.length)).fill(null).concat(items.slice(-MAX_HISTORY));
  container.innerHTML = padded
    .map((entry) => {
      if (!entry) return '<span class="status-bar" title="No check yet"></span>';
      const cls = entry.ok ? 'up' : 'down';
      const time = new Date(entry.t).toLocaleTimeString();
      const label = entry.ok ? `Online · ${entry.ms}ms · ${time}` : `Offline · ${time}`;
      return `<span class="status-bar ${cls}" title="${label}"></span>`;
    })
    .join('');

  if (uptimeEl) {
    if (!items.length) {
      uptimeEl.textContent = '—% up';
    } else {
      const upCount = items.filter((i) => i.ok).length;
      const pct = Math.round((upCount / items.length) * 100);
      uptimeEl.textContent = `${pct}% up (${items.length})`;
    }
  }
}

function renderServerBars(containerId, uptimeId, labelId, history) {
  const container = document.getElementById(containerId);
  const uptimeEl = document.getElementById(uptimeId);
  const labelEl = document.getElementById(labelId);
  if (!container || !history || !Array.isArray(history.series)) return;

  if (labelEl) labelEl.textContent = 'Last 3 days (72h · 24/7 monitor)';
  container.classList.add('bars-72');
  container.innerHTML = history.series
    .map((bucket) => {
      const dt = new Date(bucket.h);
      const stamp = dt.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      if (bucket.status === 'empty') {
        return `<span class="status-bar" title="${stamp} · No data yet"></span>`;
      }
      const cls = bucket.status === 'up' ? 'up' : bucket.status === 'partial' ? 'partial' : 'down';
      const msText = bucket.avgMs !== null ? ` · avg ${bucket.avgMs}ms` : '';
      return `<span class="status-bar ${cls}" title="${stamp} · ${bucket.up} up / ${bucket.down} down${msText}"></span>`;
    })
    .join('');

  if (uptimeEl) {
    uptimeEl.textContent = history.uptimePct !== null
      ? `${history.uptimePct}% up (${history.totalChecks} checks)`
      : 'Collecting data…';
  }
}

function setBadge(el, ok, label) {
  if (!el) return;
  el.className = `pill ${ok ? 'pill-emerald' : 'pill-rose'}`;
  el.textContent = label;
}

function tr(enText, viText) {
  return window.WUYS_I18N ? window.WUYS_I18N.t(enText, viText) : enText;
}

function updateOverallBanner(botOnline, siteOnline) {
  const banner = document.getElementById('overallBanner');
  const dot = document.getElementById('overallDot');
  const title = document.getElementById('overallTitle');
  const sub = document.getElementById('overallSub');

  let overallState = 'outage';
  let overallHeading = tr('Major Outage', 'Gián đoạn nghiêm trọng');
  let overallDesc = tr(
    'Both Wuys Bot and wuysbot.cv failed to respond.',
    'Cả Wuys Bot và wuysbot.cv đều không phản hồi.'
  );

  if (botOnline && siteOnline) {
    overallState = 'operational';
    overallHeading = tr('All Systems Operational', 'Tất cả hệ thống hoạt động bình thường');
    overallDesc = tr(
      'Wuys Bot#8194 and wuysbot.cv are online and responding normally.',
      'Wuys Bot#8194 và wuysbot.cv đang trực tuyến và phản hồi ổn định.'
    );
  } else if (botOnline || siteOnline) {
    overallState = 'degraded';
    overallHeading = tr('Partial Outage', 'Gián đoạn một phần');
    overallDesc = botOnline
      ? tr('Wuys Bot#8194 is online, but wuysbot.cv could not be reached.', 'Wuys Bot#8194 đang online, nhưng không thể truy cập wuysbot.cv.')
      : tr('wuysbot.cv is online, but the Wuys Bot service reported offline or unreachable.', 'wuysbot.cv đang online, nhưng Wuys Bot đang ngoại tuyến hoặc không phản hồi.');
  }

  if (banner) banner.className = `card status-overall ${overallState}`;
  if (dot) dot.className = `status-indicator ${overallState}`;
  if (title) title.textContent = overallHeading;
  if (sub) sub.textContent = overallDesc;
}

let lastBotOnline = null;
let lastSiteOnline = null;
if (window.WUYS_I18N) {
  window.WUYS_I18N.onChange(() => {
    if (lastBotOnline !== null && lastSiteOnline !== null) {
      updateOverallBanner(lastBotOnline, lastSiteOnline);
    }
  });
}

async function pingEndpoint(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const start = performance.now();

  try {
    const res = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal
    });
    const ms = Math.round(performance.now() - start);
    let data = null;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      try {
        data = await res.json();
      } catch {
        data = null;
      }
    }
    return { ok: res.ok, http: res.status, ms, data, error: null };
  } catch (err) {
    const ms = Math.round(performance.now() - start);
    return { ok: false, http: null, ms, data: null, error: err && err.name === 'AbortError' ? 'timeout' : 'unreachable' };
  } finally {
    clearTimeout(timer);
  }
}

let checking = false;
let countdown = REFRESH_SECONDS;

function updateCountdownUI() {
  const el = document.getElementById('countdownText');
  if (el) el.textContent = `${countdown}s`;
}

async function runChecks(forceFresh = false) {
  if (checking) return;
  checking = true;
  const refreshBtn = document.getElementById('refreshBtn');
  const refreshBtnLabel = document.getElementById('refreshBtnLabel');
  if (refreshBtn) refreshBtn.disabled = true;
  if (refreshBtnLabel) refreshBtnLabel.textContent = 'Checking…';

  // Mode 1: 24/7 Server History API (Cloudflare Worker + Cron + KV)
  if (HISTORY_API_URL) {
    const apiUrl = forceFresh
      ? `${HISTORY_API_URL}${HISTORY_API_URL.includes('?') ? '&' : '?'}fresh=1`
      : HISTORY_API_URL;
    const apiRes = await pingEndpoint(apiUrl);
    if (apiRes.ok && apiRes.data && apiRes.data.bot && apiRes.data.site) {
      const { bot, site, lastChecked } = apiRes.data;
      const botOnline = Boolean(bot.ok);
      const siteOnline = Boolean(site.ok);

      setBadge(document.getElementById('botBadge'), botOnline, botOnline ? 'Online' : 'Offline');
      document.getElementById('botLatency').textContent = bot.http ? `${bot.ms} ms` : '—';
      document.getElementById('botHttp').textContent = bot.http ? String(bot.http) : 'ERR';
      document.getElementById('botState').textContent = bot.state || (botOnline ? 'running' : 'offline');

      setBadge(document.getElementById('siteBadge'), siteOnline, siteOnline ? 'Operational' : 'Outage');
      document.getElementById('siteLatency').textContent = site.http ? `${site.ms} ms` : '—';
      document.getElementById('siteHttp').textContent = site.http ? String(site.http) : 'ERR';
      document.getElementById('siteState').textContent = site.state || (siteOnline ? 'online' : 'unreachable');

      renderServerBars('botHistory', 'botUptime', 'botHistoryLabel', bot.history);
      renderServerBars('siteHistory', 'siteUptime', 'siteHistoryLabel', site.history);
      lastBotOnline = botOnline;
  lastSiteOnline = siteOnline;
  updateOverallBanner(botOnline, siteOnline);

      const lastEl = document.getElementById('lastChecked');
      if (lastEl && lastChecked) lastEl.textContent = new Date(lastChecked).toLocaleString();

      countdown = REFRESH_SECONDS;
      updateCountdownUI();
      if (refreshBtn) refreshBtn.disabled = false;
      if (refreshBtnLabel) refreshBtnLabel.textContent = 'Refresh Now';
      checking = false;
      return;
    }
  }

  // Mode 2: Direct browser ping fallback
  const [botRes, siteRes] = await Promise.all([
    pingEndpoint(BOT_URL),
    pingEndpoint(SITE_URL)
  ]);

  const now = Date.now();
  const botOnline = botRes.ok && (!botRes.data || botRes.data.online !== false);
  setBadge(document.getElementById('botBadge'), botOnline, botOnline ? 'Online' : 'Offline');
  document.getElementById('botLatency').textContent = botRes.http ? `${botRes.ms} ms` : '—';
  document.getElementById('botHttp').textContent = botRes.http ? String(botRes.http) : (botRes.error || 'ERR');
  document.getElementById('botState').textContent = (botRes.data && botRes.data.status) || (botOnline ? 'running' : 'offline');

  const siteOnline = siteRes.ok;
  setBadge(document.getElementById('siteBadge'), siteOnline, siteOnline ? 'Operational' : 'Outage');
  document.getElementById('siteLatency').textContent = siteRes.http ? `${siteRes.ms} ms` : '—';
  document.getElementById('siteHttp').textContent = siteRes.http ? String(siteRes.http) : (siteRes.error || 'ERR');
  document.getElementById('siteState').textContent = siteOnline ? 'online' : 'unreachable';

  historyData.bot.push({ t: now, ok: botOnline, ms: botRes.ms });
  historyData.site.push({ t: now, ok: siteOnline, ms: siteRes.ms });
  historyData.bot = historyData.bot.slice(-MAX_HISTORY);
  historyData.site = historyData.site.slice(-MAX_HISTORY);
  saveHistory(historyData);

  renderLocalBars('botHistory', 'botUptime', historyData.bot);
  renderLocalBars('siteHistory', 'siteUptime', historyData.site);
  lastBotOnline = botOnline;
  lastSiteOnline = siteOnline;
  updateOverallBanner(botOnline, siteOnline);

  const lastChecked = document.getElementById('lastChecked');
  if (lastChecked) lastChecked.textContent = new Date(now).toLocaleTimeString();

  countdown = REFRESH_SECONDS;
  updateCountdownUI();
  if (refreshBtn) refreshBtn.disabled = false;
  if (refreshBtnLabel) refreshBtnLabel.textContent = 'Refresh Now';
  checking = false;
}

const refreshBtn = document.getElementById('refreshBtn');
if (refreshBtn) {
  refreshBtn.addEventListener('click', () => runChecks(true));
}

const clearHistoryBtn = document.getElementById('clearHistoryBtn');
if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener('click', () => {
    historyData = { bot: [], site: [] };
    saveHistory(historyData);
    renderLocalBars('botHistory', 'botUptime', []);
    renderLocalBars('siteHistory', 'siteUptime', []);
  });
}

if (!HISTORY_API_URL) {
  renderLocalBars('botHistory', 'botUptime', historyData.bot);
  renderLocalBars('siteHistory', 'siteUptime', historyData.site);
}
runChecks(false);

setInterval(() => {
  if (checking) return;
  countdown -= 1;
  if (countdown <= 0) {
    runChecks(false);
  } else {
    updateCountdownUI();
  }
}, 1000);
