import React, { useEffect, useRef, useState } from 'react';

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
    { label: 'Platform', value: uaData?.platform || nav.platform || 'Unknown' },
    brands ? { label: 'Browser', value: brands } : null,
    { label: 'Viewport', value: `${window.innerWidth}×${window.innerHeight} @${window.devicePixelRatio || 1}x` },
    { label: 'Screen', value: `${scr.width}×${scr.height} (${scr.colorDepth}-bit ${gamut})` },
    { label: 'Orientation', value: scr.orientation?.type || (window.innerWidth >= window.innerHeight ? 'landscape' : 'portrait') },
    { label: 'CPU / RAM', value: `${nav.hardwareConcurrency || '?'} cores / ${nav.deviceMemory ? `${nav.deviceMemory} GB` : 'n/a'}` },
    { label: 'GPU', value: `${glInfo.renderer}` },
    { label: 'GPU Vendor', value: glInfo.vendor },
    { label: 'Input', value: `${pointerType} · touch:${nav.maxTouchPoints ?? 0}` },
    { label: 'Locale', value: `${nav.language || 'Unknown'}${nav.languages?.length > 1 ? ` (+${nav.languages.length - 1})` : ''}` },
    { label: 'Timezone', value: `${tz} (UTC${offsetSign}${offsetHrs}:${offsetRem})` },
    { label: 'Network', value: `${nav.onLine ? 'Online' : 'Offline'}${networkParts.length ? ` · ${networkParts.join(' · ')}` : ''}` },
    { label: 'Prefs', value: `${colorScheme} · motion:${reducedMotion} · dnt:${nav.doNotTrack || 'unset'}` },
    { label: 'Capabilities', value: capabilities.join(', ') || 'Standard' },
    { label: 'Connection', value: `${window.location.protocol.replace(':', '').toUpperCase()} · ref:${document.referrer || 'direct'}` },
    { label: 'Mobile', value: uaData ? String(uaData.mobile) : /Mobi|Android/i.test(nav.userAgent) ? 'true' : 'false' },
    { label: 'User-Agent', value: nav.userAgent }
  ].filter(Boolean);
}

export default function Footer() {
  const [info, setInfo] = useState(() => collectBrowserInfo());
  const [hovered, setHovered] = useState(false);
  const trackRef = useRef(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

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

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    let offset = 0;
    let speed = 26; // px per second (left to right)

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      const motionPaused = Boolean(document.querySelector('[data-motion="paused"]'));

      if (track && !motionPaused) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          const targetSpeed = hoveredRef.current ? 5.5 : 26;
          speed += (targetSpeed - speed) * 0.08;
          offset += speed * dt;
          if (offset >= halfWidth) {
            offset -= halfWidth;
          }
          // Move smoothly from left to right (-halfWidth -> 0)
          const translateX = -halfWidth + offset;
          track.style.transform = `translate3d(${translateX}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [info.length]);

  const tiles = [...info, ...info];

  return (
    <footer
      aria-label="Connected browser diagnostics"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.container,
        ...(hovered ? styles.containerHovered : {})
      }}
    >
      <div style={styles.headerRow}>
        <span style={{ ...styles.heading, color: hovered ? '#fca5a5' : '#64748b' }}>
          CLIENT ENVIRONMENT TELEMETRY
        </span>
        <span style={{ ...styles.hint, color: hovered ? '#f87171' : '#475569' }}>
          {hovered ? 'SLOWED · INSPECTING' : 'LIVE STREAM →'}
        </span>
      </div>

      <div style={styles.viewport}>
        <div ref={trackRef} style={styles.track}>
          {tiles.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="tabular-nums"
              aria-hidden={idx >= info.length ? 'true' : undefined}
              style={{
                ...styles.tile,
                ...(hovered ? styles.tileHovered : {})
              }}
            >
              <span style={{ ...styles.key, color: hovered ? '#fca5a5' : '#7dd3fc' }}>
                {item.label}
              </span>
              <span style={styles.value}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

const styles = {
  container: {
    marginTop: '18px',
    padding: '10px 12px 12px',
    border: '1px solid rgba(56, 189, 248, 0.18)',
    background: 'rgba(6, 10, 20, 0.78)',
    borderRadius: '12px',
    fontFamily: 'var(--font-mono)',
    overflow: 'hidden',
    transition: 'background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease'
  },
  containerHovered: {
    background: 'linear-gradient(135deg, rgba(127, 29, 29, 0.52), rgba(69, 10, 10, 0.72))',
    borderColor: 'rgba(239, 68, 68, 0.65)',
    boxShadow: '0 0 28px rgba(239, 68, 68, 0.24), inset 0 1px 0 rgba(252, 165, 165, 0.14)'
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '7px',
    padding: '0 2px'
  },
  heading: {
    fontSize: '9px',
    letterSpacing: '0.12em',
    fontWeight: 700,
    transition: 'color 0.3s ease'
  },
  hint: {
    fontSize: '8.5px',
    letterSpacing: '0.1em',
    fontWeight: 600,
    transition: 'color 0.3s ease'
  },
  viewport: {
    width: '100%',
    overflow: 'hidden',
    maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
    WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)'
  },
  track: {
    display: 'flex',
    alignItems: 'stretch',
    gap: '8px',
    width: 'max-content',
    willChange: 'transform'
  },
  tile: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '2px',
    padding: '6px 10px',
    borderRadius: '7px',
    background: 'rgba(12, 20, 38, 0.85)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    maxWidth: '280px',
    flexShrink: 0,
    transition: 'background-color 0.3s ease, border-color 0.3s ease'
  },
  tileHovered: {
    background: 'rgba(69, 10, 10, 0.78)',
    borderColor: 'rgba(248, 113, 113, 0.45)'
  },
  key: {
    fontSize: '8.5px',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    fontWeight: 700,
    transition: 'color 0.3s ease'
  },
  value: {
    fontSize: '9.5px',
    color: '#cbd5e1',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
};
