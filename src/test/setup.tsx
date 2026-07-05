import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Mock IntersectionObserver (used by framer-motion whileInView)
class MockIntersectionObserver {
  readonly root: Element | null = null;
  readonly rootMargin: string = '';
  readonly thresholds: ReadonlyArray<number> = [];

  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
});

Object.defineProperty(global, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
});

// Mock framer-motion for simpler testing
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => {
      const { whileHover, whileTap, whileInView, initial, animate, exit, variants, transition, viewport, ...rest } = props;
      return <div {...rest}>{children}</div>;
    },
    button: ({ children, ...props }: any) => {
      const { whileHover, whileTap, whileInView, initial, animate, exit, variants, transition, viewport, ...rest } = props;
      return <button {...rest}>{children}</button>;
    },
    a: ({ children, ...props }: any) => {
      const { whileHover, whileTap, whileInView, initial, animate, exit, variants, transition, viewport, ...rest } = props;
      return <a {...rest}>{children}</a>;
    },
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));
