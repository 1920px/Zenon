import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '../Footer';

describe('Footer', () => {
  it('renders copyright notice with current year', () => {
    render(<Footer />);
    expect(screen.getByText(/2026 Zenon 5M/)).toBeInTheDocument();
  });

  it('renders version string', () => {
    render(<Footer />);
    expect(screen.getByText(/v2.4.1/)).toBeInTheDocument();
  });
});
