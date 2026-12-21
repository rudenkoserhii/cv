import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithI18n } from '../../test/render';
import { ModalPrint } from './ModalPrint';

describe('ModalPrint', () => {
  it('renders print sheet content and a print button', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});
    renderWithI18n(<ModalPrint onClose={() => {}} />);

    expect(screen.getByRole('dialog', { name: /print/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /print/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /print/i }));
    expect(printSpy).toHaveBeenCalled();

    printSpy.mockRestore();
  });
});
