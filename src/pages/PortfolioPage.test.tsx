import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../test/render';
import PortfolioPage from './PortfolioPage';

describe('PortfolioPage', () => {
  it('renders all portfolio cards with external links', () => {
    renderWithI18n(<PortfolioPage />);

    expect(screen.getByRole('heading', { name: /portfolio/i })).toBeInTheDocument();
    expect(screen.getByText('CalenDate')).toBeInTheDocument();
    expect(screen.getByText('Value Swap')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /calendate \(opens in a new tab\)/i })).toHaveAttribute(
      'target',
      '_blank'
    );
  });

  it('toggles the tech stack panel for a project', () => {
    renderWithI18n(<PortfolioPage />);

    const buttons = screen.getAllByRole('button', { name: /tech stack/i });
    const button = buttons[0];
    expect(button).toBeDefined();
    expect(screen.queryByText('TypeScript')).not.toBeInTheDocument();

    fireEvent.click(button!);
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});
