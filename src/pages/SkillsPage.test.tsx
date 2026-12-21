import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router';
import { renderWithI18n } from '../test/render';
import SkillsPage from './SkillsPage';
import SkillListPage from './SkillListPage';

describe('SkillsPage', () => {
  it('renders tech and soft category links', () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/skills']}>
        <Routes>
          <Route path="skills" element={<SkillsPage />}>
            <Route index element={<div data-testid="outlet">outlet</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /skills/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /tech skills/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /soft skills/i })).toBeInTheDocument();
    expect(screen.getByTestId('outlet')).toBeInTheDocument();
  });
});

describe('SkillListPage', () => {
  it('renders tech skill cards with icons and labels', () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/skills/tech']}>
        <Routes>
          <Route path="skills/:skill" element={<SkillListPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Go')).toBeInTheDocument();
    expect(screen.getAllByAltText('').length).toBeGreaterThan(0);
  });

  it('renders soft skills translated by nameKey', () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/skills/soft']}>
        <Routes>
          <Route path="skills/:skill" element={<SkillListPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Communication')).toBeInTheDocument();
    expect(screen.getByText('Teamwork')).toBeInTheDocument();
  });

  it('shows a not-found state for an invalid category', () => {
    renderWithI18n(
      <MemoryRouter initialEntries={['/skills/unknown']}>
        <Routes>
          <Route path="skills/:skill" element={<SkillListPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/skill category was not found/i)).toBeInTheDocument();
  });
});
