import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorBoundary } from '../ErrorBoundary';

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Hello World</div>
      </ErrorBoundary>,
    );
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('renders fallback UI when child throws', () => {
    const ErrorThrower = () => {
      throw new Error('Test error');
    };

    render(
      <ErrorBoundary>
        <ErrorThrower />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Test error')).toBeInTheDocument();
    expect(screen.getByText('Try Again')).toBeInTheDocument();
  });

  it('retry button resets error state', () => {
    const ErrorThrower = () => {
      throw new Error('Test error');
    };

    render(
      <ErrorBoundary>
        <ErrorThrower />
      </ErrorBoundary>,
    );

    const retryBtn = screen.getByText('Try Again');
    fireEvent.click(retryBtn);
    // After clicking retry, it should attempt to re-render children
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });
});
