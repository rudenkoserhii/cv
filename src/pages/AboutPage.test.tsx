import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../test/render';
import AboutPage from './AboutPage';

describe('AboutPage', () => {
  it('renders about paragraphs and recommendations', () => {
    renderWithI18n(<AboutPage />);

    expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByText(/i'm a software engineer/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /recommendations/i })).toBeInTheDocument();
    expect(screen.getByText('Volodymyr Chudack')).toBeInTheDocument();
    expect(screen.getByText('Kateryna Liubinchak')).toBeInTheDocument();
    expect(screen.getByText('Nadiia Yarema')).toBeInTheDocument();
  });
});
