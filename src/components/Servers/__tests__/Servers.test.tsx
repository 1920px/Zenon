import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Servers } from '../Servers';

describe('Servers', () => {
  it('renders section title', () => {
    render(<Servers />);
    expect(screen.getByText('Terintegrasi dengan Server FiveM Terpopuler')).toBeInTheDocument();
  });

  it('renders server cards', () => {
    render(<Servers />);
    expect(screen.getByText('iMe RP')).toBeInTheDocument();
    expect(screen.getByText('Garuda Prime')).toBeInTheDocument();
  });

  it('renders Tambah Server card', () => {
    render(<Servers />);
    expect(screen.getByText('Tambah Server')).toBeInTheDocument();
  });

  it('renders all 4 stats items', () => {
    render(<Servers />);
    expect(screen.getByText('30s')).toBeInTheDocument();
    expect(screen.getByText('<1s')).toBeInTheDocument();
    expect(screen.getByText('98.9%')).toBeInTheDocument();
    expect(screen.getByText('∞')).toBeInTheDocument();
  });

  it('section has id="servers"', () => {
    const { container } = render(<Servers />);
    const section = container.querySelector('#servers');
    expect(section).toBeInTheDocument();
  });
});
