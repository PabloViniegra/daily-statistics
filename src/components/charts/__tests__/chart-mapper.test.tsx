import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { ChartMapper } from '../chart-mapper';
import { Statistic } from '@/types';

// Mock all chart components
vi.mock('../multiple-bar-chart', () => ({
  MultipleBarChart: ({ statistic }: { statistic: Statistic }) => (
    <div data-testid="multiple-bar-chart">Multiple Bar Chart: {statistic.title}</div>
  ),
}));

vi.mock('../animated-bar-chart', () => ({
  AnimatedBarChart: ({ statistic }: { statistic: Statistic }) => (
    <div data-testid="animated-bar-chart">Animated Bar Chart: {statistic.title}</div>
  ),
}));

vi.mock('../animated-hovering-chart', () => ({
  AnimatedHoveringChart: ({ statistic }: { statistic: Statistic }) => (
    <div data-testid="animated-hovering-chart">Animated Hovering Chart: {statistic.title}</div>
  ),
}));

vi.mock('../glowing-line-chart', () => ({
  GlowingLineChart: ({ statistic }: { statistic: Statistic }) => (
    <div data-testid="glowing-line-chart">Glowing Line Chart: {statistic.title}</div>
  ),
}));

vi.mock('../pie-chart', () => ({
  RoundedPieChart: ({ statistic }: { statistic: Statistic }) => (
    <div data-testid="pie-chart">Pie Chart: {statistic.title}</div>
  ),
}));

vi.mock('../glowing-multiple-stroke-chart', () => ({
  GlowingMultipleStrokeChart: ({ statistic }: { statistic: Statistic }) => (
    <div data-testid="glowing-multiple-stroke-chart">Glowing Multiple Stroke Chart: {statistic.title}</div>
  ),
}));

const baseStatistic: Omit<Statistic, 'chart_type'> = {
  title: 'Test Statistic',
  description: 'Test Description',
  data: [
    { month: 'Jan', value: 100 },
    { month: 'Feb', value: 200 },
  ],
  config: {
    value: {
      label: 'Value',
      color: '#8884d8',
    },
  },
};

describe('ChartMapper Component', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders MultipleBarChart for multiple_bar type', () => {
    const statistic: Statistic = {
      ...baseStatistic,
      chart_type: 'multiple_bar',
    };

    render(<ChartMapper statistic={statistic} />);

    expect(screen.getByTestId('multiple-bar-chart')).toBeInTheDocument();
    expect(screen.getByText('Multiple Bar Chart: Test Statistic')).toBeInTheDocument();
  });

  it('renders AnimatedBarChart for animated_bar type', () => {
    const statistic: Statistic = {
      ...baseStatistic,
      chart_type: 'animated_bar',
    };

    render(<ChartMapper statistic={statistic} />);

    expect(screen.getByTestId('animated-bar-chart')).toBeInTheDocument();
    expect(screen.getByText('Animated Bar Chart: Test Statistic')).toBeInTheDocument();
  });

  it('renders AnimatedHoveringChart for animated_hovering type', () => {
    const statistic: Statistic = {
      ...baseStatistic,
      chart_type: 'animated_hovering',
    };

    render(<ChartMapper statistic={statistic} />);

    expect(screen.getByTestId('animated-hovering-chart')).toBeInTheDocument();
    expect(screen.getByText('Animated Hovering Chart: Test Statistic')).toBeInTheDocument();
  });

  it('renders GlowingLineChart for glowing_line type', () => {
    const statistic: Statistic = {
      ...baseStatistic,
      chart_type: 'glowing_line',
    };

    render(<ChartMapper statistic={statistic} />);

    expect(screen.getByTestId('glowing-line-chart')).toBeInTheDocument();
    expect(screen.getByText('Glowing Line Chart: Test Statistic')).toBeInTheDocument();
  });

  it('renders RoundedPieChart for pie_chart type', () => {
    const statistic: Statistic = {
      ...baseStatistic,
      chart_type: 'pie_chart',
    };

    render(<ChartMapper statistic={statistic} />);

    expect(screen.getByTestId('pie-chart')).toBeInTheDocument();
    expect(screen.getByText('Pie Chart: Test Statistic')).toBeInTheDocument();
  });

  it('renders GlowingMultipleStrokeChart for glowing_multiple_stroke type', () => {
    const statistic: Statistic = {
      ...baseStatistic,
      chart_type: 'glowing_multiple_stroke',
    };

    render(<ChartMapper statistic={statistic} />);

    expect(screen.getByTestId('glowing-multiple-stroke-chart')).toBeInTheDocument();
    expect(screen.getByText('Glowing Multiple Stroke Chart: Test Statistic')).toBeInTheDocument();
  });

  it('renders MultipleBarChart for unknown chart type (default case)', () => {
    const statistic = {
      ...baseStatistic,
      chart_type: 'unknown_type' as Statistic['chart_type'],
    };

    render(<ChartMapper statistic={statistic} />);

    expect(screen.getByTestId('multiple-bar-chart')).toBeInTheDocument();
    expect(screen.getByText('Multiple Bar Chart: Test Statistic')).toBeInTheDocument();
  });

  it('passes the complete statistic object to chart components', () => {
    const statistic: Statistic = {
      ...baseStatistic,
      chart_type: 'multiple_bar',
    };

    render(<ChartMapper statistic={statistic} />);

    // The title is displayed, indicating the full statistic object was passed
    expect(screen.getByText('Multiple Bar Chart: Test Statistic')).toBeInTheDocument();
  });
});