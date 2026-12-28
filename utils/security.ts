import { JOTFORM_UPDATES_URL } from '../constants';

const SAFE_SECTION_ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const TRUSTED_JOTFORM_HOST_PATTERN = /^(?:[a-z0-9-]+\.)?jotform\.com$/i;

/**
 * Validates that a URL uses HTTPS, carries no embedded credentials,
 * and parses cleanly as an absolute URL.
 */
export const isSafeHttpsUrl = (value: string): boolean => {
  if (!value || typeof value !== 'string') {
    return false;
  }

  try {
    const parsed = new URL(value.trim());
    return (
      parsed.protocol === 'https:' &&
      parsed.username === '' &&
      parsed.password === '' &&
      parsed.hostname.length > 0
    );
  } catch {
    return false;
  }
};

/**
 * Restricts embedded and linked enquiry form URLs to HTTPS Jotform hosts.
 * Falls back to the canonical configured Jotform endpoint if validation fails.
 */
export const resolveSafeJotformUrl = (value?: string): string => {
  if (!value || !isSafeHttpsUrl(value)) {
    return JOTFORM_UPDATES_URL;
  }

  try {
    const parsed = new URL(value.trim());
    if (!TRUSTED_JOTFORM_HOST_PATTERN.test(parsed.hostname)) {
      return JOTFORM_UPDATES_URL;
    }
    return parsed.toString();
  } catch {
    return JOTFORM_UPDATES_URL;
  }
};

/**
 * Ensures in-page scroll target IDs from navigation state contain only
 * safe identifier characters before querying the DOM.
 */
export const isValidSectionId = (value: unknown): value is string =>
  typeof value === 'string' && SAFE_SECTION_ID_PATTERN.test(value);
