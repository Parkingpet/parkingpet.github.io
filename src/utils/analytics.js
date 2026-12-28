/**
 * Privacy-respecting landing-page visitor analytics for static GitHub Pages.
 *
 * Supports three zero-backend providers via Vite build-time env vars
 * (configure in .env.local or GitHub Actions repository variables):
 *   - VITE_GOATCOUNTER_SITE    (e.g. "parkingpet" -> https://parkingpet.goatcounter.com)
 *   - VITE_CF_BEACON_TOKEN     (Cloudflare Web Analytics token)
 *   - VITE_ANALYTICS_ENDPOINT  (Custom HTTPS webhook/worker endpoint via sendBeacon)
 *
 * Honors Do Not Track (DNT) and Global Privacy Control (GPC).
 */

const SESSION_KEY = 'parkingpet_analytics_events';

function isTrackingOptedOut() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return true;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return true;
  if (navigator.globalPrivacyControl === true) return true;
  return false;
}

function getUtmParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = {};
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
      const value = params.get(key);
      if (value) utm[key] = value.slice(0, 120);
    }
    return Object.keys(utm).length > 0 ? utm : undefined;
  } catch {
    return undefined;
  }
}

function detectBrowser(ua) {
  if (/Edg(?:A|iOS)?\//.test(ua)) return 'Edge';
  if (/OPR\//.test(ua)) return 'Opera';
  if (/(Firefox|FxiOS)\//.test(ua)) return 'Firefox';
  if (/(Chrome|CriOS)\//.test(ua)) return 'Chrome';
  if (/Safari\//.test(ua)) return 'Safari';
  return 'Other';
}

function detectOS(ua) {
  if (navigator.userAgentData?.platform) return navigator.userAgentData.platform;
  if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
  if (/Android/.test(ua)) return 'Android';
  if (/Windows/.test(ua)) return 'Windows';
  if (/Macintosh/.test(ua)) return 'macOS';
  if (/Linux/.test(ua)) return 'Linux';
  return 'Other';
}

function buildPayload(type, extra = {}) {
  const ua = navigator.userAgent || '';
  return {
    type,
    path: `${window.location.pathname}${window.location.hash || ''}`,
    title: document.title,
    referrer: document.referrer || 'direct',
    utm: getUtmParams(),
    browser: detectBrowser(ua),
    os: detectOS(ua),
    lang: navigator.language || 'unknown',
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown',
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    screen: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
    ts: new Date().toISOString(),
    ...extra
  };
}

function recordSessionEvent(payload) {
  try {
    const existing = JSON.parse(sessionStorage.getItem(SESSION_KEY) || '[]');
    existing.push(payload);
    const trimmed = existing.slice(-50);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(trimmed));
    window.__PORTFOLIO_ANALYTICS__ = {
      optedOut: false,
      providers: getConfiguredProviders(),
      events: trimmed
    };
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function getConfiguredProviders() {
  const providers = [];
  if (import.meta.env.VITE_GOATCOUNTER_SITE) providers.push('goatcounter');
  if (import.meta.env.VITE_CF_BEACON_TOKEN) providers.push('cloudflare');
  if (import.meta.env.VITE_ANALYTICS_ENDPOINT) providers.push('webhook');
  return providers;
}

function injectGoatCounter(siteCode) {
  if (!/^[a-z0-9-]+$/i.test(siteCode)) return;
  if (document.querySelector('script[data-goatcounter]')) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.dataset.goatcounter = `https://${siteCode}.goatcounter.com/count`;
  document.head.appendChild(script);
}

function injectCloudflareBeacon(token) {
  if (!/^[a-z0-9_-]{8,128}$/i.test(token)) return;
  if (document.querySelector('script[data-cf-beacon]')) return;

  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.dataset.cfBeacon = JSON.stringify({ token });
  document.head.appendChild(script);
}

function sendToCustomEndpoint(endpoint, payload) {
  try {
    const url = new URL(endpoint);
    if (url.protocol !== 'https:') return;
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon(url.toString(), blob);
    } else {
      fetch(url.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
        credentials: 'omit',
        referrerPolicy: 'strict-origin-when-cross-origin'
      }).catch(() => {});
    }
  } catch {
    // Ignore malformed endpoint URLs
  }
}

export function trackEvent(type, extra = {}) {
  if (isTrackingOptedOut()) return;

  const payload = buildPayload(type, extra);
  recordSessionEvent(payload);

  const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
  if (endpoint) {
    sendToCustomEndpoint(endpoint, payload);
  }

  if (type !== 'pageview' && typeof window.goatcounter?.count === 'function') {
    window.goatcounter.count({
      path: extra.eventPath || `event/${type}`,
      title: extra.label || type,
      event: true
    });
  }
}

export function initVisitorAnalytics() {
  if (typeof window === 'undefined') return () => {};

  if (isTrackingOptedOut()) {
    window.__PORTFOLIO_ANALYTICS__ = { optedOut: true, providers: [], events: [] };
    return () => {};
  }

  const gcSite = import.meta.env.VITE_GOATCOUNTER_SITE;
  const cfToken = import.meta.env.VITE_CF_BEACON_TOKEN;

  if (gcSite) injectGoatCounter(gcSite.trim());
  if (cfToken) injectCloudflareBeacon(cfToken.trim());

  trackEvent('pageview');

  const onHashChange = () => {
    trackEvent('section_view', {
      eventPath: `section/${(window.location.hash || '#top').replace('#', '')}`,
      label: window.location.hash || '#top'
    });
  };

  const onDocumentClick = (e) => {
    const anchor = e.target?.closest?.('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';

    if (href.endsWith('.pdf') || href.endsWith('.txt') || anchor.hasAttribute('download')) {
      trackEvent('download', {
        eventPath: `download/${href.split('/').pop()}`,
        label: anchor.textContent?.trim() || href,
        href
      });
      return;
    }

    if (href.startsWith('mailto:') || href.startsWith('tel:')) {
      trackEvent('contact_click', {
        eventPath: `contact/${href.split(':')[0]}`,
        label: href.split(':')[0]
      });
      return;
    }

    if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) {
      try {
        const host = new URL(href).hostname;
        trackEvent('outbound_click', {
          eventPath: `outbound/${host}`,
          label: anchor.textContent?.trim() || host,
          href
        });
      } catch {
        // Ignore invalid URLs
      }
    }
  };

  window.addEventListener('hashchange', onHashChange);
  document.addEventListener('click', onDocumentClick, { passive: true });

  return () => {
    window.removeEventListener('hashchange', onHashChange);
    document.removeEventListener('click', onDocumentClick);
  };
}
