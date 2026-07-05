import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Servers } from '../Servers';

// Mock the live data hook to return loading: false with default data
vi.mock('@/hooks/useServerLiveData', () => ({
  useServerLiveData: () => ({
    serverStates: [
      { id: 'ime', initials: 'iM', name: 'iMe RP', gradientFrom: 'from-purple-600', gradientTo: 'to-violet-600', liveData: { online: true, players: 142, maxPlayers: 256 }, loading: false },
      { id: 'garuda', initials: 'GP', name: 'Garuda Prime', gradientFrom: 'from-cyan-600', gradientTo: 'to-blue-600', liveData: { online: true, players: 87, maxPlayers: 200 }, loading: false },
      { id: 'indopride', initials: 'Id', name: 'Indopride', gradientFrom: 'from-emerald-600', gradientTo: 'to-teal-600', liveData: { online: true, players: 64, maxPlayers: 128 }, loading: false },
      { id: 'satumimpi', initials: 'SM', name: 'Satu Mimpi', gradientFrom: 'from-rose-600', gradientTo: 'to-pink-600', liveData: { online: true, players: 32, maxPlayers: 64 }, loading: false },
      { id: 'cerita', initials: 'CR', name: 'Cerita Roleplay', gradientFrom: 'from-orange-600', gradientTo: 'to-amber-600', liveData: { online: true, players: 48, maxPlayers: 96 }, loading: false },
    ],
    refresh: vi.fn(),
  }),
}));

describe('Servers', () => {
  it('renders section title', () => {
    render(<Servers />);
    expect(screen.getByText('Terintegrasi dengan Server FiveM Populer')).toBeInTheDocument();
  });

  it('renders all 5 server cards', () => {
    render(<Servers />);
    expect(screen.getByText('iMe RP')).toBeInTheDocument();
    expect(screen.getByText('Garuda Prime')).toBeInTheDocument();
    expect(screen.getByText('Indopride')).toBeInTheDocument();
    expect(screen.getByText('Satu Mimpi')).toBeInTheDocument();
    expect(screen.getByText('Cerita Roleplay')).toBeInTheDocument();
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
