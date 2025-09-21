import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import Footer from '../footer';

describe('Footer Component', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders footer with copyright text', () => {
    render(<Footer />);

    const copyrightText = screen.getByText('© 2025 Estadísticas Diarias. Todos los derechos reservados.');
    expect(copyrightText).toBeInTheDocument();
  });

  it('has correct semantic structure', () => {
    render(<Footer />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
  });

  it('applies correct CSS classes for styling', () => {
    render(<Footer />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveClass(
      'flex',
      'justify-center',
      'items-center',
      'py-3',
      'mx-1',
      'rounded-3xl',
      'border',
      'border-border',
      'my-1',
      'mt-8'
    );
  });

  it('has centered text with correct styling', () => {
    const { container } = render(<Footer />);

    const textContainer = container.querySelector('.text-center');
    expect(textContainer).toHaveClass(
      'text-center',
      'font-sans',
      'font-medium',
      'tracking-tighter',
      'text-muted-foreground'
    );
  });
});