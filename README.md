# 📊 Daily Statistics Platform

A modern, high-performance web application for visualizing daily statistics with interactive charts and real-time data analytics. Built with Next.js 15, TypeScript, and cutting-edge visualization technologies.

![Daily Statistics Platform](./public/og-home.jpg)

[![Next.js](https://img.shields.io/badge/Next.js-15.x-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Recharts](https://img.shields.io/badge/Recharts-2.x-FF6B6B?logo=recharts)](https://recharts.org/)

## 📋 Table of Contents

- [🌟 Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [📱 Chart Types](#-chart-types)
- [🚀 Getting Started](#-getting-started)
- [⚙️ Configuration](#️-configuration)
- [📁 Project Structure](#-project-structure)
- [🎨 UI Components](#-ui-components)
- [📊 Data Flow](#-data-flow)
- [🔧 Development](#-development)
- [🚀 Deployment](#-deployment)
- [📈 SEO & Performance](#-seo--performance)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🌟 Features

### ✨ Core Features
- **Interactive Dashboards** - Real-time data visualization with animated charts
- **Multiple Chart Types** - Bar charts, line charts, pie charts, radar charts, and more
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme** - Built-in theme switching with system preference detection
- **Lazy Loading** - Performance optimized with intersection observer pattern
- **Real-time Updates** - Live data fetching and automatic refresh capabilities

### 🎯 Advanced Features
- **Server-Side Rendering** - Fast initial load with Next.js App Router
- **SEO Optimized** - Complete meta tags, structured data, and Open Graph
- **Progressive Web App** - PWA capabilities with offline support
- **Accessibility** - WCAG compliant with ARIA labels and semantic HTML
- **Performance** - Optimized with Turbopack and lazy loading
- **Type Safety** - Full TypeScript coverage for reliable development

## 🏗️ Architecture

The application follows a modern React architecture with server-side rendering:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client Side   │    │   Server Side   │    │   External API  │
│                 │    │                 │    │                 │
│ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │
│ │ React       │ │    │ │ Next.js     │ │    │ │ Statistics  │ │
│ │ Components  │ │◄───┤ │ App Router  │ │◄───┤ │ API         │ │
│ └─────────────┘ │    │ └─────────────┘ │    │ └─────────────┘ │
│                 │    │                 │    │                 │
│ ┌─────────────┐ │    │ ┌─────────────┐ │    │                 │
│ │ Recharts    │ │    │ │ Server      │ │    │                 │
│ │ Visualize   │ │    │ │ Components  │ │    │                 │
│ └─────────────┘ │    │ └─────────────┘ │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend Framework
- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[React 18](https://reactjs.org/)** - UI library with concurrent features
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type-safe JavaScript

### Styling & UI
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Modern component library
- **[Lucide React](https://lucide.dev/)** - Beautiful SVG icons
- **[next-themes](https://github.com/pacocoursey/next-themes)** - Theme management

### Data Visualization
- **[Recharts](https://recharts.org/)** - React charting library
- **Custom Chart Components** - Extended chart types with animations

### Development Tools
- **[Turbopack](https://turbo.build/pack)** - Ultra-fast bundler
- **[ESLint](https://eslint.org/)** - Code linting and quality
- **[pnpm](https://pnpm.io/)** - Fast, disk space efficient package manager

### Fonts
- **[Geist](https://vercel.com/font)** - Modern sans-serif (primary)
- **[Geist Mono](https://vercel.com/font)** - Monospace font
- **[Raleway](https://fonts.google.com/specimen/Raleway)** - Serif font for content

## 📱 Chart Types

The platform supports multiple interactive chart types:

| Chart Type | Description | Use Case |
|------------|-------------|----------|
| **Multiple Bar** | Comparative bar charts with hover effects | Comparing multiple metrics |
| **Animated Bar** | Dynamic bar charts with animations | Highlighting top performers |
| **Animated Hovering** | Area charts with gradient animations | Trend analysis over time |
| **Glowing Line** | Line charts with glow effects | Time series data visualization |
| **Rounded Pie** | Interactive pie charts with labels | Part-to-whole relationships |
| **Glowing Radar** | Multi-dimensional radar charts | Performance metrics comparison |

All charts feature:
- ✅ Interactive hover states
- ✅ Smooth animations
- ✅ Responsive design
- ✅ Accessibility support
- ✅ Custom color themes

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **pnpm** (recommended) or npm/yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/daily-statistics.git
cd daily-statistics
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Configure your API endpoint**
```env
NEXT_API_URL=http://localhost:8000
```

5. **Run the development server**
```bash
pnpm dev
```

6. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Quick Start Commands

```bash
# Development
pnpm dev          # Start development server with Turbopack
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Package Management
pnpm install      # Install dependencies
pnpm add <pkg>    # Add a package
pnpm remove <pkg> # Remove a package
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NEXT_API_URL` | Statistics API base URL | `http://localhost:8000` | ✅ |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for SEO | - | ❌ |

### API Configuration

The application expects a REST API with the following endpoints:

```typescript
// Get all statistics (summary)
GET /api/statistics
Response: Array<{ id: number; title: string }>

// Get specific statistic details
GET /api/statistics/:id
Response: {
  id: number;
  title: string;
  description: string;
  chart_type: string;
  data: Array<Record<string, any>>;
  config: Record<string, { label: string; color: string }>;
}
```

## 📁 Project Structure

```
daily-statistics/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── about/         # About page
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── components/        # React components
│   │   ├── charts/        # Chart components
│   │   ├── statistics/    # Statistics components
│   │   ├── shared/        # Shared components
│   │   ├── server/        # Server components
│   │   ├── providers/     # Context providers
│   │   └── ui/           # UI components (shadcn/ui)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript type definitions
│   ├── config/           # Configuration files
│   └── consts/           # Constants and static data
├── CLAUDE.md             # Development guidelines
├── components.json       # shadcn/ui configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## 🎨 UI Components

### Core Components

- **Cards** - Statistics containers with hover effects
- **Charts** - Interactive data visualizations
- **Badges** - Status and category indicators
- **Skeletons** - Loading state placeholders
- **Theme Switcher** - Dark/light mode toggle

### Chart Components

All chart components are built with:
- **Fixed dimensions** - Consistent 400px height
- **Responsive behavior** - Adapts to container width
- **Accessibility** - ARIA labels and screen reader support
- **Performance** - Lazy loading and intersection observer

## 📊 Data Flow

1. **API Request** - Server components fetch data from external API
2. **Data Processing** - Transform API response to chart format
3. **Component Rendering** - Server-side render with data
4. **Client Hydration** - Interactive features enabled
5. **Lazy Loading** - Charts load when visible using intersection observer

```mermaid
graph TD
    A[External API] --> B[Server Component]
    B --> C[Data Processing]
    C --> D[SSR Rendering]
    D --> E[Client Hydration]
    E --> F[Interactive Charts]
    F --> G[User Interaction]
```

## 🔧 Development

### Code Style

The project uses ESLint with Next.js and TypeScript configurations:

```bash
pnpm lint          # Check code style
pnpm lint --fix    # Auto-fix issues
```

### Font Usage

Apply appropriate fonts using Tailwind classes:

```tsx
// Sans-serif for headings
<h1 className="font-sans">Title</h1>

// Serif for body text
<p className="font-serif">Description</p>

// Monospace for code/data
<span className="font-mono">123</span>
```

### Component Guidelines

- **Use shadcn/ui components** as base building blocks
- **Apply consistent styling** with Tailwind utilities
- **Implement proper TypeScript** types for all props
- **Add accessibility features** with ARIA attributes
- **Follow semantic HTML** structure

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in project settings
3. **Deploy automatically** on push to main branch

### Docker

```dockerfile
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Manual Deployment

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## 📈 SEO & Performance

### SEO Features

- ✅ **Complete metadata** - Title, description, keywords
- ✅ **Open Graph** - Social media optimization
- ✅ **Structured data** - Schema.org markup
- ✅ **Semantic HTML** - Proper heading hierarchy
- ✅ **Canonical URLs** - Duplicate content prevention

### Performance Optimizations

- ✅ **Server-side rendering** - Fast initial load
- ✅ **Lazy loading** - Charts load when visible
- ✅ **Image optimization** - Next.js automatic optimization
- ✅ **Font optimization** - Preloaded Google Fonts
- ✅ **Bundle optimization** - Turbopack bundling

### Core Web Vitals

The application is optimized for:
- **LCP** - Largest Contentful Paint < 2.5s
- **FID** - First Input Delay < 100ms
- **CLS** - Cumulative Layout Shift < 0.1

## 🤝 Contributing

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes** following the code style
4. **Test your changes** (`pnpm lint && pnpm build`)
5. **Commit your changes** (`git commit -m 'Add amazing feature'`)
6. **Push to the branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

### Guidelines

- **Follow TypeScript** best practices
- **Use semantic HTML** elements
- **Implement accessibility** features
- **Add proper tests** for new features
- **Update documentation** as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**[⬆ Back to Top](#-daily-statistics-platform)**

Made with ❤️ by the Daily Statistics Team

</div>
