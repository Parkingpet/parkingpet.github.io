import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { DevToolsMotionGraphic, KineticText, SPRING_SPIN } from '../motion/MotionSystem';
import { CLI_INSTALL_COMMANDS, QUICK_LINK_GROUPS } from './quickLinksData';
import { CLI_SYNTAX_DECKS, INFRA_SYNTAX_DECKS, MSADMIN_SYNTAX_DECKS, TOOL_SAMPLES } from './toolPresets';

const HTTP_STATUS_MAP = {
  200: ['OK', 'Request succeeded normally.'],
  201: ['Created', 'Resource successfully created (typical for POST).'],
  204: ['No Content', 'Succeeded with empty response body (common for DELETE/PUT).'],
  301: ['Moved Permanently', 'Permanent redirect; browsers and CDNs cache aggressively.'],
  302: ['Found', 'Temporary redirect; check Location header.'],
  304: ['Not Modified', 'Cached copy still valid (ETag / If-Modified-Since matched).'],
  400: ['Bad Request', 'Malformed payload, invalid JSON, or missing required parameter.'],
  401: ['Unauthorized', 'Missing or expired authentication token / credentials.'],
  403: ['Forbidden', 'Authenticated, but IAM/RBAC/WAF policy denies access.'],
  404: ['Not Found', 'Route or resource missing; verify ingress/rewrite rules.'],
  408: ['Request Timeout', 'Client took too long to send the request.'],
  409: ['Conflict', 'State or version conflict (duplicate key or stale ETag).'],
  418: ["I'm a Teapot", 'RFC 2324 Easter egg; occasionally used by WAFs to block bots.'],
  422: ['Unprocessable Entity', 'Syntax valid, but schema or semantic validation failed.'],
  429: ['Too Many Requests', 'Rate limit hit; inspect Retry-After header and backoff.'],
  500: ['Internal Server Error', 'Unhandled backend exception; check application logs.'],
  502: ['Bad Gateway', 'Upstream origin/pod returned invalid response or crashed.'],
  503: ['Service Unavailable', 'Origin overloaded, draining, or failing health checks.'],
  504: ['Gateway Timeout', 'Upstream did not respond before proxy/LB timeout.']
};

const TOOL_PLACEHOLDERS = {
  base64: 'Enter UTF-8 text to encode or Base64 string to decode…',
  json: '{"service":"api","replicas":3,"healthy":true}',
  yaml: 'Paste simple key: value YAML (for YAML→JSON) or JSON object (for JSON→YAML)…',
  timestamp: 'Enter Unix seconds (e.g. 1735689600) or ISO date (e.g. 2026-12-28T00:00:00Z)…',
  uuid: 'Click Generate or Bulk5 to create cryptographically random v4 UUIDs…',
  secret: 'Click Password32, HexKey256, or UrlToken to generate secure secrets…',
  url: 'Enter URL or query text to encode/decode…',
  sha256: 'Enter text to hash with SHA-256, SHA-512, or SHA-1…',
  jwt: 'Paste a JWT (header.payload.signature) to inspect header, payload & expiry…',
  cron: 'Enter 5-field cron (e.g. */15 9-17 * * 1-5) or click a preset…',
  chmod: 'Enter octal (e.g. 755, 644, 600) or symbolic (e.g. rwxr-xr-x)…',
  http: 'Enter HTTP status code (e.g. 429, 502, 304) or click a class preset…',
  regex: 'Line 1: regex pattern\nLine 2: flags (e.g. gi)\nLine 3+: text to test…',
  mac: 'Enter MAC address in any format (e.g. aa:bb:cc:dd:ee:ff or aabb.ccdd.eeff)…',
  ip: 'Enter IPv4 address (e.g. 192.168.1.10)…',
  subnet: 'Enter IPv4 CIDR block (e.g. 10.24.0.0/22 or 192.168.1.0/24)…',
  sedawk: 'Line 1: pattern / delimiter / op\nLine 2: replacement / field#\nLine 3+: text…'
};

function describeCronField(val, unit, names) {
  if (val === '*') return `every ${unit}`;
  if (val.startsWith('*/')) return `every ${val.slice(2)} ${unit}s`;
  if (names && names[val]) return names[val];
  if (val.includes('-')) {
    const [a, b] = val.split('-');
    return `${names?.[a] || a} through ${names?.[b] || b}`;
  }
  return `${unit} ${val}`;
}

export default function Tools() {
  const [activeTab, setActiveTab] = useState('base64');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [pulseCount, setPulseCount] = useState(0);
  const [collapsedTools, setCollapsedTools] = useState({});
  const [collapsedLinks, setCollapsedLinks] = useState({
    quickLinks: true,
    consoles: true,
    azure: true,
    aws: true,
    gcp: true,
    cliCurls: true
  });

  const copyText = (text, id) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? '' : prev)), 1600);
    }).catch(() => {});
  };

  const hashWith = async (algo) => {
    try {
      const data = new TextEncoder().encode(input);
      const buf = await crypto.subtle.digest(algo, data);
      const hex = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      setOutput(`${algo}: ${hex}`);
    } catch {
      setOutput(`Error generating ${algo} hash`);
    }
  };

  const tools = {
    base64: {
      name: 'Base64',
      encode: () => {
        if (input.length > 10000) { setOutput('Error: Input too long'); return; }
        try {
          const bytes = new TextEncoder().encode(input);
          let binary = '';
          bytes.forEach((b) => { binary += String.fromCharCode(b); });
          setOutput(btoa(binary));
        } catch { setOutput('Error encoding Base64'); }
      },
      decode: () => {
        if (input.length > 14000) { setOutput('Error: Input too long'); return; }
        try {
          const binary = atob(input.trim());
          const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
          setOutput(new TextDecoder().decode(bytes));
        } catch { setOutput('Invalid Base64 string'); }
      }
    },
    json: {
      name: 'JSON',
      format: () => {
        if (input.length > 25000) { setOutput('Error: Input too long'); return; }
        try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); }
        catch (e) { setOutput(`Invalid JSON: ${e.message}`); }
      },
      minify: () => {
        if (input.length > 25000) { setOutput('Error: Input too long'); return; }
        try { setOutput(JSON.stringify(JSON.parse(input))); }
        catch (e) { setOutput(`Invalid JSON: ${e.message}`); }
      }
    },
    yaml: {
      name: 'YAML ↔ JSON',
      yamlToJson: () => {
        try {
          if (input.length > 4096) throw new Error('Input too long');
          const obj = {};
          input.split('\n').forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('#')) return;
            const colonIndex = trimmed.indexOf(':');
            if (colonIndex !== -1) {
              const key = trimmed.slice(0, colonIndex).trim();
              let val = trimmed.slice(colonIndex + 1).trim();
              if (val === 'true') val = true;
              else if (val === 'false') val = false;
              else if (/^-?\d+(\.\d+)?$/.test(val)) val = Number(val);
              if (key) obj[key] = val;
            }
          });
          setOutput(JSON.stringify(obj, null, 2));
        } catch (e) { setOutput(`Error: ${e.message}`); }
      },
      jsonToYaml: () => {
        try {
          const parsed = JSON.parse(input);
          const toYaml = (val, indent = 0) => {
            const pad = '  '.repeat(indent);
            if (Array.isArray(val)) {
              return val.map((item) => `${pad}- ${typeof item === 'object' && item !== null ? '\n' + toYaml(item, indent + 1) : item}`).join('\n');
            }
            if (typeof val === 'object' && val !== null) {
              return Object.entries(val)
                .map(([k, v]) => (typeof v === 'object' && v !== null ? `${pad}${k}:\n${toYaml(v, indent + 1)}` : `${pad}${k}: ${v}`))
                .join('\n');
            }
            return `${pad}${val}`;
          };
          setOutput(toYaml(parsed));
        } catch (e) { setOutput(`Invalid JSON: ${e.message}`); }
      }
    },
    jwt: {
      name: 'JWT Decoder',
      decode: () => {
        try {
          const parts = input.trim().split('.');
          if (parts.length !== 3) throw new Error('Expected 3 dot-separated segments');
          const decodePart = (seg) => {
            const b64 = seg.replace(/-/g, '+').replace(/_/g, '/');
            const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
            return JSON.parse(atob(padded));
          };
          const header = decodePart(parts[0]);
          const payload = decodePart(parts[1]);
          let status = 'No exp claim';
          if (typeof payload.exp === 'number') {
            const expDate = new Date(payload.exp * 1000);
            const expired = Date.now() > expDate.getTime();
            status = `${expired ? 'EXPIRED' : 'VALID'} (${expDate.toISOString()})`;
          }
          setOutput(
            `Status: ${status}\n\nHeader:\n${JSON.stringify(header, null, 2)}\n\nPayload:\n${JSON.stringify(payload, null, 2)}`
          );
        } catch (e) { setOutput(`Invalid JWT token: ${e.message}`); }
      }
    },
    cron: {
      name: 'Cron Parser',
      parse: () => {
        const expr = input.trim();
        const parts = expr.split(/\s+/);
        if (parts.length !== 5) {
          setOutput('Expected 5 space-separated fields: min hour dom month dow\nExample: */15 9-17 * * 1-5');
          return;
        }
        const [min, hr, dom, mon, dow] = parts;
        const days = { '0': 'Sun', '1': 'Mon', '2': 'Tue', '3': 'Wed', '4': 'Thu', '5': 'Fri', '6': 'Sat', '7': 'Sun' };
        const months = { '1': 'Jan', '2': 'Feb', '3': 'Mar', '4': 'Apr', '5': 'May', '6': 'Jun', '7': 'Jul', '8': 'Aug', '9': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec' };
        setOutput(
          `Expression: ${expr}\n` +
          `Minute:      ${describeCronField(min, 'minute')}\n` +
          `Hour:        ${describeCronField(hr, 'hour')}\n` +
          `Day/Month:   ${describeCronField(dom, 'day')}\n` +
          `Month:       ${describeCronField(mon, 'month', months)}\n` +
          `Day/Week:    ${describeCronField(dow, 'weekday', days)}`
        );
      },
      presets: () => setOutput(
        '*/5 * * * *    → Every 5 minutes\n' +
        '0 * * * *      → Top of every hour\n' +
        '0 0 * * *      → Daily at 00:00 UTC\n' +
        '0 9 * * 1-5    → Weekdays at 09:00\n' +
        '0 2 * * 0      → Weekly on Sunday at 02:00'
      ),
      syntaxGuide: () => setOutput(
        '┌───────── minute (0 - 59)\n' +
        '│ ┌─────── hour (0 - 23)\n' +
        '│ │ ┌───── day of month (1 - 31)\n' +
        '│ │ │ ┌─── month (1 - 12)\n' +
        '│ │ │ │ ┌─ day of week (0 - 6, Sun = 0)\n' +
        '* * * * *\n\n' +
        'Operators: * (any)  , (list)  - (range)  / (step)'
      )
    },
    chmod: {
      name: 'Chmod Calc',
      calculate: () => {
        const val = input.trim();
        const octalToSym = (d) => `${d & 4 ? 'r' : '-'}${d & 2 ? 'w' : '-'}${d & 1 ? 'x' : '-'}`;
        if (/^[0-7]{3}$/.test(val)) {
          const [u, g, o] = val.split('').map(Number);
          const sym = `${octalToSym(u)}${octalToSym(g)}${octalToSym(o)}`;
          setOutput(
            `Octal:    ${val}\n` +
            `Symbolic: -${sym}\n` +
            `Owner:    ${octalToSym(u)} (${u})\n` +
            `Group:    ${octalToSym(g)} (${g})\n` +
            `Other:    ${octalToSym(o)} (${o})\n` +
            `Command:  chmod ${val} <target>`
          );
          return;
        }
        const cleaned = val.replace(/^[-dl]/, '');
        if (/^[r-][w-][x-][r-][w-][x-][r-][w-][x-]$/.test(cleaned)) {
          const toOct = (tri) => (tri[0] === 'r' ? 4 : 0) + (tri[1] === 'w' ? 2 : 0) + (tri[2] === 'x' ? 1 : 0);
          const u = toOct(cleaned.slice(0, 3));
          const g = toOct(cleaned.slice(3, 6));
          const o = toOct(cleaned.slice(6, 9));
          setOutput(`Symbolic: -${cleaned}\nOctal:    ${u}${g}${o}\nCommand:  chmod ${u}${g}${o} <target>`);
          return;
        }
        setOutput('Enter 3-digit octal (e.g. 755, 644, 600) or 9-char symbolic (e.g. rwxr-xr-x).');
      },
      common: () => setOutput(
        '600 (-rw-------) → SSH private keys & secrets\n' +
        '644 (-rw-r--r--) → Config files & web assets\n' +
        '700 (drwx------) → Private directories (~/.ssh)\n' +
        '755 (drwxr-xr-x) → Executables, scripts & public dirs'
      )
    },
    secret: {
      name: 'Secret Gen',
      password32: () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+';
        const bytes = new Uint8Array(32);
        crypto.getRandomValues(bytes);
        setOutput(Array.from(bytes, (b) => chars[b % chars.length]).join(''));
      },
      hexKey256: () => {
        const bytes = new Uint8Array(32);
        crypto.getRandomValues(bytes);
        setOutput(Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join(''));
      },
      urlToken: () => {
        const bytes = new Uint8Array(32);
        crypto.getRandomValues(bytes);
        let bin = '';
        bytes.forEach((b) => { bin += String.fromCharCode(b); });
        setOutput(btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''));
      }
    },
    http: {
      name: 'HTTP Status',
      lookup: () => {
        const code = parseInt(input.trim(), 10);
        const found = HTTP_STATUS_MAP[code];
        if (!found) {
          setOutput('Unknown status code. Try 200, 204, 301, 304, 401, 403, 404, 429, 500, 502, 503, 504.');
          return;
        }
        setOutput(`${code} ${found[0]}\n${found[1]}`);
      },
      errors4xx5xx: () => {
        const list = [400, 401, 403, 404, 429, 500, 502, 503, 504]
          .map((c) => `${c} ${HTTP_STATUS_MAP[c][0]} — ${HTTP_STATUS_MAP[c][1]}`)
          .join('\n');
        setOutput(list);
      }
    },
    subnet: {
      name: 'Subnet Calc',
      calculate: () => {
        try {
          const match = input.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
          if (!match) { setOutput('Invalid CIDR format. Use format: 192.168.1.0/24'); return; }
          const octets = match.slice(1, 5).map(Number);
          const prefix = Number(match[5]);
          if (octets.some((o) => o > 255 || o < 0) || prefix < 0 || prefix > 32) {
            setOutput('Invalid IP or Prefix. Octets must be 0-255, Prefix 0-32.');
            return;
          }
          const ipNum = ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
          const maskNum = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
          const networkNum = (ipNum & maskNum) >>> 0;
          const broadcastNum = (networkNum | (~maskNum >>> 0)) >>> 0;
          const toIP = (num) => [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
          const hosts = prefix >= 31 ? 0 : Math.pow(2, 32 - prefix) - 2;
          setOutput(
            `IP Address:       ${octets.join('.')}\n` +
            `Subnet Mask:      ${toIP(maskNum)}\n` +
            `Network Address:  ${toIP(networkNum)}\n` +
            `Broadcast:        ${toIP(broadcastNum)}\n` +
            `Usable Hosts:     ${hosts.toLocaleString()}\n` +
            `Host Range:       ${prefix >= 31 ? 'N/A' : `${toIP(networkNum + 1)} – ${toIP(broadcastNum - 1)}`}`
          );
        } catch { setOutput('Error calculating subnet'); }
      }
    },
    sha256: {
      name: 'Hash Gen',
      sha256: () => hashWith('SHA-256'),
      sha512: () => hashWith('SHA-512'),
      sha1: () => hashWith('SHA-1')
    },
    timestamp: {
      name: 'Timestamp',
      toDate: () => {
        if (input.length > 50) { setOutput('Error: Input too long'); return; }
        const num = parseInt(input.trim(), 10);
        const ms = String(num).length > 11 ? num : num * 1000;
        const d = new Date(ms);
        setOutput(Number.isNaN(d.getTime()) ? 'Invalid timestamp' : `UTC:   ${d.toISOString()}\nLocal: ${d.toLocaleString()}`);
      },
      toUnix: () => {
        if (input.length > 50) { setOutput('Error: Input too long'); return; }
        const ms = new Date(input.trim()).getTime();
        setOutput(Number.isNaN(ms) ? 'Invalid date string' : Math.floor(ms / 1000).toString());
      },
      now: () => {
        const now = Date.now();
        setOutput(`Unix (s):  ${Math.floor(now / 1000)}\nUnix (ms): ${now}\nISO UTC:   ${new Date(now).toISOString()}`);
      }
    },
    uuid: {
      name: 'UUID',
      generate: () => setOutput(crypto.randomUUID()),
      bulk5: () => setOutput(Array.from({ length: 5 }, () => crypto.randomUUID()).join('\n'))
    },
    url: {
      name: 'URL',
      encode: () => { if (input.length > 5000) { setOutput('Error: Input too long'); return; } setOutput(encodeURIComponent(input)); },
      decode: () => {
        if (input.length > 5000) { setOutput('Error: Input too long'); return; }
        try { setOutput(decodeURIComponent(input)); }
        catch { setOutput('Invalid URL encoding'); }
      }
    },
    regex: {
      name: 'Regex',
      test: () => {
        try {
          if (input.length > 2048) throw new Error('Input too long');
          const [pattern, flags, ...rest] = input.split('\n');
          if (!pattern || pattern.length > 128) throw new Error('Provide pattern on line 1 (max 128 chars)');
          const target = rest.length > 0 ? rest.join('\n') : input;
          const regex = new RegExp(pattern, flags || '');
          setOutput(regex.test(target) ? 'Match found' : 'No match');
        } catch (e) { setOutput(`Error: ${e.message}`); }
      },
      match: () => {
        try {
          if (input.length > 2048) throw new Error('Input too long');
          const [pattern, flags, ...rest] = input.split('\n');
          if (!pattern || pattern.length > 128) throw new Error('Provide pattern on line 1 (max 128 chars)');
          const target = rest.length > 0 ? rest.join('\n') : input;
          const regex = new RegExp(pattern, flags || 'g');
          const matches = target.match(regex);
          setOutput(matches ? matches.join('\n') : 'No matches');
        } catch (e) { setOutput(`Error: ${e.message}`); }
      },
      syntaxRef: () => setOutput(
        'Flags: g (global) · i (case-insensitive) · m (multiline)\n' +
        '\\d (digit)  \\w (word)  \\s (whitespace)  \\b (word boundary)\n' +
        '^ (start)   $ (end)    + (1+)  * (0+)  ? (optional)  {n,m}\n' +
        '(?:...) non-capturing group · (?=...) positive lookahead'
      )
    },
    mac: {
      name: 'MAC Format',
      colon: () => {
        const clean = input.replace(/[^a-fA-F0-9]/g, '');
        if (clean.length !== 12) { setOutput('Invalid MAC address length (need 12 hex digits)'); return; }
        setOutput(clean.match(/.{1,2}/g).join(':').toUpperCase());
      },
      hyphen: () => {
        const clean = input.replace(/[^a-fA-F0-9]/g, '');
        if (clean.length !== 12) { setOutput('Invalid MAC address length'); return; }
        setOutput(clean.match(/.{1,2}/g).join('-').toUpperCase());
      },
      dot: () => {
        const clean = input.replace(/[^a-fA-F0-9]/g, '');
        if (clean.length !== 12) { setOutput('Invalid MAC address length'); return; }
        setOutput(clean.match(/.{1,4}/g).join('.').toLowerCase());
      }
    },
    ip: {
      name: 'IP Convert',
      binary: () => {
        const octets = input.trim().split('.');
        if (octets.length !== 4 || octets.some((n) => !/^\d+$/.test(n) || Number(n) > 255)) { setOutput('Invalid IPv4 address'); return; }
        setOutput(octets.map((n) => Number(n).toString(2).padStart(8, '0')).join('.'));
      },
      hex: () => {
        const octets = input.trim().split('.');
        if (octets.length !== 4 || octets.some((n) => !/^\d+$/.test(n) || Number(n) > 255)) { setOutput('Invalid IPv4 address'); return; }
        setOutput(octets.map((n) => Number(n).toString(16).padStart(2, '0')).join('.').toUpperCase());
      },
      decimal: () => {
        const octets = input.trim().split('.');
        if (octets.length !== 4 || octets.some((n) => !/^\d+$/.test(n) || Number(n) > 255)) { setOutput('Invalid IPv4 address'); return; }
        const dec = octets.reduce((acc, n) => acc * 256 + Number(n), 0);
        setOutput(dec.toString());
      }
    },
    sedawk: {
      name: 'Sed / Awk',
      findReplace: () => {
        try {
          const lines = input.split('\n');
          const [pattern, replacement] = lines.slice(0, 2);
          if (pattern === undefined || replacement === undefined) {
            setOutput('Format:\nLine 1: pattern\nLine 2: replacement\nLine 3+: text');
            return;
          }
          setOutput(lines.slice(2).join('\n').replace(new RegExp(pattern, 'g'), replacement));
        } catch (e) { setOutput(`Error: ${e.message}`); }
      },
      extractFields: () => {
        try {
          const lines = input.split('\n');
          const delimiter = lines[0] || ' ';
          const fieldNum = parseInt(lines[1], 10) || 1;
          const result = lines.slice(2).map((line) => (line.split(new RegExp(delimiter))[fieldNum - 1] || '')).join('\n');
          setOutput(result);
        } catch (e) { setOutput(`Error: ${e.message}`); }
      },
      countLines: () => {
        const lines = input.split('\n').filter((l) => l.trim());
        const words = input.split(/\s+/).filter(Boolean).length;
        setOutput(`Non-empty lines: ${lines.length}\nWords:           ${words}\nCharacters:      ${input.length}`);
      },
      sortDedup: () => {
        const unique = Array.from(new Set(input.split('\n').map((l) => l.trim()).filter(Boolean))).sort();
        setOutput(unique.join('\n'));
      },
      sedSyntax: () => setOutput(
        "# Common sed CLI Syntax\nsed 's/old/new/g' file.txt             # Replace all occurrences\nsed -i.bak 's/foo/bar/g' file.txt      # In-place edit with backup\nsed '/^#/d; /^$/d' config.conf         # Strip comments & blank lines\nsed -n '10,25p' app.log                # Print lines 10 through 25"
      ),
      awkSyntax: () => setOutput(
        "# Common awk CLI Syntax\nawk -F',' '{print $1, $3}' data.csv    # Print columns 1 and 3\nawk '$3 > 500 {print $0}' access.log   # Filter by numeric column\nawk '{count[$1]++} END {for (k in count) print count[k], k}' log | sort -nr"
      )
    },
    cli: {
      name: 'CLI Refs',
      docker: () => setOutput(CLI_SYNTAX_DECKS.docker),
      kubectl: () => setOutput(CLI_SYNTAX_DECKS.kubectl),
      terraform: () => setOutput(CLI_SYNTAX_DECKS.terraform),
      aws: () => setOutput(CLI_SYNTAX_DECKS.aws),
      gcpAzure: () => setOutput(CLI_SYNTAX_DECKS.gcpAzure),
      git: () => setOutput(CLI_SYNTAX_DECKS.git),
      linux: () => setOutput(CLI_SYNTAX_DECKS.linux),
      network: () => setOutput(CLI_SYNTAX_DECKS.network),
      ansible: () => setOutput(CLI_SYNTAX_DECKS.ansible),
      pythonUv: () => setOutput(CLI_SYNTAX_DECKS.pythonUv)
    },
    infrastructure: {
      name: 'Infra Refs',
      ports: () => setOutput(INFRA_SYNTAX_DECKS.ports),
      cidr: () => setOutput(INFRA_SYNTAX_DECKS.cidr),
      ssl: () => setOutput(INFRA_SYNTAX_DECKS.ssl),
      sshTunnels: () => setOutput(INFRA_SYNTAX_DECKS.sshTunnels),
      firewall: () => setOutput(INFRA_SYNTAX_DECKS.firewall),
      nginxProxy: () => setOutput(INFRA_SYNTAX_DECKS.nginxProxy)
    },
    msadmin: {
      name: 'MS Admin',
      adcommands: () => setOutput(MSADMIN_SYNTAX_DECKS.adcommands),
      graph: () => setOutput(MSADMIN_SYNTAX_DECKS.graph),
      exchange: () => setOutput(MSADMIN_SYNTAX_DECKS.exchange),
      entraIntune: () => setOutput(MSADMIN_SYNTAX_DECKS.entraIntune),
      powershell: () => setOutput(MSADMIN_SYNTAX_DECKS.powershell)
    },
    downloads: { name: 'Downloads' },
    contact: {
      name: 'Contact',
      email: resumeData.personal.email,
      phone: resumeData.personal.phone
    }
  };

  const handleAction = (action) => {
    try {
      tools[activeTab][action]();
      setPulseCount((c) => c + 1);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
  };

  const toggleCollapse = (toolKey) => {
    setCollapsedTools((prev) => ({ ...prev, [toolKey]: !prev[toolKey] }));
  };

  const renderToolContent = () => {
    if (activeTab === 'downloads') {
      return (
        <div style={styles.contactContainer}>
          <div className="motion-card" style={styles.contactCard}>
            <h3 style={styles.contactTitle}>Mustafa McLinn Resume 2025 (PDF)</h3>
            <div style={styles.contactNote}>Official formatted PDF resume for recruiters and hiring teams.</div>
            <a href="./Mustafa_McLinn_Resume_2025.pdf" download style={{ ...styles.copyButton, textDecoration: 'none', display: 'inline-block' }}>
              Download PDF
            </a>
          </div>
          <div className="motion-card" style={styles.contactCard}>
            <h3 style={styles.contactTitle}>Mustafa McLinn Resume (TXT)</h3>
            <div style={styles.contactNote}>Plain-text ATS-friendly resume format.</div>
            <a href="./resume.txt" download style={{ ...styles.copyButton, textDecoration: 'none', display: 'inline-block' }}>
              Download TXT
            </a>
          </div>
          <div className="motion-card" style={styles.contactCard}>
            <h3 style={styles.contactTitle}>DevOps Cheat Sheet</h3>
            <div style={styles.contactNote}>Quick plain-text reference with Linux, Docker, Kubernetes, and cloud commands.</div>
            <a href="./devops_cheatsheet.txt" download style={{ ...styles.copyButton, textDecoration: 'none', display: 'inline-block' }}>
              Download Cheat Sheet
            </a>
          </div>
        </div>
      );
    }

    if (activeTab === 'contact') {
      return (
        <div style={styles.contactContainer}>
          <div className="motion-card" style={styles.contactCard}>
            <h3 style={styles.contactTitle}>Email</h3>
            <div style={styles.contactValue}>{tools.contact.email}</div>
            <button type="button" onClick={() => copyText(tools.contact.email, 'contact-email')} style={styles.copyButton}>
              {copiedId === 'contact-email' ? 'Copied!' : 'Copy Email'}
            </button>
          </div>
          <div className="motion-card" style={styles.contactCard}>
            <h3 style={styles.contactTitle}>Phone</h3>
            <div style={styles.contactValue}>{tools.contact.phone}</div>
            <button type="button" onClick={() => copyText(tools.contact.phone, 'contact-phone')} style={styles.copyButton}>
              {copiedId === 'contact-phone' ? 'Copied!' : 'Copy Phone'}
            </button>
          </div>
        </div>
      );
    }

    const noInputTools = ['cli', 'infrastructure', 'msadmin', 'uuid', 'secret'];
    const needsInput = !noInputTools.includes(activeTab);
    const isCollapsed = collapsedTools[activeTab];

    return (
      <div style={styles.toolBody}>
        <div style={styles.collapseHeader}>
          <h3 style={styles.toolTitle}>{tools[activeTab].name}</h3>
          <div style={styles.headerControls}>
            {output && (
              <button
                type="button"
                onClick={() => copyText(output, 'tool-output')}
                style={styles.collapseButton}
              >
                {copiedId === 'tool-output' ? 'Copied!' : 'Copy Output'}
              </button>
            )}
            {(input || output) && (
              <button
                type="button"
                onClick={() => { setInput(''); setOutput(''); }}
                style={styles.collapseButton}
              >
                Clear
              </button>
            )}
            <button type="button" onClick={() => toggleCollapse(activeTab)} style={styles.collapseButton}>
              {isCollapsed ? '▼ Expand' : '▲ Collapse'}
            </button>
          </div>
        </div>

        {!isCollapsed && (
          <>
            {needsInput && TOOL_SAMPLES[activeTab] && (
              <div style={styles.samplesRow}>
                <span style={styles.samplesLabel}>Samples:</span>
                {TOOL_SAMPLES[activeTab].map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => {
                      setInput(sample.value);
                      setPulseCount((c) => c + 1);
                    }}
                    style={styles.samplePill}
                  >
                    + {sample.label}
                  </button>
                ))}
              </div>
            )}

            {needsInput && (
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={TOOL_PLACEHOLDERS[activeTab] || 'Enter input…'}
                style={styles.textarea}
                aria-label="Tool input"
                spellCheck={false}
              />
            )}

            <div style={styles.actions}>
              {Object.entries(tools[activeTab])
                .filter(([key]) => key !== 'name')
                .map(([action]) => (
                  <button
                    key={action}
                    type="button"
                    onClick={() => handleAction(action)}
                    style={styles.actionButton}
                  >
                    {action.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
                  </button>
                ))}
            </div>

            <textarea
              value={output}
              readOnly
              placeholder="Output will appear here…"
              style={styles.textarea}
              aria-label="Tool output"
              spellCheck={false}
            />
          </>
        )}
      </div>
    );
  };

  return (
    <div style={styles.container}>
      <KineticText text="DevOps Tools & Quick Links" as="h2" mode="decode" style={styles.sectionTitle} />

      <DevToolsMotionGraphic
        activeToolName={tools[activeTab]?.name || activeTab}
        activeKey={activeTab}
        pulseCount={pulseCount}
        inputBytes={input.length}
        outputBytes={output.length}
      />

      <div style={styles.tabs}>
        {Object.entries(tools).map(([key, tool]) => (
          <motion.button
            key={key}
            type="button"
            onClick={() => {
              setActiveTab(key);
              setPulseCount((c) => c + 1);
            }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            style={{
              ...styles.tab,
              ...(activeTab === key ? styles.activeTab : {})
            }}
          >
            {tool.name}
          </motion.button>
        ))}
      </div>

      <div className="spin-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="spin-panel"
            initial={{ opacity: 0, rotateX: -24, y: 10 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: 16, y: -8 }}
            transition={SPRING_SPIN}
          >
            {renderToolContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      {QUICK_LINK_GROUPS.map((group) => (
        <div key={group.key} style={styles.linksSection}>
          <div style={styles.linksSectionHeader}>
            <h3 style={styles.linksTitle}>{group.title} ({group.links.length})</h3>
            <button
              type="button"
              onClick={() => setCollapsedLinks((prev) => ({ ...prev, [group.key]: !prev[group.key] }))}
              style={styles.collapseButton}
            >
              {collapsedLinks[group.key] ? '▼ Expand' : '▲ Collapse'}
            </button>
          </div>
          {!collapsedLinks[group.key] && (
            <div style={styles.linksGrid}>
              {group.links.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-card"
                  style={styles.linkCard}
                >
                  <div style={styles.linkIcon} aria-hidden="true">{item.icon}</div>
                  <div style={styles.linkContent}>
                    <div style={styles.linkName}>{item.name}</div>
                    <div style={styles.linkDesc}>{item.desc}</div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      ))}

      <div style={styles.linksSection}>
        <div style={styles.linksSectionHeader}>
          <h3 style={styles.linksTitle}>CLI Installation Commands ({CLI_INSTALL_COMMANDS.length})</h3>
          <button
            type="button"
            onClick={() => setCollapsedLinks((prev) => ({ ...prev, cliCurls: !prev.cliCurls }))}
            style={styles.collapseButton}
          >
            {collapsedLinks.cliCurls ? '▼ Expand' : '▲ Collapse'}
          </button>
        </div>
        {!collapsedLinks.cliCurls && (
          <div style={styles.linksGrid}>
            {CLI_INSTALL_COMMANDS.map((cli) => {
              const cid = `cli-${cli.name}`;
              return (
                <div key={cli.name} className="cli-card" style={styles.cliCard}>
                  <div style={styles.cliHeader}>
                    <div style={styles.cliIcon} aria-hidden="true">{cli.icon}</div>
                    <div style={styles.cliName}>{cli.name}</div>
                  </div>
                  <code style={styles.curlCode}>{cli.cmd}</code>
                  <button type="button" onClick={() => copyText(cli.cmd, cid)} style={styles.copyBtn}>
                    {copiedId === cid ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: 'linear-gradient(155deg, rgba(6, 20, 13, 0.72) 0%, rgba(4, 12, 8, 0.85) 100%)',
    border: '1px solid rgba(74, 222, 128, 0.22)',
    borderRadius: '12px',
    padding: '18px',
    marginTop: '6px',
    backdropFilter: 'blur(10px)'
  },
  sectionTitle: {
    margin: '0 0 12px 0',
    color: '#86efac',
    fontSize: '20px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    borderBottom: '1px solid rgba(239, 68, 68, 0.35)',
    paddingBottom: '8px'
  },
  tabs: {
    display: 'flex',
    gap: '6px',
    marginBottom: '12px',
    flexWrap: 'wrap',
    borderBottom: '1px solid rgba(74, 222, 128, 0.18)',
    paddingBottom: '10px'
  },
  tab: {
    padding: '6px 11px',
    background: 'rgba(8, 25, 17, 0.82)',
    border: '1px solid rgba(74, 222, 128, 0.24)',
    borderRadius: '6px',
    color: '#bbf7d0',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 600,
    transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease'
  },
  activeTab: {
    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.38) 0%, rgba(220, 38, 38, 0.22) 100%)',
    borderColor: '#ef4444',
    color: '#ffffff',
    boxShadow: '0 0 14px rgba(74, 222, 128, 0.24)'
  },
  toolBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  collapseHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '4px',
    paddingBottom: '6px',
    borderBottom: '1px solid rgba(74, 222, 128, 0.16)'
  },
  headerControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  samplesRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px'
  },
  samplesLabel: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: '#86a896',
    textTransform: 'uppercase',
    letterSpacing: '0.06em'
  },
  samplePill: {
    padding: '3px 9px',
    borderRadius: '999px',
    background: 'rgba(11, 36, 23, 0.85)',
    border: '1px solid rgba(74, 222, 128, 0.34)',
    color: '#bbf7d0',
    fontSize: '11.5px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease'
  },
  toolTitle: {
    margin: 0,
    color: '#4ade80',
    fontSize: '16px',
    fontWeight: 700
  },
  collapseButton: {
    padding: '5px 10px',
    background: 'rgba(10, 30, 20, 0.88)',
    border: '1px solid rgba(239, 68, 68, 0.48)',
    borderRadius: '6px',
    color: '#bbf7d0',
    cursor: 'pointer',
    fontSize: '11.5px',
    fontWeight: 600,
    transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease'
  },
  textarea: {
    width: '100%',
    minHeight: '96px',
    padding: '10px 12px',
    background: 'rgba(4, 13, 9, 0.9)',
    border: '1px solid rgba(74, 222, 128, 0.24)',
    borderRadius: '8px',
    color: '#ecfdf5',
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    resize: 'vertical',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
  },
  actions: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  actionButton: {
    padding: '7px 14px',
    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.34), rgba(10, 34, 22, 0.92))',
    border: '1px solid rgba(74, 222, 128, 0.42)',
    borderRadius: '6px',
    color: '#ecfdf5',
    cursor: 'pointer',
    fontSize: '12.5px',
    fontWeight: 600,
    transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease'
  },
  contactContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  contactCard: {
    padding: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  contactTitle: {
    margin: 0,
    color: '#4ade80',
    fontSize: '15.5px',
    fontWeight: 700
  },
  contactValue: {
    color: '#ecfdf5',
    fontSize: '14px',
    fontFamily: 'var(--font-mono)',
    padding: '8px 10px',
    background: 'rgba(4, 13, 9, 0.85)',
    borderRadius: '6px',
    border: '1px solid rgba(74, 222, 128, 0.2)',
    fontWeight: 500
  },
  copyButton: {
    padding: '7px 14px',
    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.34), rgba(10, 34, 22, 0.92))',
    border: '1px solid rgba(239, 68, 68, 0.55)',
    borderRadius: '6px',
    color: '#ecfdf5',
    cursor: 'pointer',
    fontSize: '12.5px',
    fontWeight: 600,
    alignSelf: 'flex-start',
    transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease'
  },
  contactNote: {
    color: '#86a896',
    fontSize: '13px',
    lineHeight: 1.45
  },
  linksSection: {
    marginTop: '16px',
    paddingTop: '12px',
    borderTop: '1px solid rgba(239, 68, 68, 0.3)'
  },
  linksSectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
    gap: '8px'
  },
  linksTitle: {
    margin: 0,
    color: '#86efac',
    fontSize: '15.5px',
    fontWeight: 700
  },
  linksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '10px'
  },
  linkCard: {
    display: 'flex',
    gap: '10px',
    padding: '12px 14px',
    background: 'linear-gradient(155deg, rgba(8, 25, 17, 0.86), rgba(4, 13, 9, 0.92))',
    border: '1px solid rgba(74, 222, 128, 0.22)',
    borderLeft: '2px solid rgba(239, 68, 68, 0.5)',
    borderRadius: '8px',
    textDecoration: 'none',
    color: 'inherit',
    cursor: 'pointer',
    transition: 'border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease'
  },
  linkIcon: {
    fontSize: '18px',
    minWidth: '24px',
    textAlign: 'center'
  },
  linkContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    minWidth: 0
  },
  linkName: {
    color: '#4ade80',
    fontSize: '14px',
    fontWeight: 700
  },
  linkDesc: {
    color: '#86a896',
    fontSize: '12px',
    lineHeight: 1.35
  },
  cliCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '12px 14px',
    background: 'linear-gradient(155deg, rgba(8, 25, 17, 0.86), rgba(4, 13, 9, 0.92))',
    border: '1px solid rgba(74, 222, 128, 0.22)',
    borderLeft: '2px solid rgba(239, 68, 68, 0.5)',
    borderRadius: '8px',
    transition: 'border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease'
  },
  cliHeader: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  },
  cliIcon: {
    fontSize: '18px',
    minWidth: '24px'
  },
  cliName: {
    color: '#4ade80',
    fontSize: '14px',
    fontWeight: 700
  },
  curlCode: {
    background: 'rgba(3, 10, 7, 0.9)',
    border: '1px solid rgba(74, 222, 128, 0.18)',
    borderRadius: '6px',
    padding: '8px 10px',
    color: '#dcfce7',
    fontSize: '11.5px',
    fontFamily: 'var(--font-mono)',
    overflow: 'auto',
    wordBreak: 'break-all',
    lineHeight: 1.4
  },
  copyBtn: {
    padding: '5px 12px',
    background: 'rgba(10, 30, 20, 0.88)',
    border: '1px solid rgba(239, 68, 68, 0.5)',
    borderRadius: '6px',
    color: '#bbf7d0',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 600,
    alignSelf: 'flex-start',
    transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease'
  }
};
