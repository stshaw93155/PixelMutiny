# PixelMutiny Website Correction & Agency Makeover Specification

**Target Site:** `https://pixelmutiny.vercel.app/`  
**Reference Benchmark:** `https://www.routadigital.in/` (outcome-driven, enterprise-grade agency positioning and clean visual rhythm)  
**Primary Goal:** Fix all UI, contrast, copy, and trust defects, eliminate one-off service clutter, and restructure the site around a predictable monthly recurring cashflow model.

---

## 1. Critical Visual, UI & Layout Bug Fixes (Fix Immediately)

### Remove Gimmicky / Distracting Elements
- [ ] **Hero Figma Canvas:** Remove the simulated Figma workspace, fake collaborator cursors (`Developer`, `Client`, `Creative Director`, `UI Designer`, `UX Designer`, `Project Manager`), chat bubbles, and `Studio Mode: Active` toggle.
- [ ] **Navbar Audio Toggle:** Remove the `Enable audio` button from the top navigation bar.
- [ ] **Floating AI Widget:** Remove or disable `Mutiny AI Studio Assistant` in the bottom-right corner unless it reliably qualifies and books strategy calls.
- [ ] **Yellow Highlight Boxes:** Remove yellow background highlight spans (`ambitious`, `lives and breathes the web.`, `The details`, `Built different.`) that currently collide with adjacent lines of text on `/`, `/services`, and `/about`.
- [ ] **Clipped Edge Circle:** Remove the floating circular UI element that is persistently half-clipped off the right edge of the viewport across all pages.
- [ ] **Broken Ticker Marquees:** Remove the marquee strips or replace the missing `✦` glyph (currently rendering as `▯` tofu boxes) with a standard bullet (`•`) in the primary webfont.

### Fix Contrast, Spacing & Truncation Bugs
- [ ] **Invisible Footer (Critical):** Force a dark background on the shared footer (`bg-[#0B0F19] text-slate-200`) so white text (`Strategy-Led Experiences`, links, `HEAD OFFICE`, `DIRECT INQUIRIES`, `STUDIO HOURS`, `PIXELMUTINY` wordmark, copyright, `Privacy Policy`, `Terms of Use`) is legible.
- [ ] **Dark-on-Dark Text:** Fix near-invisible dark text over dark backgrounds on:
  - Preloader/boot screen (`PixelMutiny DigiMedia` logo and `PIXELMUTINY` heading).
  - Homepage "From Zero to One" dark blue card (`PixelMutiny DigiMedia Private Limited`).
  - Homepage Veyra Legal portfolio card (dark gray title over dark image gradient).
- [ ] **Sticky Header Content Overlap:** Set a fixed header height (`72px`) and add `pt-[96px]` (top padding) to the hero/top wrapper of every subpage (`/services`, `/works`, `/about`, `/contact`, `/privacy-policy`, `/terms-of-use`) so top eyebrow text and `RETURN HOME` buttons are never cut off.
- [ ] **Truncated `/works` Titles & Overlapping Badges:** Remove tight container widths so titles (`Avenor`, `FlowTask`, `Veyra Legal`, `Krono Pay`) never clip to `Ave...` or `K...`. Apply `inline-flex flex-wrap gap-2` to badges so `CONCEPT` never overlaps `GRAPHICS` on the 8th card.
- [ ] **Broken Buttons & Controls:**
  - `/about`: Fix `VIEW WORK` button styling (`px-6 py-3 rounded-full whitespace-nowrap`) so it does not squish into a tight circle.
  - `/works/avenor` & `/works/morrow-house`: Remove duplicate back arrow (`← ← ALL WORK` → `← All Work`) and fix the truncated floating pill (`W.`).
  - Footer email input: Shorten placeholder text or widen the input so `Enter work email for sprint availabili` does not clip mid-word.
  - Footer `GLOBAL SPRINT HUBS` card: Fix line wrapping or remove the card entirely in the new 4-column footer.

---

## 2. Trust Leaks, Broken Links & Data Consistency Fixes

- [ ] **Placeholder Company ID:** Replace `CIN: U74999DL2025PTC000000` with your verified corporate CIN, or remove the CIN field completely until registered.
- [ ] **Generic External Links:** Replace or remove all dead/generic links:
  - `X (TWITTER)` (`https://twitter.com`) → link to real handle or remove.
  - `INSTAGRAM` (`https://instagram.com`) → link to real handle or remove.
  - `BEHANCE` (`https://behance.net`) → link to real handle or remove.
  - `Studio Location` (`https://maps.google.com`) → link to verified Google Maps listing or remove.
  - `LINKEDIN` (`https://www.linkedin.com/in/gfxsumit/`) → keep only in the Founder section; link the agency footer icon to the PixelMutiny LinkedIn Company Page.
- [ ] **Single Verified Address & Hours:** Reconcile the conflict between the footer (`Outer Ring Road, New Delhi 110001`, `Mon – Fri`) and `/about`, `/contact`, and legal pages (`DLF Cyber Hub Design Lab, Phase 2, Sector 24, Gurugram — NCR 122002`, `Mon – Sat`). Pick **one** accurate address and **one** set of hours site-wide.
- [ ] **Domain Consistency:** Connect a custom domain (`pixelmutiny.com` or `pixelmutiny.in`) instead of serving live traffic on `pixelmutiny.vercel.app`, and ensure `/privacy-policy` and `/terms-of-use` match the live domain.
- [ ] **Portfolio & Metric Honesty:**
  - Fix Morrow House description in the footer: change `(Architecture)` to `Home Fragrance & Ceramics E-Commerce`.
  - Fix Veloce AI description in the footer: align with `/works` (`Autonomous Workflow UI — Concept Lab`), while keeping `Maison Aura` as `3D Spatial Web Experience — Concept Lab`.
  - Separate `Client Projects (04)` from `Concept Labs (04)` on `/works` and `/about`. Do not list concept builds under a `CLIENT` column with conversion KPIs (`+168% ACTIVATION`, `4.9% CONV. RATE`).
  - Remove the unverified `"ECOMMERCE SITE OF THE YEAR"` badge on `/works/morrow-house` unless you cite the real awarding organization and year.
- [ ] **Copy, Numbering & Template Cleanup:**
  - Delete stray `<h2>CASE STUDY // ARCHIVE</h2>` from `/privacy-policy`.
  - Fix section numbering mismatches on `/services` (`JUMP TO` `01–08` vs. headers `02–09`) and `/about` (`01 → 05 → 07`).
  - Standardize spelling to American English (`optimize`, `color`, `organize`) across all pages.
  - Fix `"INDIA STANDARD (IST)"` on `/contact` → `"India Standard Time (IST)"`.
- [ ] **SEO & Accessibility:**
  - Use strictly **one `<h1>` per page** (hero headline only). Change the footer `PIXELMUTINY` wordmark from `<h1>` to `<span>` or `<a>`.
  - Ensure `<h2>` never precedes `<h1>` in the DOM.
  - Add descriptive visible text or `aria-label` attributes to the footer logo link and all 8 portfolio card links on `/works`.

---

## 3. Global Design System (Professional Agency Standard)

| Token | Value | Usage |
| :--- | :--- | :--- |
| Light Surface | `#FFFFFF` / `#F8FAFC` | Primary page sections and alternating bands |
| Dark Surface | `#0B0F19` | Final CTA banner, dark contrast accents, and footer |
| Primary Text (Light) | `#0F172A` | Headings and primary copy on light backgrounds |
| Muted Text (Light) | `#475569` | Secondary copy, captions, and metadata |
| Primary Text (Dark) | `#FFFFFF` | Headings on dark backgrounds |
| Muted Text (Dark) | `#94A3B8` | Body copy and footer links on dark backgrounds |
| Primary Accent | `#2563EB` (or `#E11D48`) | Primary buttons, active borders, and focus states (pick one) |
| Typography | `Plus Jakarta Sans` or `Inter` | Unified geometric sans for all headings and body text |
| Header Height | `72px` (`backdrop-blur-md`) | Sticky single-row navigation with `border-b border-slate-200` |

---

## 4. Narrowed Service & Monthly Cashflow Architecture

### Core Positioning Statement
> **High-converting Next.js websites and automated lead systems—launched fast and grown every month.**

### What to Cut / Fold
- Remove the fragmented 4-pillar homepage pricing (`₹14,999`, `₹17,999`, `₹19,999`, `₹24,999`), duplicate `Brand & Growth` cards, 3 website tiers, 3 bundles, and 8-item add-on catalog.
- Fold standalone **Brand Identity** and **Content Production** into private upsells for existing clients.
- Keep the `₹24,999` single landing page only as an unadvertised downsell during sales calls.

### Step 1: One-Time Gateway Sprints (Feeders into Retainers)

| Sprint | Price (Excl. GST) | Timeline | Scope |
| :--- | :--- | :--- | :--- |
| **Conversion Website Sprint** | ₹49,999 | 12–15 days | Custom Next.js site (up to 5 pages), mobile-first UI, technical SEO, analytics, and launch support. |
| **Website + Lead System Sprint** | ₹89,999 | 3–4 weeks | Everything above + CRM/WhatsApp lead capture, booking calendar integration, and automated email follow-ups. |

*Incentive Rule: Offer 10–15% off a Setup Sprint only when paired with a 3-month upfront retainer commitment.*

### Step 2: Core Monthly Retainers (Predictable Recurring Cashflow)

| Monthly Plan | Price / Month (Excl. GST) | Target Client | Capped Monthly Scope |
| :--- | :--- | :--- | :--- |
| **Site Care & Ops** | ₹14,999 | Every launched client | Vercel/uptime monitoring, security & dependency updates, speed/SEO health checks, up to 3 hrs/mo edits, monthly analytics snapshot. |
| **Growth & Lead Engine** *(Core Offer)* | ₹39,999 | Service businesses & startups needing leads | Everything in Site Care + 1 new landing page or funnel test/mo, CRM/WhatsApp automation upkeep, 4–6 ad/social creatives/mo, monthly 30-min conversion review call. |
| **Product & Web Partner** *(Anchor)* | ₹74,999 | Funded startups & agencies | Async UI/UX design + Next.js/React dev queue (1 active task at a time, 48-hr updates), ongoing CRO experiments, priority Slack/WhatsApp channel. |

### Billing & Retention Rules
- **Minimum Term:** 3-month initial commitment on Growth & Partner plans; rolling monthly with 30-day notice thereafter.
- **Auto-Debit:** Billed upfront on the 1st of each month via Razorpay Subscriptions / UPI Autopay (INR) or Stripe (USD).
- **No Hour Rollover:** Unused monthly capacity does not roll over, protecting delivery velocity and margins.

### Baseline MRR Projection (10 Active Retainer Clients)
- 5 × Site Care & Ops (`₹14,999`) = `₹74,995`
- 3 × Growth & Lead Engine (`₹39,999`) = `₹1,19,997`
- 2 × Product & Web Partner (`₹74,999`) = `₹1,49,998`
- **Recurring Base:** **`₹3,44,990 / month`** (excl. GST), before any new one-time Setup Sprints closed that month.

---

## 5. Exact Page-by-Page Copy & Structure Draft

### Global Navigation
- **Logo:** `PixelMutiny` (`/`)
- **Links:** `Services` (`/services`) · `Retainers` (`/services#retainers`) · `Work` (`/works`) · `About` (`/about`)
- **Primary CTA:** `Book a Strategy Call` (`/contact`)

### Global Footer (`bg-[#0B0F19]`)
- **Column 1 (Brand):** **PixelMutiny DigiMedia** — *High-converting Next.js websites, automated lead systems, and monthly growth retainers for ambitious brands.* `hello@pixelmutiny.com` | WhatsApp: `+91 93155 80036`
- **Column 2 (Services):** Conversion Website Sprint (`/services#sprints`) · Website + Lead System (`/services#sprints`) · Site Care & Ops (`/services#retainers`) · Growth & Lead Engine (`/services#retainers`) · Product & Web Partner (`/services#retainers`)
- **Column 3 (Agency):** About Us (`/about`) · Selected Work (`/works`) · Process (`/#process`) · Contact (`/contact`)
- **Column 4 (Legal & HQ):** Privacy Policy (`/privacy-policy`) · Terms of Use (`/terms-of-use`) · `[Single Verified Office Address]` · `[Single Verified Studio Hours]`
- **Bottom Bar:** `© 2026 PixelMutiny DigiMedia Private Limited. All rights reserved.` | `Back to Top ↑`

---

### Homepage (`/`)

#### Section 1: Hero
- **Eyebrow:** `WEB ENGINEERING • LEAD AUTOMATION • GROWTH RETAINERS`
- **H1:** `We build high-converting websites and lead systems that scale your revenue every month.`
- **Subheadline:** `From high-speed Next.js launches to ongoing conversion optimization and automation—we partner with startups and service businesses as an extension of their team.`
- **Primary CTA:** `View Monthly Plans` (`/services#retainers`)
- **Secondary CTA:** `Book a Free Discovery Call →` (`/contact`)
- **Visual:** Clean browser mockup of a real client build (`Avenor` or `Veyra Legal`) with one subtle metric badge (`+185% Fulfillment Velocity` or `Sub-1s Load Time`).

#### Section 2: Trust & Tech Strip
- **Label:** `TRUSTED TECH & DELIVERY STACK` *(Switch to `TRUSTED BY` only after adding 5+ verified client logos.)*
- **Monochrome Logos:** `Next.js` · `React` · `Tailwind CSS` · `Supabase` · `Vercel` · `Razorpay` · `Stripe`

#### Section 3: Core Services (2-Column Split)
- **Eyebrow:** `HOW WE WORK WITH YOU`
- **H2:** `Built to launch fast. Structured to grow monthly.`
- **Card 1 — One-Time Setup Sprints:** *For businesses that need a sharper web presence and working lead pipeline live in weeks.*
  - Conversion Website Sprint (`₹49,999`)
  - Website + Lead System Sprint (`₹89,999`)
  - CTA: `Explore Setup Sprints →` (`/services#sprints`)
- **Card 2 — Monthly Growth Retainers (`MOST POPULAR`):** *For teams that want continuous improvements, automation upkeep, and measurable conversion growth without hiring full-time.*
  - Site Care & Ops (`₹14,999/mo`)
  - Growth & Lead Engine (`₹39,999/mo`)
  - Product & Web Partner (`₹74,999/mo`)
  - CTA: `Compare Monthly Plans →` (`/services#retainers`)

#### Section 4: 5-Step Process (`id="process"`)
- **H2:** `From brief to recurring growth.`
- **01 Discover:** Business audit, offer clarity, and target conversion goals.
- **02 Strategize:** Sitemap, messaging wireframe, and lead-capture architecture.
- **03 Build:** High-speed Next.js frontend, CMS, and responsive UI engineering.
- **04 Automate:** CRM, WhatsApp, booking flows, and analytics tracking wired end-to-end.
- **05 Grow:** Monthly retainer updates, landing page tests, and conversion reporting.

#### Section 5: Outcome-Driven Work
- **Eyebrow:** `SELECTED WORK`
- **H2:** `Real problems. Measurable execution.`
- **01 · Avenor Logistics** (`CLIENT PROJECT` | `UI/UX & Web System`) — Streamlining enterprise fulfillment workflows with a fast, modular dashboard and web presence. (`Read Case Study →` `/works/avenor`)
- **02 · FlowTask** (`CLIENT PROJECT` | `SaaS Platform`) — Redesigning product onboarding and sprint management UI to reduce drop-offs and boost team velocity. (`Read Case Study →` `/works/flow-task`)
- **03 · Veyra Legal** (`CLIENT PROJECT` | `Conversion Website`) — High-trust corporate website engineered to convert executive traffic into qualified consultation inquiries. (`Read Case Study →` `/works/veyra-legal`)
- **Button:** `Explore All Work (08) →` (`/works`)

#### Section 6: Client Feedback & Founder Note
- **H2:** `Why growing teams stay with us.`
- **Testimonials (3 Cards):** Populate with verified quotes from your 4 real client projects:
  - `"[Specific outcome quote on speed, leads, or execution]"` — `[Real Client Name]`, `[Role]`, `[Company]`
- **Founder Strip:** `[Real Headshot]` + `Sumit [Last Name], Founder — PixelMutiny DigiMedia` + 2-line bio on hands-on sprint leadership + direct LinkedIn link (`https://www.linkedin.com/in/gfxsumit/`).

#### Section 7: Final CTA Banner (Dark Card `#0B0F19`)
- **H2:** `Ready to turn your website into a predictable growth engine?`
- **Subtext:** `Book a 20-minute call. We'll review your current site, spot your biggest conversion leaks, and map the right sprint or monthly plan—no pressure.`
- **CTA:** `Book Your Free Call →` (`/contact`)

---

### Services Page (`/services`)

#### Block A: Monthly Retainers (`id="retainers"`)
- **H1:** `Simple, transparent systems built for monthly growth.`
- **Subhead:** `All prices are in INR (excl. applicable GST). Billed monthly via Razorpay/UPI Autopay or Stripe.`
- **Card 1 — Site Care & Ops (`₹14,999 / month`):** Keep your site fast, secure, and updated. CTA: `Start Site Care` (`/contact?plan=site-care`)
- **Card 2 — Growth & Lead Engine (`₹39,999 / month` | Badge: `BEST FOR ROI`):** Turn traffic into consistent inquiries every month. CTA: `Apply for Growth Engine` (`/contact?plan=growth-engine`)
- **Card 3 — Product & Web Partner (`₹74,999 / month`):** Your dedicated design and Next.js engineering team. CTA: `Book Partner Slot` (`/contact?plan=web-partner`)

#### Block B: One-Time Setup Sprints (`id="sprints"`)
- **H2:** `Need a new build first? Start with a launch sprint.`
- **Conversion Website Sprint (`₹49,999` · 12–15 days):** Up to 5 custom Next.js pages, mobile-first UI, technical SEO, analytics, and launch support. *(10% off when paired with a 3-month retainer.)* CTA: `/contact?plan=website-sprint`
- **Website + Lead System Sprint (`₹89,999` · 3–4 weeks):** Everything above + CRM/WhatsApp lead capture, booking calendar integration, and automated follow-up emails. CTA: `/contact?plan=lead-system-sprint`

#### Block C: 4-Question FAQ
1. **Is there a minimum commitment on retainers?** Growth & Partner plans have a 3-month initial term so optimizations compound, then roll monthly with 30 days' notice.
2. **Do unused hours roll over?** No—monthly capacity is reserved for your account so turnaround stays fast and predictable.
3. **Can you handle our existing site?** Yes. We run a quick audit first; if it is already modern (Next.js/React/Webflow), we can plug straight into a retainer.
4. **How do payments work?** Upfront on the 1st of every month via Razorpay/UPI Autopay (India) or Stripe (international USD billing).

---

### Works (`/works`) & Contact (`/contact`) Adjustments

#### `/works`
- Split projects into two explicit tabs/sections: **Client Projects (04)** (`Avenor`, `FlowTask`, `Veyra Legal`, `Morrow House`) and **Concept Labs (04)** (`Veloce AI`, `Krono Pay`, `Maison Aura`, `Axon Robotics`).
- Ensure every card displays its full title, accurate category, and clean `CLIENT PROJECT` / `CONCEPT LAB` badge with zero overlap.

#### `/contact`
- Limit the form to **6 clean fields**:
  1. Full Name *(required)*
  2. Work Email *(required)*
  3. Phone / WhatsApp
  4. Current Website URL
  5. Plan Selection *(auto-populated from `?plan=` URL query: Site Care & Ops, Growth & Lead Engine, Product & Web Partner, Conversion Website Sprint, Website + Lead System Sprint, Not sure yet)*
  6. Project Details
- Remove duplicate Budget (`"Flexible / Not decided yet"` vs. `"Not sure yet"`) and Timeline (`"Flexible / Ready to discuss"` vs. `"Flexible"`) dropdown options.
- Update submit button text to `Request Strategy Call →`.

---

## 6. Execution Priority Checklist

1. **Day 1 — Visual & Contrast Rescue:** Fix invisible footer, dark-on-dark cards, sticky header top padding across subpages, yellow highlight overlaps, clipped edge circle, missing marquee glyphs, and `/works` title truncation.
2. **Day 2 — Trust & Legal Cleanup:** Remove placeholder CIN, fix/remove generic social/map links, unify one address and hours, separate Client vs. Concept case studies, and delete stray template headings.
3. **Day 3 — Homepage & `/services` Conversion Rebuild:** Replace Figma hero with clean outcome-driven hero, install the 2-Sprint + 3-Retainer pricing architecture, and wire `?plan=` pre-selection into `/contact`.
4. **Day 4 — Proof & Launch:** Add founder bio/photo, 2–3 real client testimonials, connect custom domain, and test mobile/desktop contrast and form submissions end-to-end.
