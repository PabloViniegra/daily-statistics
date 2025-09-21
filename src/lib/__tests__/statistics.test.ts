import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getStatistics, getStatisticById } from '../statistics';

// Mock the config
vi.mock('@/config', () => ({
  NEXT_API_URL: 'http://localhost:8000',
}));

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('Statistics API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getStatistics', () => {
    const mockStatistics = [
      {
        id: 1,
        category: 'Sales',
        title: 'Monthly Sales',
        description: 'Sales data for the month',
        created_at: '2024-01-01',
      },
      {
        id: 2,
        category: 'Users',
        title: 'User Growth',
        description: 'User registration data',
        created_at: '2024-01-02',
      },
    ];

    it('successfully fetches statistics', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        headers: {
          get: vi.fn().mockReturnValue('application/json'),
        },
        json: vi.fn().mockResolvedValue(mockStatistics),
      });

      const result = await getStatistics();

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:8000/statistics');
      expect(result).toEqual(mockStatistics);
    });

    it('throws error when response is not ok', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        headers: {
          get: vi.fn().mockReturnValue('application/json'),
        },
      });

      await expect(getStatistics()).rejects.toThrow('Failed to fetch statistics: 404 Not Found');
    });

    it('throws error when response is not JSON', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        headers: {
          get: vi.fn().mockReturnValue('text/html'),
        },
      });

      await expect(getStatistics()).rejects.toThrow('Response is not JSON');
    });

    it('throws error when content-type header is missing', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        headers: {
          get: vi.fn().mockReturnValue(null),
        },
      });

      await expect(getStatistics()).rejects.toThrow('Response is not JSON');
    });

    it('handles network errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(getStatistics()).rejects.toThrow('Network error');
    });
  });

  describe('getStatisticById', () => {
    const mockStatistic = {
      title: 'Monthly Sales',
      description: 'Sales data for the month',
      chart_type: 'multiple_bar' as const,
      data: [
        { month: 'Jan', sales: 1000 },
        { month: 'Feb', sales: 1200 },
      ],
      config: {
        sales: {
          label: 'Sales',
          color: '#8884d8',
        },
      },
    };

    it('successfully fetches statistic by id (number)', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        headers: {
          get: vi.fn().mockReturnValue('application/json'),
        },
        json: vi.fn().mockResolvedValue(mockStatistic),
      });

      const result = await getStatisticById(1);

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:8000/statistics/1');
      expect(result).toEqual(mockStatistic);
    });

    it('successfully fetches statistic by id (string)', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        headers: {
          get: vi.fn().mockReturnValue('application/json'),
        },
        json: vi.fn().mockResolvedValue(mockStatistic),
      });

      const result = await getStatisticById('1');

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:8000/statistics/1');
      expect(result).toEqual(mockStatistic);
    });

    it('throws error when response is not ok', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        headers: {
          get: vi.fn().mockReturnValue('application/json'),
        },
      });

      await expect(getStatisticById(1)).rejects.toThrow('Failed to fetch statistic 1: 404 Not Found');
    });

    it('throws error when response is not JSON', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        headers: {
          get: vi.fn().mockReturnValue('text/plain'),
        },
      });

      await expect(getStatisticById(1)).rejects.toThrow('Response is not JSON');
    });

    it('throws error when content-type header is missing', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        headers: {
          get: vi.fn().mockReturnValue(null),
        },
      });

      await expect(getStatisticById(1)).rejects.toThrow('Response is not JSON');
    });

    it('handles network errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(getStatisticById(1)).rejects.toThrow('Network error');
    });
  });
});