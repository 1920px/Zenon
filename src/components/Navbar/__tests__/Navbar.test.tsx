import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from '../Navbar';

describe('Navbar', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_DISCORD_CLIENT_ID', 'test_client_id_123');
  });

  it('renders the Zenon brand name and subtitle', () => {
    render(<Navbar />);
    expect(screen.getByText('ZENON')).toBeInTheDocument();
    expect(screen.getByText('5M PLAYER MONITOR')).toBeInTheDocument();
  });

  it('renders all navigation links', () => {
    render(<Navbar />);
    expect(screen.getByText('Fitur')).toBeInTheDocument();
    expect(screen.getByText('Commands')).toBeInTheDocument();
    expect(screen.getByText('Cara Kerja')).toBeInTheDocument();
    expect(screen.getByText('Server')).toBeInTheDocument();
  });

  it('renders GitHub link', () => {
    render(<Navbar />);
    const githubLink = screen.getByText('GitHub').closest('a');
    expect(githubLink).toHaveAttribute('href', 'https://github.com/1920px/Zenon-5M');
  });

  it('renders Invite Bot button', () => {
    render(<Navbar />);
    expect(screen.getByText('Invite Bot')).toBeInTheDocument();
  });

  it('Invite Bot opens Discord OAuth URL with env client ID', () => {
    const openMock = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<Navbar />);
    const inviteBtn = screen.getByText('Invite Bot');
    fireEvent.click(inviteBtn);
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
  });
});
