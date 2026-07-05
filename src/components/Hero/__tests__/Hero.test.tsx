import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '../Hero';

describe('Hero', () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('renders the heading text', () => {
    render(<Hero />);
    expect(screen.getByText(/PANTAU/)).toBeInTheDocument();
    expect(screen.getByText(/PEMAIN/)).toBeInTheDocument();
    expect(screen.getByText(/SECARA REAL-TIME/)).toBeInTheDocument();
  });

  it('renders LIHAT FITUR CTA button', () => {
    render(<Hero />);
    expect(screen.getByText('LIHAT FITUR')).toBeInTheDocument();
  });

  it('renders REPO GITHUB link', () => {
    render(<Hero />);
    const link = screen.getByText('REPO GITHUB').closest('a');
    expect(link).toHaveAttribute('href', 'https://github.com/1920px/Zenon-5M');
  });

  it('renders server status preview card with player count', () => {
    render(<Hero />);
    expect(screen.getByText('142')).toBeInTheDocument();
  });

  it('renders the DM notification card', () => {
    render(<Hero />);
    expect(screen.getAllByText('IlyasGanteng').length).toBeGreaterThan(0);
    expect(screen.getByText('ONLINE')).toBeInTheDocument();
  });

  it('renders uptime stat', () => {
    render(<Hero />);
    expect(screen.getByText('98.4%')).toBeInTheDocument();
    expect(screen.getByText('UPTIME')).toBeInTheDocument();
  });
});
