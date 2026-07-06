import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_DISCORD_CLIENT_ID', 'test_client_id');
    Element.prototype.scrollIntoView = vi.fn();
    vi.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    window.location.hash = '';
  });

  it('renders Navbar brand', () => {
    render(<App />);
    expect(screen.getByText('ZENON')).toBeInTheDocument();
  });

  it('renders Hero section heading', () => {
    render(<App />);
    expect(screen.getByText(/PANTAU/)).toBeInTheDocument();
  });

  it('renders Features section', () => {
    render(<App />);
    expect(screen.getByText('Built for serious FiveM communities')).toBeInTheDocument();
  });

  it('renders Commands section', () => {
    render(<App />);
    expect(screen.getByText(/Powerful/)).toBeInTheDocument();
  });

  it('renders Workflow section', () => {
    render(<App />);
    expect(screen.getByText('Alur Notifikasi & Sistem Anti-Spam')).toBeInTheDocument();
  });

  it('renders Servers section', () => {
    render(<App />);
    expect(screen.getByText('Terintegrasi dengan Server FiveM Populer')).toBeInTheDocument();
  });

  it('renders Footer heading', () => {
    render(<App />);
    expect(screen.getByText('Invite Bot ke Server Kamu!')).toBeInTheDocument();
  });

  it('renders copyright in footer', () => {
    render(<App />);
    expect(screen.getByText(/2026 Zenon 5M/)).toBeInTheDocument();
  });

  it('renders Privacy Policy page on #/privacy route', () => {
    window.location.hash = '#/privacy';
    render(<App />);
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
  });

  it('renders Terms of Service page on #/terms route', () => {
    window.location.hash = '#/terms';
    render(<App />);
    expect(screen.getByText('Terms of Service')).toBeInTheDocument();
  });
});
