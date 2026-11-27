# EuroLivestock Products website – review, fixes & suggestions

_Review date: 27 Nov 2026 · Site: https://eurolivestockproducts.com_

This file lists what was changed in this pass, and what is still open for the client or the next round of work.
(`.htaccess` blocks public access to `*.md` files, so this file is not served on the live site.)

---

## 1. Bugs fixed

| # | Problem | Fix | Files |
|---|---------|-----|-------|
| 1 | **Contact/quote form never sent the message.** The `<textarea>` had no `name`, so Web3Forms only got name/email/phone. | Added `name="message"` (now required). Mobile is `type="tel"`, with autocomplete on the fields. | index.html, contact.html |
| 2 | **JavaScript crashed** on About, Products and Services (`form` was null, so `form.querySelector` threw an error). Lighthouse marks this down under Best Practices. | The form script only runs when the form exists. | js/main.js |
| 3 | The YouTube API script loaded on every page, but the video is commented out. | Removed. | js/main.js |
| 4 | Unclosed heading: `Hatchery<h4>` broke the HTML in the portfolio. | Fixed. | index.html |
| 5 | `>20` written as raw HTML. | Changed to "20+". | index.html, about.html |
| 6 | Portfolio "link" buttons had `href=""`, so clicking them reloaded the page. | Removed. The eye/lightbox buttons remain. | index.html |
| 7 | Staff photo: the thumbnail showed the new photo but the lightbox opened the old one. | Both now use `eurolivestock_new_staff.jpg`. | index.html |
| 8 | `day-old-chicks.Jpg` had an uppercase extension, which can break on Linux hosting. | Renamed to `.jpg`. | img/poultry, index.html, services.html |
| 9 | Breadcrumb "Home" linked to `#` on Products and Services. | Now links to the home page. | products.html, services.html |
| 10 | `target="blank"` (typo), and no `rel="noopener"` on external links. | Fixed on every page. | all pages |
| 11 | Mixed Font Awesome versions (7.0.1 on home, 5.10 elsewhere). `fa-pump-soap` and other icons were missing on some pages. | Font Awesome 6.5.2 on every page. The footer link arrow font name is updated. | all pages, css/style.css |
| 12 | Opening hours differed: Mon–Sat on home, Mon–Fri elsewhere. | Mon–Sat everywhere, taken from the most recently edited page. **Client to confirm (see §6).** | all pages |
| 13 | 404 page was still the "Gardener" template (fake New York address, example.com email). | Rebuilt with the site's branding. Root-relative paths so it works at any URL. `ErrorDocument 404` set. | 404.html, .htaccess |
| 14 | The About page had no page header, and its first heading was in a section body. | Added an "About Us" header with breadcrumb, matching the other pages. | about.html |
| 15 | `alert()` popups on form submit. | Replaced with an inline success/error message that screen readers announce (`aria-live`). | js/main.js, index.html, contact.html |
| 16 | Generic carousel ID `carouselExample`. | Renamed to `productCarousel` / `servicesCarousel`. The single-image home "carousel" no longer auto-rides. | products.html, services.html, index.html |

## 2. SEO improvements

- **Unique titles and meta descriptions** on every page. Products and Services had the same title as the home page. Removed `meta keywords` (Google ignores it).
- **Canonical URLs** on every page. The home page is `https://eurolivestockproducts.com/`.
- **Open Graph and Twitter Card tags** on every page, so links shared on WhatsApp, Facebook and LinkedIn show a title, description and image.
- **One `<h1>` per page**, with headings in order (h1 → h2 → h3). The home page used to have four `h1`s. The hero text is now the `h1`: "Farm Cleaning & Disinfection — Leave It to Us". The navbar brand is no longer a heading.
- **Descriptive `alt` text** on every content image (it was `"Image"`, `"..."` or empty). Decorative icons use `alt=""`.
- **Structured data (JSON-LD)**:
  - Home: `LocalBusiness` with address, map coordinates, 3 country phone numbers, email, opening hours and countries served, plus `WebSite`.
  - Contact: `ContactPage` + `LocalBusiness`.
  - Services: `ItemList` of `Service`.
  - All inner pages: `BreadcrumbList`.
- **robots.txt** and **sitemap.xml** are new.
- **Price-list PDFs are now linked** from the Products page (KE / UG / TZ). Before, they were on the server but nothing linked to them.
- Added intro paragraphs to Products and Services (both were very thin on text).
- `.htaccess` now 301-redirects `http://` → `https://`, `www.` → the bare domain, `/index.html` → `/`, and the deleted template pages → home.

## 3. Performance (PageSpeed / Core Web Vitals)

- **Images**: added WebP versions, resized to display size. JPG stays as a fallback via `<picture>`.

  | Image | Before | After (WebP) |
  |-------|--------|--------------|
  | chicken-farm | 1058 KB | 24 KB |
  | eurolivestock_new_staff | 480 KB | 133 KB |
  | chicken-farm-with-yellow-red-cap | 416 KB | 51 KB |
  | 5 product photos | 127–324 KB each | 22–39 KB each |
  | processing plant / layers / hatchery / chicks | 48–201 KB | 21–86 KB |
  | logo | 25 KB | 2 KB |

- Every `<img>` now has `width`/`height` (prevents layout shift, CLS). Images below the fold use `loading="lazy"`. The hero image is preloaded with `fetchpriority="high"` (LCP).
- **Removed the full-screen loading spinner.** It hid the whole page until JavaScript ran, which badly hurt First/Largest Contentful Paint.
- Removed `wow` fade-in from the hero, so the LCP element is visible right away.
- **Scripts** are all `defer`red. Removed unused libraries: Owl Carousel (JS and CSS), CounterUp, Waypoints, Easing, Bootstrap Icons. Isotope, Lightbox and Parallax now load only on the home page.
- jQuery 3.4.1 → **3.7.1** (3.4.1 has known security issues that Lighthouse flags). Bootstrap JS 5.0.0 → 5.0.2.
- Google Maps iframe: `loading="lazy"` and a `title`.
- Deleted 4 unused large images from the repo (`poultry-farm.jpg` 4.6 MB, `436.jpg`, `501.jpg`, `503.jpg`).
- `.htaccess`: gzip compression, long browser caching for images/CSS/JS, `Options -Indexes`.

## 4. Accessibility & best practices

- **Colour contrast**: the brand green `#348E38` was 4.1:1 on white, below the WCAG AA minimum of 4.5:1. It is now `#2E7D32` (5.1:1), changed in `style.css` and `bootstrap.min.css`. The change is barely visible but passes the Lighthouse check.
- `aria-label` on icon-only links (call, WhatsApp, back-to-top) and on the mobile menu button. `aria-current="page"` on the active nav link.
- Fixed the breadcrumb `aria-label` (it had CSS class names inside it).
- Footer is now a `<footer>` landmark.
- Security headers in `.htaccess`: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS.
- Form spam protection: added the Web3Forms `botcheck` honeypot field.

## 5. Cleanup

- Deleted leftover template pages: `feature.html`, `project.html`, `quote.html`, `team.html`, `testimonial.html`, `index2.html`. They are 301-redirected to home.
- Removed the Facebook / Twitter / Instagram / LinkedIn icons that linked to `#`. The top bar now shows the email address instead. The empty "Our Socials" footer column is gone.
- Added `.gitignore` for `backup`, `*.zip`, `eurolivestock/`, `test/`, `cgi-bin/`, `.well-known/`.
- `.htaccess` blocks web access to `backup`, `eurolivestock/`, `test/`, `scss/`, and `.zip` / `.bak` / `.sql` / `.log` / `.md` files.

---

## 6. Open items for the client / next steps

**Needs a decision or information**
1. **Opening hours**: confirm Mon–Sat or Mon–Fri. Update the top bar on all 5 pages and `openingHoursSpecification` in index.html and contact.html.
2. **Social media**: send the real Facebook / LinkedIn / Instagram URLs. We'll add the icons back and list them under `sameAs` in the JSON-LD (this helps Google's knowledge panel).
3. **Product names in alt text**: check that the product descriptions are accurate (e.g. "Electrovite electrolytes and vitamins", "Hydrosan cleaning and disinfection liquid").

**After deploying**
4. Run **PageSpeed Insights** on each live URL (mobile and desktop) and record the scores here.
5. **Google Search Console**: verify the domain, submit `https://eurolivestockproducts.com/sitemap.xml`, and request indexing of the 5 pages. Use the "Removals" tool for the old template pages if they still show in results.
6. **Google Business Profile**: claim or verify "Eurolivestock Products Ltd" at the Mlolongo address, with the same name, address and phone as the website. This is the biggest local-SEO win for searches like "farm disinfectants Nairobi".
7. Check `.htaccess` on the server: `curl -I http://www.eurolivestockproducts.com/` should return a single 301 to `https://eurolivestockproducts.com/`. Also confirm `/backup` and `/eurolivestock.zip` return 403.
8. **Do not upload** `backup` (563 MB), `eurolivestock.zip` or the `eurolivestock/` folder to `public_html`. If they are already on the server, delete them there. Anyone who guesses the URL can download a site backup.
9. In the Web3Forms dashboard, restrict the access key to `eurolivestockproducts.com` and consider turning on hCaptcha.

**Content & growth (long-term SEO)**
10. **One page per product** (Hydrosan, Pharmguard, Biogen, Electrovite, Paragon Plus, Triconozol…). Include a description, uses, dilution rates, pack sizes, a datasheet/MSDS download and `Product` schema. This is the single biggest SEO opportunity: people search for product names.
11. **FAQ / knowledge section**: e.g. "How to disinfect a poultry house between flocks", "Biosecurity checklist for layer farms", "Hatchery fumigation guide". Add `FAQPage` schema.
12. **Testimonials / client logos** with permission. They build trust and can carry `Review` markup.
13. **Country pages or sections** for Uganda and Tanzania (local contacts, delivery info), to rank in those countries.
14. Add **analytics**: Google Analytics 4, or a lighter option such as Plausible. Track WhatsApp clicks, phone clicks and form submissions as conversions.
15. ~~Favicon set~~ Done: the favicon is rebuilt from the logo with a transparent background (`favicon.ico` 16/32/48, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`). Optional: add a `site.webmanifest` that uses `icon-192.png`.
16. Replace the low-resolution hero image (`poultry-farm-two.jpg`, 1073 px wide) with a sharper 1600–1920 px photo saved as WebP under ~150 KB.
17. Unused small images can be removed later: `euro-staff.jpg`, `eurolivestock-staff.jpg`, `staff-picture-one.jpeg`, `poultry-farm-services.png`, `disinfect-hydrosan-har-surface.jpg`, `euro-products.png`, `products/pharmacide.jpeg`, `products/triconzole.jpeg`, `poultry/close-up-chicken-pen.jpg`. They could also be used on future product pages.
18. Optional: self-host fonts and Font Awesome (or swap Font Awesome for inline SVG icons) to drop 2 third-party origins and ~100 KB of CSS. Expect another few PageSpeed points on mobile.

---

## 7. How to verify locally

```bash
python -m http.server 8000      # then open http://localhost:8000
```
- Click through all pages and check that the DevTools console has no errors and the Network tab shows no 404s.
- Send a test message through the contact form and confirm the email includes the message text.
- Run Chrome DevTools → Lighthouse (Mobile) on each page.
- Paste each page into https://validator.schema.org and https://validator.w3.org/nu/.
