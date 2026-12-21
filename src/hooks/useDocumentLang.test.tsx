import { describe, expect, it } from 'vitest';
import { renderWithI18n } from '../test/render';
import { useDocumentLang } from './useDocumentLang';

function LangProbe() {
  useDocumentLang();
  return <p data-testid="probe">probe</p>;
}

describe('useDocumentLang', () => {
  it('sets html lang to en by default', () => {
    renderWithI18n(<LangProbe />);
    expect(document.documentElement.lang).toBe('en');
  });
});
