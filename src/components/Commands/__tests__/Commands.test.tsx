import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Commands } from '../Commands';

describe('Commands', () => {
  it('renders section title', () => {
    render(<Commands />);
    expect(screen.getByText(/Powerful/)).toBeInTheDocument();
    expect(screen.getByText(/Simple/)).toBeInTheDocument();
    expect(screen.getByText(/Intuitive/)).toBeInTheDocument();
  });

  it('renders tab buttons', () => {
    render(<Commands />);
    expect(screen.getByText('Public')).toBeInTheDocument();
    expect(screen.getByText('Whitelist')).toBeInTheDocument();
    expect(screen.getByText('Owner')).toBeInTheDocument();
  });

  it('shows all commands by default', () => {
    render(<Commands />);
    expect(screen.getByText('/5m help')).toBeInTheDocument();
    expect(screen.getByText('/5m players [server]')).toBeInTheDocument();
  });

  it('clicking Whitelist tab shows whitelist commands', () => {
    render(<Commands />);
    fireEvent.click(screen.getByText('Whitelist'));
    expect(screen.getByText('/5m watch <nama> [server]')).toBeInTheDocument();
    expect(screen.queryByText('/5m help')).not.toBeInTheDocument();
  });

  it('clicking Owner tab shows owner commands', () => {
    render(<Commands />);
    fireEvent.click(screen.getByText('Owner'));
    expect(screen.getByText('/5m stats')).toBeInTheDocument();
  });

  it('section has id="commands"', () => {
    const { container } = render(<Commands />);
    const section = container.querySelector('#commands');
    expect(section).toBeInTheDocument();
  });
});
