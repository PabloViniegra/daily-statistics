import { render, screen, waitFor, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { LazyStatisticCard } from '../lazy-statistic-card';

// Mock the intersection observer hook
vi.mock('@/hooks/use-intersection-observer', () => ({
  useIntersectionObserver: vi.fn(),
}));

// Mock the statistics API
vi.mock('@/lib/statistics', () => ({
  getStatisticById: vi.fn(),
}));

// Mock ChartMapper component
vi.mock('@/components/charts', () => ({
  ChartMapper: ({ statistic }: { statistic: typeof mockStatistic }) => (
    <div data-testid="chart-mapper">
      <h3>{statistic.title}</h3>
      <span>Chart Type: {statistic.chart_type}</span>
    </div>
  ),
}));

// Mock StatisticCardSkeleton component
vi.mock('@/components/ui/statistic-card-skeleton', () => ({
  StatisticCardSkeleton: () => <div data-testid="skeleton-loader">Loading...</div>,
}));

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

describe('LazyStatisticCard Component', () => {
  const mockElementRef = { current: null };

  beforeEach(() => {
    vi.clearAllMocks();
    // Reset console.error mock
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders skeleton when not intersecting', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');
    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: false,
    });

    render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    expect(screen.getByTestId('skeleton-loader')).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('loads statistic when intersecting', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');
    const { getStatisticById } = await import('@/lib/statistics');

    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: true,
    });

    vi.mocked(getStatisticById).mockResolvedValue(mockStatistic);

    render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    // Initially shows skeleton
    expect(screen.getByTestId('skeleton-loader')).toBeInTheDocument();

    // Wait for the statistic to load
    await waitFor(() => {
      expect(screen.getByTestId('chart-mapper')).toBeInTheDocument();
    });

    expect(screen.getByText('Monthly Sales')).toBeInTheDocument();
    expect(screen.getByText('Chart Type: multiple_bar')).toBeInTheDocument();
    expect(getStatisticById).toHaveBeenCalledWith(1);
  });

  it('displays error when API call fails', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');
    const { getStatisticById } = await import('@/lib/statistics');

    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: true,
    });

    const errorMessage = 'Failed to fetch statistic';
    vi.mocked(getStatisticById).mockRejectedValue(new Error(errorMessage));

    render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    await waitFor(() => {
      expect(screen.getByText('Error loading statistic')).toBeInTheDocument();
    });

    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(console.error).toHaveBeenCalledWith(
      'Error loading statistic 1:',
      expect.any(Error)
    );
  });

  it('does not fetch data multiple times', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');
    const { getStatisticById } = await import('@/lib/statistics');

    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: true,
    });

    vi.mocked(getStatisticById).mockResolvedValue(mockStatistic);

    const { rerender } = render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    await waitFor(() => {
      expect(screen.getByTestId('chart-mapper')).toBeInTheDocument();
    });

    // Rerender the component
    rerender(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    // API should only be called once
    expect(getStatisticById).toHaveBeenCalledTimes(1);
  });

  it('does not fetch when already loading', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');
    const { getStatisticById } = await import('@/lib/statistics');

    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: true,
    });

    // Mock a slow API call
    vi.mocked(getStatisticById).mockImplementation(() =>
      new Promise(resolve => setTimeout(() => resolve(mockStatistic), 1000))
    );

    const { rerender } = render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    // Immediately rerender while loading
    rerender(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    // API should only be called once despite multiple renders
    expect(getStatisticById).toHaveBeenCalledTimes(1);
  });

  it('does not fetch when there is an error', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');
    const { getStatisticById } = await import('@/lib/statistics');

    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: true,
    });

    vi.mocked(getStatisticById).mockRejectedValue(new Error('API Error'));

    const { rerender } = render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    await waitFor(() => {
      expect(screen.getByText('Error loading statistic')).toBeInTheDocument();
    });

    // Rerender after error
    rerender(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    // Should not call API again when there's an error
    expect(getStatisticById).toHaveBeenCalledTimes(1);
  });

  it('uses correct intersection observer options', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');

    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: false,
    });

    render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    expect(useIntersectionObserver).toHaveBeenCalledWith({
      threshold: 0.1,
      rootMargin: '100px',
      triggerOnce: true,
    });
  });

  it('handles error without message gracefully', async () => {
    const { useIntersectionObserver } = await import('@/hooks/use-intersection-observer');
    const { getStatisticById } = await import('@/lib/statistics');

    vi.mocked(useIntersectionObserver).mockReturnValue({
      elementRef: mockElementRef,
      isIntersecting: true,
    });

    // Error without message
    vi.mocked(getStatisticById).mockRejectedValue(new Error());

    render(<LazyStatisticCard statisticId={1} title="Test Statistic" />);

    await waitFor(() => {
      expect(screen.getByText('Error loading statistic')).toBeInTheDocument();
    });

    expect(screen.getByText('Failed to load statistic')).toBeInTheDocument();
  });
});