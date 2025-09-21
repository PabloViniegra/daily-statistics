import { describe, it, expect } from 'vitest';
import { NAV_LINKS } from '../index';

describe('Constants', () => {
  describe('NAV_LINKS', () => {
    it('contains the correct navigation links', () => {
      expect(NAV_LINKS).toEqual([
        {
          href: '/',
          label: 'Home',
        },
        {
          href: '/about',
          label: 'About',
        },
        {
          href: '/privacy',
          label: 'Política & Términos',
        },
      ]);
    });

    it('has the correct number of navigation links', () => {
      expect(NAV_LINKS).toHaveLength(3);
    });

    it('all links have required properties', () => {
      NAV_LINKS.forEach((link) => {
        expect(link).toHaveProperty('href');
        expect(link).toHaveProperty('label');
        expect(typeof link.href).toBe('string');
        expect(typeof link.label).toBe('string');
        expect(link.href).toBeTruthy();
        expect(link.label).toBeTruthy();
      });
    });

    it('home link is first in the array', () => {
      expect(NAV_LINKS[0].href).toBe('/');
      expect(NAV_LINKS[0].label).toBe('Home');
    });

    it('contains valid href paths', () => {
      const hrefs = NAV_LINKS.map((link) => link.href);
      expect(hrefs).toContain('/');
      expect(hrefs).toContain('/about');
      expect(hrefs).toContain('/privacy');
    });

    it('has unique href values', () => {
      const hrefs = NAV_LINKS.map((link) => link.href);
      const uniqueHrefs = [...new Set(hrefs)];
      expect(hrefs).toHaveLength(uniqueHrefs.length);
    });

    it('has non-empty labels', () => {
      NAV_LINKS.forEach((link) => {
        expect(link.label.trim()).not.toBe('');
      });
    });
  });
});