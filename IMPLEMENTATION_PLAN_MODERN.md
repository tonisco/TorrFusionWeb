# Website Modernization Implementation Plan

## Goal

Transform the website into a modern, image-rich experience with:

- Official App Store and Google Play download badges
- Real app screenshots showcasing features
- Light/Dark mode toggle
- Contemporary design inspired by Apple, Linear, and modern SaaS sites
- Enhanced typography and gradients

## User Review Required

> [!IMPORTANT]
> I will be adding `next-themes` for theme switching.
> I will be replacing the Hero section with a more visual, screenshot-focused design.
> I will be adding a new Screenshots showcase section.

## Proposed Changes

### 1. Theme System

- **Install**: `next-themes` package
- **Files**:
  - `src/components/ThemeProvider.tsx` - Wrap app with theme provider
  - `src/components/ThemeToggle.tsx` - Dark/Light mode toggle button
  - Update `src/app/layout.tsx` - Integrate theme provider
  - Update `src/app/globals.css` - Add light mode color variables

### 2. Assets & Images

- **Generated Screenshots**: 3 app screenshots (search, downloads, player)
- **Store Badges**: Use official SVG badges from Apple and Google
- **Files**:
  - Save screenshots to `public/screenshots/`
  - Add badge SVGs to `public/badges/`

### 3. Enhanced Hero Section

- **Design**: Screenshot carousel with animated transitions
- **Download Buttons**: Replace custom buttons with official store badges
- **Background**: Animated gradient mesh with blur effects
- **File**: `src/components/Hero.tsx`

### 4. New Screenshots Section

- **Design**: Grid showcasing all 3 app screenshots with captions
- **Animation**: Scroll-triggered reveal animations
- **File**: `src/components/Screenshots.tsx`

### 5. Design Enhancements

- **Typography**: Add `DM Sans` or `Plus Jakarta Sans` font
- **Colors**: Richer gradients, better light mode palette
- **Spacing**: More breathing room, larger sections
- **File**: `src/app/globals.css`

## Verification Plan

### Automated Tests

1. **Build Test**: Run `pnpm build` to verify no TypeScript errors
2. **Theme Test**: Verify light/dark mode toggle works in browser

### Manual Verification

1. **Visual Check**:
   - Open `http://localhost:3000`
   - Toggle between light and dark modes
   - Verify screenshots are displayed correctly
   - Check store badges are visible
2. **Responsive Check**: Test on mobile, tablet, desktop viewports
3. **Performance**: Ensure animations are smooth (60fps)
