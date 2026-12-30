// Safe HTML escaping utility for template string rendering.

const ESC_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const BASE_URL = import.meta.env.BASE_URL;

export function esc(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
}

export function assetUrl(path) {
  return `${BASE_URL}${String(path).replace(/^\/+/, '')}`;
}

export function safeHref(url) {
  if (!url) return '#';
  const trimmed = String(url).trim();
  if (trimmed.startsWith('/')) {
    return esc(assetUrl(trimmed));
  }
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return esc(trimmed);
  }
  return '#';
}
