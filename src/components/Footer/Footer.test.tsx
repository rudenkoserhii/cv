import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../../test/render';
import { Footer } from './Footer';

describe('Footer', () => {
  it('renders contacts, print and socials', () => {
    renderWithI18n(<Footer onOpenContacts={() => {}} onOpenPrint={() => {}} />);

    expect(screen.getByRole('button', { name: /contacts/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /print/i })).toBeInTheDocument();
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders social links with aria-labels', () => {
    renderWithI18n(<Footer onOpenContacts={() => {}} onOpenPrint={() => {}} />);

    for (const name of ['Instagram', 'Facebook', 'LinkedIn', 'X (Twitter)', 'GitHub']) {
      expect(screen.getByRole('link', { name: `Visit Serhii on ${name}` })).toHaveAttribute(
        'target',
        '_blank'
      );
      expect(screen.getByRole('link', { name: `Visit Serhii on ${name}` })).toHaveAttribute(
        'rel',
        'noopener noreferrer'
      );
    }
  });
});
