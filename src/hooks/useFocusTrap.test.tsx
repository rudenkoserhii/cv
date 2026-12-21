import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import React from 'react';
import { useFocusTrap } from './useFocusTrap';

function Trap({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = React.useRef<HTMLDivElement>(null);
  useFocusTrap(ref, onClose);
  if (!open) return null;
  return (
    <div ref={ref}>
      <button type="button" data-testid="first">
        First
      </button>
      <button type="button" data-testid="last">
        Last
      </button>
    </div>
  );
}

describe('useFocusTrap', () => {
  it('focuses the first focusable element when opened', () => {
    const { rerender } = render(<Trap open={false} onClose={() => {}} />);
    rerender(<Trap open onClose={() => {}} />);

    expect(screen.getByTestId('first')).toHaveFocus();
  });

  it('cycles focus from last back to first on Tab', () => {
    render(<Trap open onClose={() => {}} />);
    const first = screen.getByTestId('first');
    const last = screen.getByTestId('last');
    last.focus();
    expect(document.activeElement).toBe(last);

    fireEvent.keyDown(last, { key: 'Tab' });
    expect(document.activeElement).toBe(first);
  });

  it('cycles focus from first to last on Shift+Tab', () => {
    render(<Trap open onClose={() => {}} />);
    const first = screen.getByTestId('first');
    const last = screen.getByTestId('last');
    first.focus();

    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);
  });

  it('closes on Escape', () => {
    const onClose = vi.fn();
    render(<Trap open onClose={onClose} />);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('restores focus to the previously focused element on unmount', () => {
    const host = document.createElement('button');
    host.type = 'button';
    document.body.appendChild(host);
    const { rerender } = render(<Trap open onClose={() => {}} />);

    act(() => host.focus());
    rerender(<Trap open={false} onClose={() => {}} />);

    expect(document.activeElement).toBe(host);
    document.body.removeChild(host);
  });
});
