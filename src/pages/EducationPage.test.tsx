import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../test/render';
import EducationPage from './EducationPage';

describe('EducationPage', () => {
  it('renders education entries and certificates', () => {
    renderWithI18n(<EducationPage />);

    expect(screen.getByRole('heading', { name: /education/i })).toBeInTheDocument();
    expect(screen.getByText(/ukrainian state university/i)).toBeInTheDocument();
    expect(screen.getByText(/goit/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /licenses & certificates/i })).toBeInTheDocument();
  });

  it('cycles certificates with prev/next and indicators', async () => {
    renderWithI18n(<EducationPage />);

    const next = screen.getByRole('button', { name: /next certificate/i });
    const prev = screen.getByRole('button', { name: /previous certificate/i });

    fireEvent.click(next);
    await waitFor(() => {
      const pressed = document.querySelectorAll<HTMLElement>('[aria-pressed="true"]');
      const indicator = Array.from(pressed).find((el) =>
        el.getAttribute('aria-label')?.match(/show certificate/i)
      );
      expect(indicator).not.toBeNull();
      expect((indicator?.getAttribute('aria-label') ?? '').match(/\b2\b/)).not.toBeNull();
    });

    fireEvent.click(prev);
    const pressed0 = document.querySelectorAll<HTMLElement>('[aria-pressed="true"]');
    const indicator0 = Array.from(pressed0).find((el) =>
      el.getAttribute('aria-label')?.match(/show certificate/i)
    );
    expect((indicator0?.getAttribute('aria-label') ?? '').match(/\b1\b/)).not.toBeNull();
  });
});
