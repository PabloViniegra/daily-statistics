import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('Config', () => {
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    originalEnv = process.env;
    vi.resetModules();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('uses NEXT_PUBLIC_API_URL when available', async () => {
    process.env = {
      ...originalEnv,
      NEXT_PUBLIC_API_URL: 'https://api.example.com',
    };

    const { NEXT_API_URL } = await import('../index');
    expect(NEXT_API_URL).toBe('https://api.example.com');
  });

  it('falls back to NEXT_API_URL when NEXT_PUBLIC_API_URL is not available', async () => {
    process.env = {
      ...originalEnv,
      NEXT_API_URL: 'https://server.example.com',
    };
    delete process.env.NEXT_PUBLIC_API_URL;

    const { NEXT_API_URL } = await import('../index');
    expect(NEXT_API_URL).toBe('https://server.example.com');
  });

  it('uses default localhost when no environment variables are set', async () => {
    process.env = { ...originalEnv };
    delete process.env.NEXT_PUBLIC_API_URL;
    delete process.env.NEXT_API_URL;

    const { NEXT_API_URL } = await import('../index');
    expect(NEXT_API_URL).toBe('http://localhost:8000');
  });

  it('prioritizes NEXT_PUBLIC_API_URL over NEXT_API_URL', async () => {
    process.env = {
      ...originalEnv,
      NEXT_PUBLIC_API_URL: 'https://public.example.com',
      NEXT_API_URL: 'https://server.example.com',
    };

    const { NEXT_API_URL } = await import('../index');
    expect(NEXT_API_URL).toBe('https://public.example.com');
  });
});