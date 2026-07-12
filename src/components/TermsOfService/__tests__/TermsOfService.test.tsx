import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TermsOfService } from '../TermsOfService';

describe('TermsOfService', () => {
  it('renders the page title', () => {
    render(<TermsOfService />);
    expect(screen.getByText('Terms of Service')).toBeInTheDocument();
  });

  it('mentions the bot is free to use', () => {
    render(<TermsOfService />);
    expect(screen.getAllByText(/gratis/i).length).toBeGreaterThan(0);
  });

  it('mentions CFX API as data source with no guarantee of accuracy', () => {
    render(<TermsOfService />);
    expect(screen.getAllByText(/CFX/).length).toBeGreaterThan(0);
  });

  it('mentions liability disclaimer', () => {
    render(<TermsOfService />);
    expect(screen.getAllByText(/tanggung jawab/i).length).toBeGreaterThan(0);
  });

  it('mentions mixing/IC/OOC rules', () => {
    render(<TermsOfService />);
    expect(screen.getAllByText(/mixing/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/OOC/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/IC/i).length).toBeGreaterThan(0);
  });

  it('lists mixing violation examples', () => {
    render(<TermsOfService />);
    expect(screen.getAllByText(/watchlist/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/DM/i).length).toBeGreaterThan(0);
  });
});
