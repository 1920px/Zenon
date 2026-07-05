import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TrustBar } from '../TrustBar';

describe('TrustBar', () => {
  it('renders all server names', () => {
    render(<TrustBar />);
    expect(screen.getByText('iMe RP')).toBeInTheDocument();
    expect(screen.getByText('Garuda Prime')).toBeInTheDocument();
    expect(screen.getByText('Indopride')).toBeInTheDocument();
    expect(screen.getByText('Satu Mimpi')).toBeInTheDocument();
    expect(screen.getByText('Cerita Roleplay')).toBeInTheDocument();
  });

  it('renders the supporting text with dynamic count', () => {
    render(<TrustBar />);
    expect(screen.getByText(/SUPPORTED BY 5\+ INDONESIAN FIVEM SERVERS/)).toBeInTheDocument();
  });
});
