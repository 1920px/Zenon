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
function stripMotionProps(props: any) {
  const { whileHover, whileTap, whileInView, initial, animate, exit, variants, transition, viewport, ...rest } = props;
  return rest;
}

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...stripMotionProps(props)}>{children}</div>,
    span: ({ children, ...props }: any) => <span {...stripMotionProps(props)}>{children}</span>,
    button: ({ children, ...props }: any) => (
      <button {...stripMotionProps(props)}>{children}</button>
    ),
    a: ({ children, ...props }: any) => <a {...stripMotionProps(props)}>{children}</a>,
    section: ({ children, ...props }: any) => (
      <section {...stripMotionProps(props)}>{children}</section>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));
