import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../../test/render';
import { AmbientStars } from './AmbientStars';

describe('AmbientStars', () => {
  it('renders the default star count, hidden from assistive tech', () => {
    renderWithI18n(<AmbientStars />);

    const spans = document.querySelectorAll('.ambient-star');
    expect(spans.length).toBe(7);
    expect(document.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it('respects the count prop', () => {
    const { container } = renderWithI18n(<AmbientStars count={3} />);
    expect(container.querySelectorAll('.ambient-star')).toHaveLength(3);

    const { container: empty } = renderWithI18n(<AmbientStars count={0} />);
    expect(empty.querySelectorAll('.ambient-star')).toHaveLength(0);
  });
});
