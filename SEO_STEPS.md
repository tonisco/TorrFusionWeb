# 🚀 How to Make TorrFusion Appear on Google (SEO Guide)

This guide will help you get your website indexed by search engines like Google and Bing so it appears on the first page of search results.

## 1. Deploy Your Website

Before you can be indexed, your site must be live.

- **Vercel (Recommended):** Easiest for Next.js.
  1. Go to [vercel.com](https://vercel.com) and sign up.
  2. Import your GitHub repository.
  3. Deploy! It will give you a domain (e.g., `torr-fusion.vercel.app`).
  4. (Optional) Buy a custom domain (e.g., `torrfusion.com`) and connect it.

## 2. Google Search Console (Crucial Step)

This tells Google your site exists.

1. Go to [Google Search Console](https://search.google.com/search-console).
2. Click **Start Now** and sign in.
3. **Add Property**:
   - Enter your domain (e.g., `https://torrfusion.com`).
4. **Verify Ownership**: Follow the steps (usually adding a DNS record or uploading a file).
5. **Submit Sitemap**:
   - Go to **Sitemaps** in the sidebar.
   - Enter `sitemap.xml` and click **Submit**.
   - This tells Google exactly what pages to index.

## 3. Bing Webmaster Tools

Don't forget Bing (and Yahoo).

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Sign in and import your site from Google Search Console (easiest method).
3. Verify your sitemap is submitted there too.

## 4. Optimize Content (On-Page SEO)

I have already set up the technical SEO, but you can improve it:

- **Keywords**: Ensure words like "Torrent Downloader", "Android", "iOS", "Free" appear naturally in your text.
- **Backlinks**: This is the #1 factor for ranking high.
  - Post your site on **Reddit** (r/androidapps, r/torrents).
  - Submit to **Product Hunt**.
  - Create a **YouTube video** demonstrating the app and link the site in the description.
  - Share on **Twitter/X** and **Facebook**.

## 5. Performance (Core Web Vitals)

Google ranks fast sites higher.

- Your site is built with **Next.js**, which is extremely fast by default.
- I've used optimized fonts and minimal JavaScript.
- Test your score at [PageSpeed Insights](https://pagespeed.web.dev/).

## 6. Social Media Cards (Open Graph)

When you share your link on WhatsApp, Discord, or Twitter, it should look good.

- I have added the code for this in `layout.tsx`.
- **Action**: Replace `public/og-image.jpg` with a real screenshot or banner of your app (1200x630 pixels).

## Checklist

- [ ] Deploy to Vercel/Netlify
- [ ] Verify on Google Search Console
- [ ] Submit `sitemap.xml`
- [ ] Create social media posts (Backlinks)
- [ ] Upload `og-image.jpg` to `public/` folder
