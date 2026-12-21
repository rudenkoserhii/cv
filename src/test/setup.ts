import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// --- jsdom polyfills/mocks ---------------------------------------------------
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  })),
});

Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
  writable: true,
  value: vi.fn(),
});

// jsdom does not implement offsetParent; focus-trap relies on it to skip hidden elements.
Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
  get: () => document.createElement('div'),
  configurable: true,
});

// --- portal root used by Modal ----------------------------------------------
const modalRoot = document.createElement('div');
modalRoot.id = 'modal-root';
document.body.appendChild(modalRoot);
