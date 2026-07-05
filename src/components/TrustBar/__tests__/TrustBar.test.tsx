import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TrustBar } from '../TrustBar';

describe('TrustBar', () => {
  it('renders all server names', () => {
    render(<TrustBar />);
    expect(screen.getByText('iMe RP')).toBeInTheDocument();
    expect(screen.getByText('Garuda Prime')).toBeInTheDocument();
    expect(screen.getByText('Zenon Network')).toBeInTheDocument();
  });

  it('renders the supporting text', () => {
    render(<TrustBar />);
    expect(screen.getByText('SUPPORTED BY 12+ INDONESIAN FIVEM SERVERS')).toBeInTheDocument();
  });
});
