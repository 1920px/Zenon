import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LegalPage } from '../LegalPage';

describe('LegalPage', () => {
  it('renders the title', () => {
    render(
      <LegalPage title="Privacy Policy" lastUpdated="6 Juli 2026">
        <p>Content</p>
      </LegalPage>,
    );
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
  });

  it('renders the last updated date', () => {
    render(
      <LegalPage title="Terms" lastUpdated="6 Juli 2026">
        <p>Content</p>
      </LegalPage>,
    );
    expect(screen.getByText(/6 Juli 2026/)).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <LegalPage title="Terms" lastUpdated="6 Juli 2026">
        <p>Custom legal text</p>
      </LegalPage>,
    );
    expect(screen.getByText('Custom legal text')).toBeInTheDocument();
  });

  it('renders a back link to home', () => {
    render(
      <LegalPage title="Terms" lastUpdated="6 Juli 2026">
        <p>Content</p>
      </LegalPage>,
    );
    const backLink = screen.getByText(/Kembali/i).closest('a');
    expect(backLink).toHaveAttribute('href', '#/');
  });
});
