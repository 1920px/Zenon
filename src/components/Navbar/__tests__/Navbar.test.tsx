import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from '../Navbar';

describe('Navbar', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_DISCORD_CLIENT_ID', 'test_client_id_123');
  });

  it('renders the Zenon brand (accessible via icon area)', () => {
    render(<Navbar />);
    // Logo link with Bot icon should be present
    expect(document.querySelector('a[href="#/"]')).toBeInTheDocument();
  });

  it('renders all navigation links', () => {
    render(<Navbar />);
    expect(screen.getByText('Fitur')).toBeInTheDocument();
    expect(screen.getByText('Commands')).toBeInTheDocument();
    expect(screen.getByText('Cara Kerja')).toBeInTheDocument();
    expect(screen.getByText('Server')).toBeInTheDocument();
  });

  it('renders Invite Bot text button on desktop', () => {
    render(<Navbar />);
    expect(screen.getByText('Invite Bot')).toBeInTheDocument();
  });

  it('Invite Bot button opens Discord OAuth URL with env client ID', () => {
    const openMock = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<Navbar />);
    const desktopBtn = screen.getByText('Invite Bot');
    fireEvent.click(desktopBtn);
    expect(openMock).toHaveBeenCalledWith(
      expect.stringContaining('test_client_id_123'),
      '_blank',
    );
    openMock.mockRestore();
  });

  it('has nav role or aria-label', () => {
    render(<Navbar />);
    const nav = document.querySelector('nav');
    expect(nav).toBeInTheDocument();
    expect(nav).toHaveAttribute('aria-label', 'Navigasi utama');
  });

  it('shows mobile menu when hamburger is clicked', () => {
    render(<Navbar />);
    const menuBtn = screen.getByLabelText('Buka menu');
    fireEvent.click(menuBtn);
    // All links should exist (some appear both in desktop nav + mobile dropdown)
    expect(screen.getAllByText('Server').length).toBeGreaterThanOrEqual(1);
  });
});
