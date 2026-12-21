import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router';
import { renderWithI18n } from '../../test/render';
import { Layout } from './Layout';

describe('Layout', () => {
  it('renders skip-to-content link, header, main outlet and footer', () => {
    const { container } = renderWithI18n(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<p data-testid="outlet-child">Outlet child</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(container.querySelector('a[href="#main-content"]')).toHaveAttribute(
      'href',
      '#main-content'
    );
    expect(container.querySelector('header')).toBeInTheDocument();
    expect(screen.getByTestId('outlet-child')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
