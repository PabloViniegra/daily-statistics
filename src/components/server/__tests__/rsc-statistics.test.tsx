import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import RSCStatistics from '../rsc-statistics';

// Mock the statistics API
vi.mock('@/lib/statistics', () => ({
  getStatistics: vi.fn(),
}));

// Mock the LazyStatisticCard component
vi.mock('@/components/statistics/lazy-statistic-card', () => ({
  LazyStatisticCard: ({ statisticId, title }: { statisticId: number; title: string }) => (
    <div data-testid={`lazy-statistic-card-${statisticId}`}>
      <h3>{title}</h3>
      <span>ID: {statisticId}</span>
    </div>
  ),
}));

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
  {
    id: 3,
    category: 'Revenue',
    title: 'Quarterly Revenue',
    description: 'Revenue data for Q1',
    created_at: '2024-01-03',
  },
];

describe('RSCStatistics Server Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders header with correct title and description', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    render(await RSCStatistics());

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Dashboard de Estadísticas Diarias'
    );

    expect(screen.getByText(/Explora métricas empresariales y KPIs en tiempo real/)).toBeInTheDocument();
  });

  it('renders category tags', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    render(await RSCStatistics());

    expect(screen.getByText('Analytics')).toBeInTheDocument();
    expect(screen.getByText('Business Intelligence')).toBeInTheDocument();
    expect(screen.getByText('Data Visualization')).toBeInTheDocument();
    expect(screen.getByText('Real-time Metrics')).toBeInTheDocument();
  });

  it('renders all statistic cards', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    render(await RSCStatistics());

    expect(screen.getByTestId('lazy-statistic-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('lazy-statistic-card-2')).toBeInTheDocument();
    expect(screen.getByTestId('lazy-statistic-card-3')).toBeInTheDocument();

    expect(screen.getByText('Monthly Sales')).toBeInTheDocument();
    expect(screen.getByText('User Growth')).toBeInTheDocument();
    expect(screen.getByText('Quarterly Revenue')).toBeInTheDocument();
  });

  it('has proper semantic structure', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    render(await RSCStatistics());

    expect(screen.getByRole('article')).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /gráficos y visualizaciones/i })).toBeInTheDocument();
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('applies correct CSS grid classes', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    render(await RSCStatistics());

    const gridContainer = screen.getByRole('list');
    expect(gridContainer).toHaveClass(
      'grid',
      'grid-cols-1',
      'md:grid-cols-2',
      'lg:grid-cols-3',
      'gap-6'
    );
  });

  it('renders with empty statistics array', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue([]);

    render(await RSCStatistics());

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('list')).toBeInTheDocument();

    // No statistic cards should be rendered
    expect(screen.queryByTestId(/lazy-statistic-card/)).not.toBeInTheDocument();
  });

  it('calls getStatistics function', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    render(await RSCStatistics());

    expect(getStatistics).toHaveBeenCalledTimes(1);
  });

  it('passes correct props to LazyStatisticCard components', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    render(await RSCStatistics());

    // Check that each card receives the correct ID and title
    mockStatistics.forEach((stat) => {
      const card = screen.getByTestId(`lazy-statistic-card-${stat.id}`);
      expect(card).toHaveTextContent(stat.title);
      expect(card).toHaveTextContent(`ID: ${stat.id}`);
    });
  });

  it('generates unique keys for statistic cards', async () => {
    const { getStatistics } = await import('@/lib/statistics');
    vi.mocked(getStatistics).mockResolvedValue(mockStatistics);

    const { container } = render(await RSCStatistics());

    // Each card should have a unique data-testid
    const cards = container.querySelectorAll('[data-testid^="lazy-statistic-card-"]');
    expect(cards).toHaveLength(mockStatistics.length);
  });
});