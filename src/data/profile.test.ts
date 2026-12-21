import { describe, expect, it } from 'vitest';
import en from '../translate/en.json';
import { profile } from '../data/profile';

type Translation = typeof en;

function getTranslation(key: string): string {
  const parts = key.split('.') as Array<keyof Translation & string>;
  let value: unknown = en;
  for (const part of parts) {
    value = (value as Record<string, unknown>)?.[part];
  }
  return typeof value === 'string' ? value : key;
}

describe('profile data', () => {
  it('has unique ids across jobs, education, certificates, portfolios', () => {
    const uniq = (items: readonly { id: string }[]) =>
      new Set(items.map(item => item.id)).size === items.length;

    expect(uniq(profile.jobs)).toBe(true);
    expect(uniq(profile.education)).toBe(true);
    expect(uniq(profile.certificates)).toBe(true);
    expect(uniq(profile.portfolios)).toBe(true);
    expect(uniq(profile.socials)).toBe(true);
  });

  it('has non-empty translation keys for all localizable entries', () => {
    for (const job of profile.jobs) {
      expect(getTranslation(job.companyKey)).not.toBe(job.companyKey);
      expect(getTranslation(job.positionKey)).not.toBe(job.positionKey);
      expect(getTranslation(job.dateStartKey)).not.toBe(job.dateStartKey);
      expect(getTranslation(job.dateEndKey)).not.toBe(job.dateEndKey);
      expect(getTranslation(job.cityKey)).not.toBe(job.cityKey);
      expect(getTranslation(job.countryKey)).not.toBe(job.countryKey);
      for (const key of job.responsibilitiesKeys) {
        expect(getTranslation(key)).not.toBe(key);
      }
      if (job.employmentTypeKey) {
        expect(getTranslation(job.employmentTypeKey)).not.toBe(
          job.employmentTypeKey
        );
      }
    }

    for (const edu of profile.education) {
      expect(getTranslation(edu.nameKey)).not.toBe(edu.nameKey);
      expect(getTranslation(edu.specialityKey)).not.toBe(edu.specialityKey);
      expect(getTranslation(edu.countryKey)).not.toBe(edu.countryKey);
      expect(getTranslation(edu.cityKey)).not.toBe(edu.cityKey);
      expect(getTranslation(edu.dateStartKey)).not.toBe(edu.dateStartKey);
      expect(getTranslation(edu.dateEndKey)).not.toBe(edu.dateEndKey);
    }

    for (const cert of profile.certificates) {
      expect(getTranslation(cert.nameKey)).not.toBe(cert.nameKey);
    }

    for (const rec of profile.recommendations) {
      expect(getTranslation(rec.roleKey)).not.toBe(rec.roleKey);
      expect(getTranslation(rec.dateKey)).not.toBe(rec.dateKey);
      expect(getTranslation(rec.quoteKey)).not.toBe(rec.quoteKey);
    }

    for (const skill of profile.skills.soft) {
      if (skill.nameKey) expect(getTranslation(skill.nameKey)).not.toBe(skill.nameKey);
    }
  });

  it('every portfolio has a url, preview, tech stack and production type', () => {
    for (const project of profile.portfolios) {
      expect(project.url).toMatch(/^https?:\/\//);
      expect(project.preview).toBeTruthy();
      expect(project.tech.length).toBeGreaterThan(0);
      expect(project.production).toBeOneOf(['team', 'individual']);
    }
  });

  it('every social link has a label and a url', () => {
    for (const social of profile.socials) {
      expect(social.url).toMatch(/^https?:\/\//);
      expect(social.name).toBeTruthy();
    }
  });

  it('exposes both hero portraits and a print photo', () => {
    expect(profile.heroPortraits.length).toBeGreaterThan(0);
    expect(profile.printPhoto).toBeTruthy();
  });
});
