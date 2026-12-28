import { describe, expect, it } from 'vitest';
import { JOTFORM_UPDATES_URL } from '../../constants';
import { isSafeHttpsUrl, isValidSectionId, resolveSafeJotformUrl } from '../../utils/security';

describe('security utilities', () => {
  describe('isSafeHttpsUrl', () => {
    it('accepts valid HTTPS URLs', () => {
      expect(isSafeHttpsUrl('https://kazira.io')).toBe(true);
      expect(isSafeHttpsUrl('https://form.jotform.com/260052273727050')).toBe(true);
      expect(isSafeHttpsUrl('  https://example.com/path?a=1  ')).toBe(true);
    });

    it('rejects non-HTTPS, credentialed, and malformed URLs', () => {
      expect(isSafeHttpsUrl('http://example.com')).toBe(false);
      expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
      expect(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
      expect(isSafeHttpsUrl('https://user:pass@example.com')).toBe(false);
      expect(isSafeHttpsUrl('')).toBe(false);
      expect(isSafeHttpsUrl('not-a-url')).toBe(false);
    });
  });

  describe('resolveSafeJotformUrl', () => {
    it('preserves trusted HTTPS Jotform URLs', () => {
      const custom = 'https://form.jotform.com/123456789012345';
      expect(resolveSafeJotformUrl(custom)).toBe(custom);
      expect(resolveSafeJotformUrl('https://jotform.com/12345')).toBe('https://jotform.com/12345');
    });

    it('falls back to the default URL for untrusted or unsafe targets', () => {
      expect(resolveSafeJotformUrl(undefined)).toBe(JOTFORM_UPDATES_URL);
      expect(resolveSafeJotformUrl('https://evil.example/form')).toBe(JOTFORM_UPDATES_URL);
      expect(resolveSafeJotformUrl('https://form.jotform.com.evil.example/x')).toBe(JOTFORM_UPDATES_URL);
      expect(resolveSafeJotformUrl('http://form.jotform.com/12345')).toBe(JOTFORM_UPDATES_URL);
      expect(resolveSafeJotformUrl('javascript:alert(1)')).toBe(JOTFORM_UPDATES_URL);
    });
  });

  describe('isValidSectionId', () => {
    it('accepts safe DOM section identifiers only', () => {
      expect(isValidSectionId('systems-intelligence')).toBe(true);
      expect(isValidSectionId('advisory_2')).toBe(true);
      expect(isValidSectionId('#systems-intelligence')).toBe(false);
      expect(isValidSectionId('foo" onmouseover="alert(1)')).toBe(false);
      expect(isValidSectionId('')).toBe(false);
      expect(isValidSectionId(null)).toBe(false);
    });
  });
});
