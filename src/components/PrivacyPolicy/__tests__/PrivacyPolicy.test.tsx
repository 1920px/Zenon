import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PrivacyPolicy } from '../PrivacyPolicy';

describe('PrivacyPolicy', () => {
  it('renders the page title', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
  });

  it('mentions CFX API as the data source', () => {
    render(<PrivacyPolicy />);
    expect(screen.getAllByText(/CFX/).length).toBeGreaterThan(0);
  });

  it('mentions Discord data collected', () => {
    render(<PrivacyPolicy />);
    expect(screen.getAllByText(/Discord/).length).toBeGreaterThan(0);
  });

  it('mentions whitelist system', () => {
    render(<PrivacyPolicy />);
    expect(screen.getAllByText(/whitelist/i).length).toBeGreaterThan(0);
  });

  it('mentions OOC data classification', () => {
    render(<PrivacyPolicy />);
    expect(screen.getAllByText(/OOC/i).length).toBeGreaterThan(0);
  });

  it('mentions mixing warning', () => {
    render(<PrivacyPolicy />);
    expect(screen.getAllByText(/mixing/i).length).toBeGreaterThan(0);
  });
});
