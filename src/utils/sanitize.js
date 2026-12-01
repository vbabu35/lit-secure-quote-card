/**
 * Strict input validation and sanitization helpers (OWASP front-end hygiene).
 */

const ALLOWED_CURRENCIES = new Set(['EUR', 'USD', 'GBP']);
const SAFE_TEXT_PATTERN = /^[a-zA-Z0-9\s.,&()-]{1,80}$/;

/**
 * Validates and sanitizes plain-text labels to prevent injection or malformed state.
 * @param {unknown} value
 * @param {string} fallback
 * @returns {string}
 */
export function sanitizeLabel(value, fallback = '') {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return SAFE_TEXT_PATTERN.test(trimmed) ? trimmed : fallback;
}

/**
 * Validates positive monetary amounts within reasonable bounds.
 * @param {unknown} amount
 * @returns {number}
 */
export function sanitizeAmount(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num < 0 || num > 1_000_000) {
    return 0;
  }
  return Math.round(num * 100) / 100;
}

/**
 * Validates ISO currency code against an explicit allowlist.
 * @param {unknown} currency
 * @returns {string}
 */
export function sanitizeCurrency(currency) {
  if (typeof currency === 'string' && ALLOWED_CURRENCIES.has(currency.toUpperCase())) {
    return currency.toUpperCase();
  }
  return 'EUR';
}
