import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import { renderWithI18n } from '../test/render';
import HomePage from './HomePage';

const ContextProvider = () => (
  <Outlet context={{ openContacts: () => {} } as never} />
);

describe('HomePage', () => {
  it('renders hero name, role, location and primary CTAs', () => {
    renderWithI18n(
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ContextProvider />}>
            <Route index element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByRole('heading', { name: /software engineer/i })).toBeInTheDocument();
    expect(screen.getByText(/serhii rudenko/i)).toBeInTheDocument();
    expect(screen.getByText(/ukraine · remote/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /contact me/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /view projects/i })).not.toBeInTheDocument();
  });

  it('renders the hero portrait with an alt text', () => {
    renderWithI18n(
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ContextProvider />}>
            <Route index element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByAltText(/portrait of serhii/i)).toBeInTheDocument();
  });
});
