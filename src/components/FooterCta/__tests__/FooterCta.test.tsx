import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FooterCta } from '../FooterCta';

describe('FooterCta', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_DISCORD_CLIENT_ID', 'test_client_id_456');
  });

  it('renders heading', () => {
    render(<FooterCta />);
    expect(screen.getByText('Invite Bot ke Server Kamu!')).toBeInTheDocument();
  });

  it('renders Invite CTA button', () => {
    render(<FooterCta />);
    expect(screen.getByText('INVITE BOT SEKARANG')).toBeInTheDocument();
  });

  it('renders Source Code link', () => {
    render(<FooterCta />);
    const link = screen.getByText('Lihat Source Code').closest('a');
    expect(link).toHaveAttribute('href', 'https://github.com/1920px/Zenon-5M');
  });

  it('Invite button uses VITE_DISCORD_CLIENT_ID env variable', () => {
    const openMock = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<FooterCta />);
    fireEvent.click(screen.getByText('INVITE BOT SEKARANG'));
    expect(openMock).toHaveBeenCalledWith(
      expect.stringContaining('test_client_id_456'),
      '_blank',
    );
    openMock.mockRestore();
  });
});
