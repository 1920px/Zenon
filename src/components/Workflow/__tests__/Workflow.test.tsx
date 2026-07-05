import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Workflow } from '../Workflow';

describe('Workflow', () => {
  it('renders section heading', () => {
    render(<Workflow />);
    expect(screen.getByText('Alur Notifikasi & Sistem Anti-Spam')).toBeInTheDocument();
  });

  it('renders all 4 workflow step titles', () => {
    render(<Workflow />);
    expect(screen.getByText('Daftar Watch')).toBeInTheDocument();
    expect(screen.getByText('Uji Coba DM Test')).toBeInTheDocument();
    expect(screen.getByText('Polling Background')).toBeInTheDocument();
    expect(screen.getByText('Notifikasi DM Sesi')).toBeInTheDocument();
  });

  it('renders anti-spam features', () => {
    render(<Workflow />);
    expect(screen.getByText('Hysteresis Protection')).toBeInTheDocument();
    expect(screen.getByText('Anti-Flapping')).toBeInTheDocument();
    expect(screen.getByText('Auto-Retry DM')).toBeInTheDocument();
  });

  it('section has id="workflow"', () => {
    const { container } = render(<Workflow />);
    const section = container.querySelector('#workflow');
    expect(section).toBeInTheDocument();
  });
});
