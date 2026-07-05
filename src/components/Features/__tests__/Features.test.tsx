import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Features } from '../Features';

describe('Features', () => {
  it('renders section heading', () => {
    render(<Features />);
    expect(screen.getByText('Built for serious FiveM communities')).toBeInTheDocument();
  });

  it('renders all 6 feature cards', () => {
    render(<Features />);
    expect(screen.getByText('Real-time Player List')).toBeInTheDocument();
    expect(screen.getByText('Pencarian Canggih')).toBeInTheDocument();
    expect(screen.getByText('Notifikasi DM Otomatis')).toBeInTheDocument();
    expect(screen.getByText('Whitelist & Anti-Spam')).toBeInTheDocument();
    expect(screen.getByText('Session Duration')).toBeInTheDocument();
    expect(screen.getByText('Stale Cache & Multi-Server')).toBeInTheDocument();
  });

  it('renders descriptions for each feature', () => {
    render(<Features />);
    expect(screen.getByText('Pagination, banner server, dan detail lengkap')).toBeInTheDocument();
  });

  it('section has id="features"', () => {
    const { container } = render(<Features />);
    const section = container.querySelector('#features');
    expect(section).toBeInTheDocument();
  });
});
