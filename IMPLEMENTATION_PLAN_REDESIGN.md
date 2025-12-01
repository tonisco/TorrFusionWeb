# Website Redesign Implementation Plan

## Goal

Overhaul the TorrFusion website to achieve a "premium", "state-of-the-art" look. The current design is too basic. The new design will focus on:

- **Motion**: Smooth animations using `framer-motion`.
- **Typography**: Modern, crisp fonts (Outfit/Inter).
- **Visual Depth**: Glassmorphism, mesh gradients, and 3D-style elements.
- **Layout**: Bento-grid style features, split-screen hero, and interactive elements.

## User Review Required

> [!IMPORTANT]
> I will be installing `framer-motion`, `clsx`, and `tailwind-merge`.
> I will be replacing the entire content of `page.tsx` and `globals.css`.

## Proposed Changes

### 1. Dependencies

- Install `framer-motion` for complex animations.
- Install `clsx` and `tailwind-merge` for dynamic class handling.

### 2. Typography & Theme

- **File**: `src/app/layout.tsx`
- **Action**: Configure `Outfit` (primary) and `Inter` (body) fonts from `next/font/google`.
- **File**: `src/app/globals.css`
- **Action**: Add complex mesh gradients, custom scrollbars, and refined color variables.

### 3. Components Redesign

#### Navbar (`src/components/Navbar.tsx`)

- **New**: Create a dedicated component.
- **Design**: Floating glass pill on scroll, blur effect, animated hover states for links.

#### Hero Section (`src/components/Hero.tsx`)

- **New**: Create a dedicated component.
- **Design**:
  - Left: Large animated text (staggered fade-in).
  - Right: A CSS-only or SVG-based "Phone Mockup" showing the app interface (using the `generate_image` tool if needed, but CSS is preferred for performance).
  - Background: Animated glowing orbs.

#### Features Section (`src/components/Features.tsx`)

- **New**: Create a dedicated component.
- **Design**: "Bento Grid" layout. Cards of different sizes.
  - Hover effects: Glow borders, scale up, internal movement.

#### Footer (`src/components/Footer.tsx`)

- **New**: Create a dedicated component.
- **Design**: Large footer with "Download" CTA repeated, social links, and legal links.

### 4. Page Assembly

- **File**: `src/app/page.tsx`
- **Action**: Import and assemble the new components.

## Verification Plan

- **Visual Check**: Ensure animations are smooth (60fps).
- **Responsiveness**: Check mobile view (hamburger menu for navbar, stacked layout for hero).
- **Build**: Run `pnpm build` to ensure no type errors.
