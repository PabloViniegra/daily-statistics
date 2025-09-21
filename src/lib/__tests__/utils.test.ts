import { describe, it, expect } from 'vitest';
import { cn } from '../utils';

describe('Utils', () => {
  describe('cn function', () => {
    it('merges class names correctly', () => {
      const result = cn('px-2', 'py-1');
      expect(result).toBe('px-2 py-1');
    });

    it('handles conditional classes', () => {
      const result = cn('base-class', true && 'conditional-class', false && 'hidden-class');
      expect(result).toBe('base-class conditional-class');
    });

    it('handles Tailwind class conflicts', () => {
      const result = cn('px-2', 'px-4');
      expect(result).toBe('px-4');
    });

    it('handles arrays of classes', () => {
      const result = cn(['flex', 'items-center'], 'justify-between');
      expect(result).toBe('flex items-center justify-between');
    });

    it('handles undefined and null values', () => {
      const result = cn('base-class', undefined, null, 'other-class');
      expect(result).toBe('base-class other-class');
    });

    it('handles empty input', () => {
      const result = cn();
      expect(result).toBe('');
    });

    it('handles complex Tailwind merging scenarios', () => {
      const result = cn('bg-red-500', 'bg-blue-500', 'text-white', 'text-black');
      expect(result).toBe('bg-blue-500 text-black');
    });

    it('handles object syntax', () => {
      const result = cn({
        'flex': true,
        'hidden': false,
        'items-center': true
      });
      expect(result).toBe('flex items-center');
    });
  });
});