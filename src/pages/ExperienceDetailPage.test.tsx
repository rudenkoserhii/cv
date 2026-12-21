import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router';
import { renderWithI18n } from '../test/render';
import ExperienceDetailPage from './ExperienceDetailPage';

describe('ExperienceDetailPage', () => {
  it('renders job details for a valid company id', () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/experience/spendbase']}>
        <Routes>
          <Route path="experience/:company" element={<ExperienceDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Spendbase')).toBeInTheDocument();
    expect(screen.getByText(/software engineer/i)).toBeInTheDocument();
    expect(screen.getByText(/full-time/i)).toBeInTheDocument();
    expect(screen.getByText(/design, develop, and maintain the backend architecture/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back/i })).toHaveAttribute('href', '/experience');
  });

  it('shows a not-found fallback for an unknown company', () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/experience/nope']}>
        <Routes>
          <Route path="experience/:company" element={<ExperienceDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/role details were not found/i)).toBeInTheDocument();
  });
});
