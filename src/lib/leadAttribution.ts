// Stored with quote requests only. Never send this record or customer details to GA4.
// Add a form only after its internal AdAttribution field has been created and verified.
export const ATTRIBUTION_READY_FORM_IDS: readonly string[] = ['1', '8', '9', '10', '12'];
const STORAGE_KEY = 'vml_quote_attribution_v1';
const MAX_AGE = 90 * 24 * 60 * 60 * 1000;
const PARAMETERS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'campaign_id', 'adgroup_id', 'ad_id', 'matchtype', 'network', 'device',
  'gclid', 'gbraid', 'wbraid', 'fbclid'] as const;
type Touch = { at: number; landing_path: string; referrer_host: string; parameters: Record<string, string> };
type Attribution = { version: 1; first: Touch; latest: Touch };
let memory: Attribution | undefined;
let lastLocation = '';

export function captureLeadAttribution(): Attribution | undefined {
  if (typeof window === 'undefined') return;
  const now = Date.now();
  if (!memory) {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved?.version === 1 && saved.first?.at > now - MAX_AGE && saved.latest?.parameters) memory = saved;
    } catch { /* Storage is optional; the quote form must still work. */ }
  }
  if (memory && memory.first.at <= now - MAX_AGE) memory = undefined;
  if (memory && lastLocation === window.location.href) return memory;
  lastLocation = window.location.href;
  const params = new URLSearchParams(window.location.search);
  const parameters: Record<string, string> = {};
  for (const name of PARAMETERS) {
    const value = params.get(name)?.trim();
    if (value && value.length <= 500 && !/[<>\r\n@]/.test(value)) parameters[name] = value;
  }
  let referrer_host = '';
  try {
    const referrer = new URL(document.referrer);
    if (referrer.hostname !== window.location.hostname) referrer_host = referrer.hostname;
  } catch { /* Direct visit. */ }
  const touch: Touch = { at: now, landing_path: window.location.pathname, referrer_host, parameters };
  // Internal navigation and direct returns must not erase the last tagged acquisition.
  if (!memory) memory = { version: 1, first: touch, latest: touch };
  else if (Object.keys(parameters).length) memory = { ...memory, latest: touch };
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memory)); } catch { /* Use memory. */ }
  return memory;
}

// Form 1 uses one category for two intents; never infer intent from acquisition tags.
export function getRentalLeadIntent(path: string): string {
  if (path === '/download/rental-guide') return 'guide-download';
  if (path === '/quote/rental-inventory') return 'package-pricing-request';
  return 'Unknown';
}

function rentalTouch(touch: Touch): Touch {
  const parameters: Record<string, string> = {};
  for (const name of PARAMETERS) {
    const value = touch.parameters?.[name];
    if (typeof value !== 'string') continue;
    // Recheck persisted values, including encoded personal info and embedded queries.
    let decoded = value;
    try { decoded = decodeURIComponent(decodeURIComponent(value)); } catch { /* Check raw value. */ }
    if (value.length <= 500 && !/[<>\r\n@?&=]/.test(decoded) &&
        !(name.startsWith('utm_') && /\b(?:\+?\d[\s().-]*){7,}\b/.test(decoded))) parameters[name] = value;
  }
  return { at: touch.at, landing_path: touch.landing_path.split(/[?#]/)[0],
    referrer_host: /^[a-z0-9.-]*$/i.test(touch.referrer_host) ? touch.referrer_host : '', parameters };
}

export function getQuoteAttribution(formId?: string): string {
  if (formId === '1') {
    const path = typeof window === 'undefined' ? '' : window.location.pathname;
    const intent = getRentalLeadIntent(path);
    try {
      const record = captureLeadAttribution();
      if (record) {
        const first = rentalTouch(record.first);
        const latest = rentalTouch(record.latest);
        const p = latest.parameters;
        const acquisition_source = p.utm_source ||
          (p.gclid || p.gbraid || p.wbraid ? 'Google Ads' : p.fbclid ? 'Facebook' : 'Unknown');
        return JSON.stringify({ version: 1, first, latest, quote_path: path, intent, acquisition_source });
      }
    } catch { /* Attribution failures must never prevent the existing form from mounting. */ }
    return JSON.stringify({ quote_path: path, intent, acquisition_source: 'Unknown' });
  }
  const record = captureLeadAttribution();
  return record ? JSON.stringify({ ...record, quote_path: window.location.pathname }) : '';
}
