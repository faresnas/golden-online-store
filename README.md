# Golden Online Store — "גולדן עד הבית"

**Live site:** [golden1964.co.il](https://golden1964.co.il)

An e-commerce store for **Golden**, a family-owned cleaning-products factory founded in 1964 in the Reina industrial area (northern Israel).
I designed, built and launched the store end to end: from branding and product catalog to shipping logic, SEO and analytics.

The store runs on **iStores** (an Israeli SaaS e-commerce platform). The platform's default theme was replaced with a fully custom
theme written in **vanilla JavaScript and CSS**, injected through the platform's custom-code editors.

---

## Screenshots

**Homepage**

![Golden store homepage](screenshots/homepage.png)

**Best-selling products**

![Product cards](screenshots/products.png)

---

## What I built

### Custom theme & UX
- Full red/white brand theme: custom header with a top info bar, SVG logo, navigation, footer and product cards
- **Animated hero banner** — six product bottles on a "shelf", staggered entrance animations, rising bubbles, `prefers-reduced-motion` support
- **Category carousel** on the home page with arrow navigation (RTL-aware scrolling)
- Product cards that always show the full product image and full product name, on desktop and mobile
- Anti-flash loading: the page stays hidden until the custom theme is applied, so visitors never see the old theme

### Product pages
- **Unit price** ("₪5.55 per liter") calculated from the product name or a size table, for liters, ml, kg and grams
- **Estimated product weight** shown on every product page
- Safety disclaimer appended to every product description

### Checkout logic
- **Shipping weight limit:** the cart weight is estimated from each product's volume; home delivery is blocked above 20 kg
  (a live progress bar and a warning are shown), while factory pickup stays unlimited
- Shipping methods: free factory pickup, flat-rate home delivery

### Compliance & trust
- Store-specific terms of service section, business details and postal address in the footer
- Custom **cookie-consent bar** (built instead of a paid add-on), with a mobile layout that moves the WhatsApp button out of the way
- All phone links converted to **WhatsApp** chat links (business preference: messages only)
- First-purchase coupon popup (shown once per visitor)

### Catalog & content
- 52 products: names, prices, categories, bundles ("savings packs")
- Rewritten **SEO descriptions for all 52 products**, with internal links between related products
- New product labels for two 18-liter products (canvas image processing in the browser)

### Analytics & search
- **Google Analytics 4** (connected for free through the theme's head code)
- **Google Search Console**: domain verification, sitemap submission, linked to GA4
- Custom domain `golden1964.co.il`, favicon and app icons

---

## Repository structure

```
head.html          Tags injected into <head>: site verification, favicon, Google Analytics 4
golden-theme.js    The custom theme and all store logic (vanilla JS, no dependencies)
golden-theme.css   The custom theme styles
screenshots/       Screenshots of the live store
```

## Tech
`JavaScript (ES5/ES6, vanilla DOM)` · `CSS3 (animations, flexbox, grid, RTL)` · `HTML` · `Google Analytics 4` · `Google Search Console` · `SEO` · `iStores e-commerce platform`

## About me
**Fares Ali Naser** — Information Systems Engineering student at Braude College of Engineering, Karmiel · [GitHub profile](https://github.com/faresnas)

---

## בעברית

חנות אונליין למפעל המשפחתי **גולדן** (מוצרי ניקיון מאז 1964, אזור התעשייה ריינה).
עיצבתי, בניתי והשקתי את החנות מקצה לקצה: עיצוב ומיתוג, קטלוג של 52 מוצרים, מחיר לליטר, הגבלת משקל במשלוח,
פס עוגיות, תקנון, קידום אתרים (SEO), Google Analytics ו-Search Console.
כל העיצוב והלוגיקה נכתבו ב-JavaScript ו-CSS נקיים, מעל פלטפורמת iStores.
