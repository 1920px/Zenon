import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AnimatedSection } from '../AnimatedSection';

describe('AnimatedSection', () => {
  it('renders children', () => {
    render(<AnimatedSection>Hello World</AnimatedSection>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    render(<AnimatedSection className="custom-class">Content</AnimatedSection>);
    const el = screen.getByText('Content');
    expect(el.className).toContain('custom-class');
  });

  it('accepts delay prop', () => {
    render(<AnimatedSection delay={0.5}>Delayed</AnimatedSection>);
    expect(screen.getByText('Delayed')).toBeInTheDocument();
  });
});
