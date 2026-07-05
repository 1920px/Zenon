import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Commands } from '../Commands';

// Mock framer-motion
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

describe('Commands', () => {
  it('renders section title', () => {
    render(<Commands />);
    expect(screen.getByText(/Powerful/)).toBeInTheDocument();
    expect(screen.getByText(/Simple/)).toBeInTheDocument();
    expect(screen.getByText(/Intuitive/)).toBeInTheDocument();
  });

  it('renders tab buttons (Public & Whitelist only)', () => {
    render(<Commands />);
    expect(screen.getByText('Public')).toBeInTheDocument();
    expect(screen.getByText('Whitelist')).toBeInTheDocument();
    expect(screen.queryByText('Owner')).not.toBeInTheDocument();
  });

  it('shows all commands by default', () => {
    render(<Commands />);
    expect(screen.getByText('/5m help')).toBeInTheDocument();
    expect(screen.getByText('/5m players [server]')).toBeInTheDocument();
  });

  it('clicking Whitelist tab shows whitelist commands', () => {
    render(<Commands />);
    fireEvent.click(screen.getByText('Whitelist'));
    expect(screen.getByText('/5m watch <nama> [server]')).toBeInTheDocument();
    expect(screen.queryByText('/5m help')).not.toBeInTheDocument();
  });

  it('section has id="commands"', () => {
    const { container } = render(<Commands />);
    const section = container.querySelector('#commands');
    expect(section).toBeInTheDocument();
  });
});
