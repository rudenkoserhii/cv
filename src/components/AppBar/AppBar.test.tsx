import { render, screen } from '@testing-library/react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AppBar } from './AppBar';

describe('AppBar', () => {
  it('renders navigation with visible text labels for every item', () => {
    render(
      <BrowserRouter>
        <AppBar />
      </BrowserRouter>
    );

    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(nav).toBeInTheDocument();

    for (const label of ['Home', 'About', 'Education', 'Experience', 'Skills']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    }
  });

  it('highlights the active navigation item', () => {
    render(
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppBar />} />
        </Routes>
      </BrowserRouter>
    );

    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(/bg-accent/);
  });

  it('renders a language switcher with EN and UA', () => {
    render(
      <BrowserRouter>
        <AppBar />
      </BrowserRouter>
    );

    expect(screen.getByRole('button', { name: 'EN' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'UA' })).toBeInTheDocument();
  });
});
