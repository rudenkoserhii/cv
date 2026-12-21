import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../../test/render';
import { Socials } from './Socials';

describe('Socials', () => {
  it('renders one link per social platform with accessible labels', () => {
    renderWithI18n(<Socials />);

    const links = screen.getAllByRole('link');
    expect(links.length).toBe(5);

    for (const name of ['Instagram', 'Facebook', 'LinkedIn', 'X (Twitter)', 'GitHub']) {
      const link = screen.getByRole('link', { name: `Visit Serhii on ${name}` });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link.querySelector('img')).toBeInTheDocument();
    }
  });
});
