import React, { useEffect, useState } from 'react';

function getWebGLInfo() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return { vendor: 'Unavailable', renderer: 'Unavailable' };
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      return {
        vendor: gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) || 'Unknown',
        renderer: gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || 'Unknown'
      };
    }
    return {
      vendor: gl.getParameter(gl.VENDOR) || 'Unknown',
      renderer: gl.getParameter(gl.RENDERER) || 'Unknown'
    };
  } catch {
    return { vendor: 'Unavailable', renderer: 'Unavailable' };
  }
}

function collectBrowserInfo() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return [];

  const nav = navigator;
  const scr = window.screen;
  const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
  const uaData = nav.userAgentData;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
  const offsetMin = -new Date().getTimezoneOffset();
  const offsetSign = offsetMin >= 0 ? '+' : '-';
  const offsetHrs = String(Math.floor(Math.abs(offsetMin) / 60)).padStart(2, '0');
  const offsetRem = String(Math.abs(offsetMin) % 60).padStart(2, '0');
  const glInfo = getWebGLInfo();

  const brands = uaData?.brands?.length
    ? uaData.brands.map((b) => `${b.brand} ${b.version}`).join(', ')
    : null;

  const colorScheme = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'reduce' : 'no-preference';
  const gamut = window.matchMedia?.('(color-gamut: p3)').matches
    ? 'P3'
    : window.matchMedia?.('(color-gamut: srgb)').matches
      ? 'sRGB'
      : 'standard';
  const pointerType = window.matchMedia?.('(pointer: fine)').matches
    ? 'fine'
    : window.matchMedia?.('(pointer: coarse)').matches
      ? 'coarse'
      : 'none';

  const networkParts = [];
  if (conn?.effectiveType) networkParts.push(conn.effectiveType.toUpperCase());
  if (typeof conn?.downlink === 'number') networkParts.push(`${conn.downlink} Mbps`);
  if (typeof conn?.rtt === 'number') networkParts.push(`${conn.rtt}ms RTT`);
  if (conn?.saveData) networkParts.push('Save-Data');

  const capabilities = [
    nav.cookieEnabled ? 'Cookies' : null,
    typeof WebAssembly === 'object' ? 'WASM' : null,
    'serviceWorker' in nav ? 'SW' : null,
    'indexedDB' in window ? 'IDB' : null,
    'clipboard' in nav ? 'Clipboard' : null,
    nav.pdfViewerEnabled ? 'PDF' : null,
    'share' in nav ? 'WebShare' : null
  ].filter(Boolean);

  return [
    { label: 'UA', value: nav.userAgent },
    brands ? { label: 'Brands', value: brands } : null,
    { label: 'Platform', value: uaData?.platform || nav.platform || 'Unknown' },
    { label: 'Mobile', value: uaData ? String(uaData.mobile) : /Mobi|Android/i.test(nav.userAgent) ? 'true' : 'false' },
    { label: 'Viewport', value: `${window.innerWidth}×${window.innerHeight} @${window.devicePixelRatio || 1}x` },
    { label: 'Screen', value: `${scr.width}×${scr.height} (avail ${scr.availWidth}×${scr.availHeight}, ${scr.colorDepth}-bit, ${gamut})` },
    { label: 'Orientation', value: scr.orientation?.type || (window.innerWidth >= window.innerHeight ? 'landscape' : 'portrait') },
    { label: 'CPU / RAM', value: `${nav.hardwareConcurrency || '?'} cores / ${nav.deviceMemory ? `${nav.deviceMemory} GB` : 'n/a'}` },
    { label: 'Input', value: `pointer:${pointerType}, touchPoints:${nav.maxTouchPoints ?? 0}` },
    { label: 'GPU', value: `${glInfo.renderer} (${glInfo.vendor})` },
    { label: 'Locale', value: `${nav.language || 'Unknown'}${nav.languages?.length > 1 ? ` [${nav.languages.join(', ')}]` : ''}` },
    { label: 'Timezone', value: `${tz} (UTC${offsetSign}${offsetHrs}:${offsetRem})` },
    { label: 'Network', value: `${nav.onLine ? 'Online' : 'Offline'}${networkParts.length ? ` · ${networkParts.join(' · ')}` : ''}` },
    { label: 'Prefs', value: `scheme:${colorScheme}, motion:${reducedMotion}, dnt:${nav.doNotTrack || 'unset'}` },
    { label: 'Capabilities', value: capabilities.join(', ') || 'Standard' },
    { label: 'Connection', value: `${window.location.protocol.replace(':', '').toUpperCase()} · ref:${document.referrer || 'direct'}` }
  ].filter(Boolean);
}

export default function Footer() {
  const [info, setInfo] = useState(() => collectBrowserInfo());

  useEffect(() => {
    const refresh = () => setInfo(collectBrowserInfo());
    window.addEventListener('resize', refresh);
    window.addEventListener('online', refresh);
    window.addEventListener('offline', refresh);
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    conn?.addEventListener?.('change', refresh);

    return () => {
      window.removeEventListener('resize', refresh);
      window.removeEventListener('online', refresh);
      window.removeEventListener('offline', refresh);
      conn?.removeEventListener?.('change', refresh);
    };
  }, []);

  return (
    <footer style={styles.container} aria-label="Connected browser diagnostics">
      <div style={styles.heading}>CLIENT ENVIRONMENT TELEMETRY</div>
      <div className="tabular-nums" style={styles.readout}>
        {info.map((item, idx) => (
          <span key={item.label} style={styles.entry}>
            <span style={styles.key}>{item.label}:</span> {item.value}
            {idx < info.length - 1 ? <span style={styles.sep} aria-hidden="true"> · </span> : null}
          </span>
        ))}
      </div>
    </footer>
  );
}

const styles = {
  container: {
    marginTop: '18px',
    padding: '10px 12px',
    borderTop: '1px solid rgba(56, 189, 248, 0.14)',
    background: 'rgba(6, 10, 20, 0.65)',
    borderRadius: '10px',
    fontFamily: 'var(--font-mono)',
    color: '#64748b'
  },
  heading: {
    fontSize: '9px',
    letterSpacing: '0.12em',
    color: '#475569',
    marginBottom: '5px',
    fontWeight: 700
  },
  readout: {
    fontSize: '9.5px',
    lineHeight: 1.55,
    wordBreak: 'break-word'
  },
  entry: {
    display: 'inline'
  },
  key: {
    color: '#7dd3fc',
    opacity: 0.78,
    fontWeight: 600
  },
  sep: {
    color: '#334155'
  }
};
