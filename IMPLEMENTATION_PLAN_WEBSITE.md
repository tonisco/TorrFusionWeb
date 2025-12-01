# TorrFusion Website Implementation Plan

## Goal

Create a premium, high-performance landing page for TorrFusion to drive app downloads. The site must be SEO-optimized and visually stunning, matching the app's "TorrSE" aesthetic (Blue #2196F3, Green #4CAF50).

## User Review Required

> [!IMPORTANT]
> I will use the existing `src/app/page.tsx` and `src/app/layout.tsx`. I will replace the default Next.js boilerplate.

## Proposed Changes

### 1. Design System & Global Styles

- **File**: `src/app/globals.css`
- **Changes**:
  - Define CSS variables for Primary (#2196F3), Accent (#4CAF50), and Dark Backgrounds.
  - Add utility classes for Glassmorphism (backdrop-filter, semi-transparent backgrounds).
  - Reset defaults to a dark theme.

### 2. Landing Page Components

- **File**: `src/app/page.tsx`
- **Changes**:
  - **Hero Section**: Large title "TorrFusion", tagline, and two prominent "Download" buttons (Google Play, App Store).
  - **Features Section**: 3-column grid highlighting "Universal Search", "Fast Downloads", and "Built-in Player".
  - **Visuals**: Use CSS-based mockups or placeholders for app screenshots.
  - **Footer**: Copyright and links.

### 3. SEO Optimization

- **File**: `src/app/layout.tsx`
- **Changes**:
  - Add `metadata` export with:
    - Title: "TorrFusion - The Ultimate Torrent Search & Downloader"
    - Description: "Search multiple sources, download fast, and play instantly. The all-in-one torrent solution for Android and iOS."
    - Keywords: "torrent, downloader, search engine, android, ios, mobile"
    - Open Graph tags for social sharing.
- **File**: `src/app/sitemap.ts` (New)
  - Generate sitemap.xml.
- **File**: `src/app/robots.ts` (New)
  - Generate robots.txt.

### 4. SEO Guide

- **File**: `SEO_STEPS.md` (New)
  - Detailed guide on submitting the site to Google Search Console and Bing Webmaster Tools.
  - Tips for backlinking and keyword optimization.

## Verification Plan

### Automated Tests

- Run `pnpm build` to ensure no build errors.
- Run `pnpm lint` to check code quality.

### Manual Verification

- Open `http://localhost:3000` to verify the design.
- Check "View Source" to verify meta tags.
- Verify `sitemap.xml` and `robots.txt` are accessible.
