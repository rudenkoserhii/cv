import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../../test/render';
import { Modal } from './Modal';

describe('Modal', () => {
  it('renders title, content and close button inside a dialog', () => {
    const onClose = vi.fn();
    renderWithI18n(
      <Modal title="Test modal" onClose={onClose}>
        <p>Modal content</p>
      </Modal>
    );

    expect(screen.getByRole('dialog', { name: 'Test modal' })).toBeInTheDocument();
    expect(screen.getByText('Modal content')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
  });

  it('closes on overlay click', () => {
    const onClose = vi.fn();
    renderWithI18n(
      <Modal title="Test modal" onClose={onClose}>
        <p>Modal content</p>
      </Modal>
    );

    const overlay = screen.getByTestId('modal-overlay');
    fireEvent.click(overlay);
    expect(onClose).toHaveBeenCalled();
  });

  it('does not close when clicking inside the dialog', () => {
    const onClose = vi.fn();
    renderWithI18n(
      <Modal title="Test modal" onClose={onClose}>
        <button type="button" data-testid="inner">
          Inner
        </button>
      </Modal>
    );

    fireEvent.click(screen.getByTestId('inner'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('traps Escape key to close', () => {
    const onClose = vi.fn();
    renderWithI18n(
      <Modal title="Test modal" onClose={onClose}>
        <p>Modal content</p>
      </Modal>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });
});
