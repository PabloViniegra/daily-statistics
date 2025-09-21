import { renderHook } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useIntersectionObserver } from '../use-intersection-observer';

// Mock IntersectionObserver
const mockObserve = vi.fn();
const mockUnobserve = vi.fn();
const mockDisconnect = vi.fn();

beforeEach(() => {
  global.IntersectionObserver = vi.fn().mockImplementation(() => ({
    observe: mockObserve,
    unobserve: mockUnobserve,
    disconnect: mockDisconnect,
  })) as unknown as typeof IntersectionObserver;
});

afterEach(() => {
  vi.clearAllMocks();
});

describe('useIntersectionObserver', () => {
  it('initializes with default values', () => {
    const { result } = renderHook(() => useIntersectionObserver());

    expect(result.current.isIntersecting).toBe(false);
    expect(result.current.elementRef.current).toBeNull();
  });

  it('returns elementRef and isIntersecting state', () => {
    const { result } = renderHook(() => useIntersectionObserver());

    expect(result.current).toHaveProperty('elementRef');
    expect(result.current).toHaveProperty('isIntersecting');
    expect(typeof result.current.isIntersecting).toBe('boolean');
  });

  it('accepts custom options', () => {
    const { result } = renderHook(() =>
      useIntersectionObserver({
        threshold: 0.5,
        rootMargin: '100px',
        triggerOnce: false,
      })
    );

    expect(result.current.isIntersecting).toBe(false);
    expect(result.current.elementRef.current).toBeNull();
  });

  it('handles empty options object', () => {
    const { result } = renderHook(() => useIntersectionObserver({}));

    expect(result.current.isIntersecting).toBe(false);
    expect(result.current.elementRef.current).toBeNull();
  });

  it('provides stable elementRef across renders', () => {
    const { result, rerender } = renderHook(() => useIntersectionObserver());

    const firstRef = result.current.elementRef;
    rerender();
    const secondRef = result.current.elementRef;

    expect(firstRef).toBe(secondRef);
  });
});