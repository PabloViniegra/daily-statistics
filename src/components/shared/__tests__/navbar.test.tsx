import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { usePathname } from 'next/navigation';
import Navbar from '../navbar';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(),
}));

// Mock ThemeSwitcher component
vi.mock('@/components/ui/kibo-ui/theme-switcher', () => ({
  ThemeSwitcher: () => <div data-testid="theme-switcher">Theme Switcher</div>,
}));

// Mock PrivacyModal component
vi.mock('@/components/shared/privacy-modal', () => ({
  PrivacyModal: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="privacy-modal">{children}</div>
  ),
}));

// Mock NAV_LINKS
vi.mock('@/consts', () => ({
  NAV_LINKS: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/privacy', label: 'Política & Términos' },
  ],
}));

describe('Navbar Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders navigation with all links', () => {
    vi.mocked(usePathname).mockReturnValue('/');

    render(<Navbar />);

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Política & Términos')).toBeInTheDocument();
  });

  it('highlights current page link', () => {
    vi.mocked(usePathname).mockReturnValue('/about');

    render(<Navbar />);

    const aboutLink = screen.getByText('About');
    expect(aboutLink.parentElement).toHaveClass('text-primary', 'underline');
  });

  it('does not highlight non-current page links', () => {
    vi.mocked(usePathname).mockReturnValue('/about');

    render(<Navbar />);

    const homeLink = screen.getByText('Home');
    expect(homeLink.parentElement).not.toHaveClass('text-primary', 'underline');
  });

  it('renders theme switcher', () => {
    vi.mocked(usePathname).mockReturnValue('/');

    render(<Navbar />);

    expect(screen.getByTestId('theme-switcher')).toBeInTheDocument();
  });

  it('renders privacy link as modal trigger', () => {
    vi.mocked(usePathname).mockReturnValue('/');

    render(<Navbar />);

    const privacyModal = screen.getByTestId('privacy-modal');
    expect(privacyModal).toBeInTheDocument();
    expect(screen.getByText('Política & Términos')).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    vi.mocked(usePathname).mockReturnValue('/');

    render(<Navbar />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass(
      'flex',
      'justify-between',
      'py-3',
      'mx-1',
      'rounded-3xl',
      'border',
      'border-border',
      'my-1'
    );
  });

  it('has proper navigation structure', () => {
    vi.mocked(usePathname).mockReturnValue('/');

    render(<Navbar />);

    const navList = screen.getByRole('list');
    expect(navList).toHaveClass(
      'flex',
      'gap-6',
      'ml-3',
      'font-sans',
      'font-medium',
      'tracking-tighter'
    );
  });
});