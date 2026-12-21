import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import i18n from '../../i18n';
import { renderWithI18n } from '../../test/render';
import { LanguageSwitcher } from './LanguageSwitcher';

afterEach(() => {
  void i18n.changeLanguage('en');
});

describe('LanguageSwitcher', () => {
  it('renders EN/UA buttons with EN active by default', () => {
    renderWithI18n(<LanguageSwitcher />);

    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'UA' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('switches language on click and updates aria-pressed', async () => {
    renderWithI18n(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole('button', { name: 'UA' }));
    await waitFor(() => expect(i18n.resolvedLanguage).toBe('uk'));
    expect(screen.getByRole('button', { name: 'UA' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('persists the chosen language to localStorage', () => {
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    renderWithI18n(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole('button', { name: 'UA' }));
    expect(setItemSpy).toHaveBeenCalledWith('chosenLanguage', 'uk');
    setItemSpy.mockRestore();
  });
});
