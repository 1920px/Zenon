import { describe, it, expect, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useHashRoute } from '../useHashRoute';

describe('useHashRoute', () => {
  afterEach(() => {
    window.location.hash = '';
  });

  it('returns empty string for root route', () => {
    window.location.hash = '';
    const { result } = renderHook(() => useHashRoute());
    expect(result.current).toBe('');
  });

  it('returns the route without the hash prefix', () => {
    window.location.hash = '#/privacy';
    const { result } = renderHook(() => useHashRoute());
    expect(result.current).toBe('/privacy');
  });

  it('updates when hash changes', () => {
    window.location.hash = '';
    const { result } = renderHook(() => useHashRoute());
    expect(result.current).toBe('');

    act(() => {
      window.location.hash = '#/terms';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(result.current).toBe('/terms');
  });
});
