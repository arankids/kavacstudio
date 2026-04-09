# AGENTS.md - KavacStudio Website

## Project Overview

This is **KavacStudio**, a React-based marketing website for a Chilean digital services company offering hosting, web development, corporate branding, AI automation, and CRM solutions. The website is built as a single-page application (SPA) with smooth scrolling sections and modern animations.

**Primary Language**: Spanish (Chile) - `es-CL`  
**Target Audience**: Businesses in Chile seeking digital services  
**Live URL**: https://kavacstudio.cl

---

## Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | React | 19.2.0 |
| Build Tool | Vite | 7.2.4 |
| Language | TypeScript | 5.9.3 |
| Styling | Tailwind CSS | 3.4.19 |
| UI Components | shadcn/ui | New York style |
| Animation | Framer Motion | 12.38.0 |
| Icons | Lucide React | 0.562.0 |
| Forms | React Hook Form + Zod | 7.70.0 / 4.3.5 |
| Charts | Recharts | 2.15.4 |
| Carousel | Embla Carousel | 8.6.0 |

---

## Project Structure

```
my-app/
├── public/                 # Static assets
│   └── logo.png           # Company logo
├── src/
│   ├── components/
│   │   ├── layout/        # Layout components
│   │   │   ├── Header.tsx # Navigation header with mobile menu
│   │   │   └── Footer.tsx # Page footer
│   │   └── ui/            # shadcn/ui components (50+ components)
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       └── ... (see full list below)
│   ├── sections/          # Page sections
│   │   ├── HeroSection.tsx      # Slider hero with 4 slides
│   │   ├── ServicesSection.tsx  # Services showcase
│   │   ├── ProductsSection.tsx  # Products grid
│   │   ├── PricingSection.tsx   # Pricing plans
│   │   └── CTABanner.tsx        # Call-to-action banner
│   ├── hooks/             # Custom React hooks
│   │   └── use-mobile.ts  # Mobile breakpoint detection
│   ├── lib/               # Utility functions
│   │   └── utils.ts       # cn() helper for Tailwind classes
│   ├── App.tsx            # Root component
│   ├── App.css            # App-specific styles
│   ├── index.css          # Global styles + Tailwind
│   └── main.tsx           # Entry point
├── index.html             # HTML template
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind theme configuration
├── postcss.config.js      # PostCSS configuration
├── eslint.config.js       # ESLint configuration
├── components.json        # shadcn/ui configuration
├── tsconfig.json          # TypeScript base config
├── tsconfig.app.json      # TypeScript app config
└── tsconfig.node.json     # TypeScript node config
```

### UI Components Available (50+)

`accordion`, `alert`, `alert-dialog`, `aspect-ratio`, `avatar`, `badge`, `breadcrumb`, `button`, `button-group`, `calendar`, `card`, `carousel`, `chart`, `checkbox`, `collapsible`, `command`, `context-menu`, `dialog`, `drawer`, `dropdown-menu`, `empty`, `field`, `form`, `hover-card`, `input`, `input-group`, `input-otp`, `item`, `kbd`, `label`, `menubar`, `navigation-menu`, `pagination`, `popover`, `progress`, `radio-group`, `resizable`, `scroll-area`, `select`, `separator`, `sheet`, `sidebar`, `skeleton`, `slider`, `sonner`, `spinner`, `switch`, `table`, `tabs`, `textarea`, `toggle`, `toggle-group`, `tooltip`

---

## Build and Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

### Build Output
- **Output Directory**: `dist/`
- **Base URL**: `./` (relative paths for deployment flexibility)
- **TypeScript**: Strict mode enabled with unused locals/parameters checks

---

## Code Style Guidelines

### TypeScript Configuration
- **Target**: ES2022
- **Strict Mode**: Enabled
- **Module**: ESNext with Bundler resolution
- **JSX**: react-jsx transform
- **Path Alias**: `@/` maps to `./src/`

### Key Linting Rules
- No unused locals or parameters
- No fallthrough cases in switch statements
- No unchecked side effect imports
- Erasable syntax only (no enums, namespaces, or parameter properties)

### Component Conventions

1. **File Naming**: PascalCase for components (e.g., `HeroSection.tsx`)
2. **Function Components**: Use regular functions, not arrow functions:
   ```tsx
   function Button({ ...props }) {
     return <button {...props} />;
   }
   ```
3. **Props Destructuring**: Destructure in function parameters
4. **Class Names**: Use `cn()` utility from `@/lib/utils` for Tailwind class merging:
   ```tsx
   import { cn } from "@/lib/utils";
   
   className={cn("base-class", className)}
   ```

### Import Patterns
```tsx
// Use path aliases
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// React imports
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Icon imports
import { Menu, X, Phone } from 'lucide-react';
```

---

## Styling Conventions

### Tailwind Configuration
- **Dark Mode**: `class` strategy (via `darkMode: ["class"]`)
- **Content**: `./index.html`, `./src/**/*.{js,ts,jsx,tsx}`
- **Plugins**: `tailwindcss-animate`

### Brand Colors (Custom CSS Variables)
```css
--brand-primary: #0b1e33;    /* Dark navy blue */
--brand-accent: #03bfcc;      /* Cyan/turquoise */
```

### Typography
- **Headings**: Space Grotesk (weights: 400, 500, 600, 700)
- **Body**: Inter (weights: 400, 500, 600)
- **Code**: JetBrains Mono (weights: 400, 500)

### Animation Classes Available
- `.animate-float` - Floating animation
- `.animate-pulse-glow` - Glowing pulse effect
- `.animate-gradient` - Gradient shift animation
- `.animate-slide-up` - Slide up entrance
- `.animate-fade-in` - Fade entrance
- `.animate-scale-in` - Scale entrance

### Custom Utility Classes
- `.text-brand` / `.bg-brand` - Primary brand color
- `.text-accent` / `.bg-accent` - Accent color
- `.glass` - Light glass morphism effect
- `.glass-dark` - Dark glass morphism effect
- `.glow-accent` - Accent glow shadow
- `.text-glow-accent` - Accent text glow

---

## Section Components

### HeroSection
- Full-width slider with 4 rotating slides
- Auto-advances every 6 seconds
- Manual navigation with dots and arrows
- Service icons bar below slider
- WhatsApp CTA integration

### ServicesSection
- Grid layout showcasing service offerings
- Animated cards with hover effects

### ProductsSection
- Product catalog display
- Uses carousel for mobile view

### PricingSection
- Pricing plan comparison
- Feature lists per tier

### CTABanner
- Call-to-action section
- Final conversion point before footer

---

## Mobile Considerations

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Menu
- Full-screen overlay at z-index 9998
- Prevents body scroll when open
- Animated navigation links
- Social media links in footer

### Hook for Mobile Detection
```tsx
import { useIsMobile } from '@/hooks/use-mobile';

const isMobile = useIsMobile(); // boolean | undefined
```

---

## External Integrations

### WhatsApp Business
- Phone: +56 9 5532 1254
- URL Pattern: `https://wa.me/56955321254`
- Used in: Header CTA button, Hero CTA, Mobile menu

### Images
- Unsplash for hero slide backgrounds
- Local `/logo.png` for brand logo

### Social Links
- Instagram: https://instagram.com/kavacstudio
- Twitter/X: Placeholder
- TikTok: Placeholder

---

## SEO & Meta

### Meta Tags (index.html)
- **Title**: KavacStudio | Tu Negocio al Siguiente Nivel Digital
- **Description**: Hosting, desarrollo web, imagen corporativa y automatización con IA en Chile.
- **Keywords**: hosting chile, desarrollo web, imagen corporativa, automatización IA, merchandising
- **Theme Color**: #0b1e33
- **Language**: es-CL

### Open Graph
- og:title: KavacStudio - Tu Negocio al Siguiente Nivel Digital
- og:description: Hosting, desarrollo web, imagen corporativa y automatización con IA.
- og:type: website
- og:url: https://kavacstudio.cl

---

## Testing

**Note**: No testing framework is currently configured. To add tests:

```bash
# Install Vitest (recommended for Vite projects)
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

---

## Deployment

The project builds to a static `dist/` folder suitable for:
- Static hosting (Netlify, Vercel, GitHub Pages)
- Traditional web servers (Apache, Nginx)
- CDN deployment

### Build Configuration
- `base: './'` in vite.config.ts allows deployment to any subdirectory
- All assets use relative paths

---

## Adding New shadcn/ui Components

To add a new shadcn/ui component:

```bash
npx shadcn add <component-name>
```

Components are installed to `src/components/ui/` and use the New York style with CSS variables.

---

## Important Notes for AI Agents

1. **Language**: All user-facing text is in Spanish (Chilean Spanish conventions)
2. **Colors**: Always use the brand colors (`#0b1e33` and `#03bfcc`) for consistency
3. **Animations**: Use Framer Motion for complex animations, CSS classes for simple ones
4. **Icons**: Use Lucide React icons exclusively
5. **Forms**: Use React Hook Form with Zod validation when adding forms
6. **Images**: Prefer Unsplash URLs for stock photos, local assets for brand-specific images
7. **Responsive**: Design mobile-first, test at all breakpoints
8. **Accessibility**: Components use Radix UI primitives with built-in accessibility
