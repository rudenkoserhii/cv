import { describe, expect, it } from 'vitest';
import { normalizeLanguage } from './i18n';

describe('normalizeLanguage', () => {
  it('maps undefined/null to en', () => {
    expect(normalizeLanguage(undefined)).toBe('en');
    expect(normalizeLanguage(null)).toBe('en');
    expect(normalizeLanguage('')).toBe('en');
  });

  it('maps ukrainian variants to uk', () => {
    expect(normalizeLanguage('uk')).toBe('uk');
    expect(normalizeLanguage('UA')).toBe('uk');
    expect(normalizeLanguage('uk-UA')).toBe('uk');
    expect(normalizeLanguage('ukrainian')).toBe('uk');
  });

  it('maps everything else to en', () => {
    expect(normalizeLanguage('en')).toBe('en');
    expect(normalizeLanguage('en-US')).toBe('en');
    expect(normalizeLanguage('de')).toBe('en');
    expect(normalizeLanguage('xx')).toBe('en');
  });
});
