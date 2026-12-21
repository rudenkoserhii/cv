import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router';
import { renderWithI18n } from '../test/render';
import ExperiencePage from './ExperiencePage';

describe('ExperiencePage', () => {
  it('renders a list of jobs with links to detail pages', () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/experience']}>
        <Routes>
          <Route path="experience" element={<ExperiencePage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /work experience/i })).toBeInTheDocument();
    expect(screen.getByText('Spendbase')).toBeInTheDocument();
    expect(screen.getByText('RIA.com')).toBeInTheDocument();
    expect(screen.getByText(/betrbeta/i)).toBeInTheDocument();
    expect(screen.getByText(/zenbit tech/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /spendbase/i })).toHaveAttribute(
      'href',
      '/experience/spendbase'
    );
  });
});
