PixelMutiny Website Correction & Premium Agency Makeover Specification

Target Site: https://pixelmutiny.vercel.app/

Primary Visual & Structural Benchmark: https://www.digidop.com/fr (editorial luxury agency aesthetic: obsidian dark hero & offer cards with warm champagne-gold ambient depth, crisp white alternating sections, metric-led case studies, and a razor-sharp "Two Clear Offers" funnel)

Primary Goal: Fix every UI, contrast, copy, and trust defect, strip away template gimmicks, elevate the brand to a premium modern agency feel, and route visitors cleanly into predictable monthly recurring cashflow.

1. Critical Visual, UI & Layout Bug Fixes (Fix Immediately)

Remove Gimmicky / Amateur Elements

[ ] Hero Figma Canvas: Remove the simulated Figma workspace, fake collaborator cursors (Developer, Client, Creative Director, UI Designer, UX Designer, Project Manager), chat bubbles, and Studio Mode: Active toggle.

[ ] Navbar Audio Toggle: Remove the Enable audio button from the top navigation bar.

[ ] Floating AI Widget: Remove or disable Mutiny AI Studio Assistant in the bottom-right corner unless it reliably qualifies leads and books strategy calls.

[ ] Yellow Highlight Boxes: Remove harsh yellow background highlight spans (ambitious, lives and breathes the web., The details, Built different.) that collide with adjacent lines of text on /, /services, and /about.

[ ] Clipped Edge Circle: Remove the floating circular UI element that is persistently half-clipped off the right edge of the viewport across all pages.

[ ] Broken Ticker Marquees: Remove the marquee strips or replace the missing ✦ glyph (currently rendering as ▯ tofu boxes) with a standard bullet (•) in the primary webfont.

Fix Contrast, Spacing & Truncation Bugs

[ ] Invisible Footer (Critical): Force a deep obsidian background (bg-[#07070A] text-zinc-200) on the shared footer so all text, links, office details, and legal links are crisp and legible.

[ ] Dark-on-Dark Text: Fix near-invisible dark text over dark backgrounds on:

Preloader/boot screen (PixelMutiny DigiMedia logo and PIXELMUTINY heading) — or remove the preloader entirely for instant load feel.

Homepage "From Zero to One" dark blue card (PixelMutiny DigiMedia Private Limited).

Homepage Veyra Legal portfolio card (dark gray title over dark image gradient).

[ ] Sticky Header Content Overlap: Set a fixed header height (72px) and add pt-[104px] to the top wrapper of every subpage (/services, /works, /about, /contact, /privacy-policy, /terms-of-use) so top eyebrow text and ← Back buttons are never cut off.

[ ] Truncated /works Titles & Overlapping Badges: Remove tight container widths so titles (Avenor, FlowTask, Veyra Legal, Krono Pay) never clip to Ave... or K.... Apply inline-flex flex-wrap gap-2 to badges so CONCEPT never overlaps GRAPHICS on the 8th card.

[ ] Broken Buttons & Controls:

/about: Fix VIEW WORK button styling (px-6 py-3 rounded-full whitespace-nowrap) so it does not squish into a tight circle.

/works/avenor & /works/morrow-house: Remove duplicate back arrow (← ← ALL WORK → ← All Work) and fix the truncated floating pill (W.).

Footer email input: Shorten placeholder text or widen the input so Enter work email for sprint availabili does not clip mid-word.

Footer GLOBAL SPRINT HUBS card: Replace with the clean Digidop-style live IST clock + verified studio location block.

2. Trust Leaks, Broken Links & Data Consistency Fixes

[ ] Placeholder Company ID: Replace CIN: U74999DL2025PTC000000 with your verified corporate CIN, or remove the CIN field completely until registered.

[ ] Generic External Links: Replace or remove all dead/generic links:

X (TWITTER) (https://twitter.com) → link to real handle or remove.

INSTAGRAM (https://instagram.com) → link to real handle or remove.

BEHANCE (https://behance.net) → link to real handle or remove.

Studio Location (https://maps.google.com) → link to verified Google Maps listing or remove.

LINKEDIN (https://www.linkedin.com/in/gfxsumit/) → keep only in the Founder section; link the agency footer icon to the PixelMutiny LinkedIn Company Page.

[ ] Single Verified Address & Hours: Reconcile the conflict between the footer (Outer Ring Road, New Delhi 110001, Mon – Fri) and /about, /contact, and legal pages (DLF Cyber Hub Design Lab, Phase 2, Sector 24, Gurugram — NCR 122002, Mon – Sat). Pick one accurate address and one set of hours site-wide.

[ ] Domain Consistency: Connect a custom domain (pixelmutiny.com or pixelmutiny.in) instead of serving live traffic on pixelmutiny.vercel.app, and ensure /privacy-policy and /terms-of-use match the live domain.

[ ] Portfolio & Metric Honesty:

Fix Morrow House description in the footer: change (Architecture) to Home Fragrance & Ceramics E-Commerce.

Fix Veloce AI description in the footer: align with /works (Autonomous Workflow UI — Concept Lab), while keeping Maison Aura as 3D Spatial Web Experience — Concept Lab.

Separate Client Projects (04) from Concept Labs (04) on /works and /about. Do not list concept builds under a CLIENT column with conversion KPIs (+168% ACTIVATION, 4.9% CONV. RATE).

Remove the unverified "ECOMMERCE SITE OF THE YEAR" badge on /works/morrow-house unless you cite the real awarding organization and year.

[ ] Copy, Numbering & Template Cleanup:

Delete stray <h2>CASE STUDY // ARCHIVE</h2> from /privacy-policy.

Fix section numbering mismatches on /services (JUMP TO 01–08 vs. headers 02–09) and /about (01 → 05 → 07).

Standardize spelling to American English (optimize, color, organize) across all pages.

Fix "INDIA STANDARD (IST)" on /contact → "India Standard Time (IST)".

[ ] SEO & Accessibility:

Use strictly one <h1> per page (hero headline only). Change the footer PIXELMUTINY wordmark from <h1> to <span> or <a>.

Ensure <h2> never precedes <h1> in the DOM.

Add descriptive visible text or aria-label attributes to the footer logo link and all 8 portfolio card links on /works.

3. Premium Agency Design System (Digidop-Inspired Aesthetic)

What makes Digidop feel like a high-ticket agency is restraint, dark-and-gold atmospheric depth, oversized editorial typography, hairline borders, and generous whitespace—zero clutter, zero playful gimmicks.

Token

Value

Usage

Obsidian Dark Surface

#07070A

Hero section, signature offer cards, mid-page CTA banner, footer

Elevated Dark Card

#111218 with border-white/10

Bento cards, case study frames, and floating glass pills on dark sections

Editorial Light Surface

#FFFFFF / #F7F7F9

Alternating light sections (Case Studies, Process, Testimonials, FAQ)

Primary Text (Dark)

#FFFFFF

Display headlines and key metrics on dark backgrounds

Muted Text (Dark)

#A1A1AA

Subheadlines, labels, and footer copy on dark backgrounds

Primary Text (Light)

#09090B

Section headings and primary copy on light backgrounds

Muted Text (Light)

#52525B

Body copy, descriptions, and captions on light backgrounds

Signature Accent Glow

Warm Champagne Gold (#D4AF37 → #F3D58D subtle radial glow / metallic ribbon)

Subtle atmospheric lighting behind hero & offer cards—never solid neon fills

Primary Button

Solid #FFFFFF (text-[#07070A]) on dark; Solid #09090B (text-white) on light

High-contrast pill buttons (rounded-full px-6 py-3.5 font-medium)

Typography

Plus Jakarta Sans or Inter (tracking-[-0.03em] on H1/H2)

Crisp editorial hierarchy: H1 56–72px, H2 40–48px, Body 16–18px

Section Rhythm

py-24 to py-32, max-w-7xl mx-auto px-6

Wide breathing room; alternate Dark → Light → Light → Dark → Light → Dark

Header

Floating translucent dark glass (bg-[#07070A]/80 backdrop-blur-xl border-b border-white/10, h-[72px])

Clean single-row nav with zero visual noise

4. Narrowed Service & Monthly Cashflow Architecture

Core Positioning Statement

High-converting Next.js websites and automated lead systems—built to launch fast and scale every month.

What to Cut / Fold

Remove the fragmented 4-pillar homepage pricing (₹14,999, ₹17,999, ₹19,999, ₹24,999), duplicate Brand & Growth cards, 3 website tiers, 3 bundles, and 8-item add-on catalog.

Fold standalone Brand Identity and Content Production into private upsells for existing clients.

Keep the ₹24,999 single landing page only as an unadvertised downsell during sales calls.

Offer 1: One-Time Launch Sprints (Feeders into Retainers)

Sprint

Price (Excl. GST)

Timeline

Scope

Conversion Website Sprint

₹49,999

12–15 days

Custom Next.js site (up to 5 pages), mobile-first UI, technical SEO, analytics, and launch support.

Website + Lead System Sprint

₹89,999

3–4 weeks

Everything above + CRM/WhatsApp lead capture, booking calendar integration, and automated email follow-ups.

Incentive Rule: Offer 10–15% off a Launch Sprint only when paired with a 3-month upfront retainer commitment.

Offer 2: Core Monthly Retainers (Predictable Recurring Cashflow)

Monthly Plan

Price / Month (Excl. GST)

Target Client

Capped Monthly Scope

Site Care & Ops

₹14,999

Every launched client

Vercel/uptime monitoring, security & dependency updates, speed/SEO health checks, up to 3 hrs/mo edits, monthly analytics snapshot.

Growth & Lead Engine (Core Offer)

₹39,999

Service businesses & startups needing leads

Everything in Site Care + 1 new landing page or funnel test/mo, CRM/WhatsApp automation upkeep, 4–6 ad/social creatives/mo, monthly 30-min conversion review call.

Product & Web Partner (Anchor)

₹74,999

Funded startups & agencies

Async UI/UX design + Next.js/React dev queue (1 active task at a time, 48-hr updates), ongoing CRO experiments, priority Slack/WhatsApp channel.

Billing & Retention Rules

Minimum Term: 3-month initial commitment on Growth & Partner plans; rolling monthly with 30-day notice thereafter.

Auto-Debit: Billed upfront on the 1st of each month via Razorpay Subscriptions / UPI Autopay (INR) or Stripe (USD).

No Hour Rollover: Unused monthly capacity does not roll over, protecting delivery velocity and margins.

Baseline MRR Projection (10 Active Retainer Clients)

5 × Site Care & Ops (₹14,999) = ₹74,995

3 × Growth & Lead Engine (₹39,999) = ₹1,19,997

2 × Product & Web Partner (₹74,999) = ₹1,49,998

Recurring Base: ₹3,44,990 / month (excl. GST), before any new one-time Launch Sprints closed that month.

5. Exact Page-by-Page Copy & Premium Layout Spec (Digidop-Style)

Global Navigation (Floating Dark Glass Bar)

Left: Clean white PixelMutiny wordmark (/)

Center Links (4 max): Services (/services) · Monthly Retainers (/services#retainers) · Case Studies (/works) · About (/about)

Right CTA: High-contrast white pill button Talk to an Expert (/contact)

Homepage (/) — Premium Editorial Flow

Section 1: Hero (Full-Bleed Obsidian Dark #07070A + Subtle Gold Metallic Light Glow)

Layout: Centered or asymmetric editorial hero with massive breathing room, inspired directly by Digidop's dark luxury hero.

Top Trust Pill (Subtle Dark Glass bg-white/5 border-white/10 rounded-full):

Next.js & Vercel Engineering Studio  •  Delhi NCR & Global (Add ★ 5/5 on Google only once verified Google reviews are live.)

H1 (Large, tight tracking -0.03em, max 2 lines):

The web & growth partner for ambitious modern teams.

Subheadline (Muted #A1A1AA, max 2 lines):

Strategy, high-speed Next.js engineering, and monthly lead-system optimization—built to convert at the speed of the AI era.

CTA Row:

Primary Pill (bg-white text-[#07070A]): Talk to an Expert (/contact)

Secondary Pill (bg-white/10 text-white border border-white/15): View Monthly Plans (/services#retainers)

Signature Digidop "Latest Project" Floating Bar (Directly beneath CTAs):

Sleek dark glass pill card: [Thumbnail] Latest Launch: Avenor Logistics — +185% Fulfillment Velocity → Explore Case Study ↗ (/works/avenor)

Hero Visual Anchor (Below the fold / lower hero stage):

A wide, dark-framed showcase container displaying a clean, high-resolution UI preview of Avenor or Veyra Legal over subtle dark-and-gold metallic ribbons, with one clean floating metric chip (Sub-1s Page Load or +320% Inquiry Volume). Zero fake cursors, zero chat bubbles.

Section 2: Tech & Credibility Strip (Seamless Dark Continuation)

Label (Small uppercase muted tracking): ENGINEERED WITH MODERN INFRASTRUCTURE (Switch to TRUSTED BY GROWING TEAMS once 5+ real client logos are added.)

Monochrome Logos (Low-opacity grayscale, hover to white): Next.js · React · Tailwind CSS · Supabase · Vercel · Razorpay · Stripe

Section 3: "Two Clear Offers" (Crisp White Section #FFFFFF with Two Luxury Dark Cards)

Directly adapted from Digidop's highest-converting structural pattern.

Eyebrow: A FULL-SERVICE DIGITAL STUDIO

H2: Two clear offers. One to build your site. One to scale it every month.

2 Large Side-by-Side Dark Cards (bg-[#0B0C10] rounded-3xl overflow-hidden border border-zinc-800):

Card 1 — Launch Sprints (Build)

Top Visual: Laptop mockup displaying a clean client site over an abstract black-and-gold metallic gradient.

Title: Conversion Websites & Lead Systems

Copy: From strategy and UX to Next.js engineering and CRM automation—your all-in-one sprint to launch a high-converting web presence in 2 to 4 weeks.

Price Anchor: Starting at ₹49,999 (one-time)

CTA: Explore Launch Sprints → (/services#sprints)

Card 2 — Monthly Growth Retainers (Scale) (Subtle gold border accent + pill badge: MONTHLY CASHFLOW PARTNER)

Top Visual: Sleek dark analytics & conversion dashboard preview showing upward inquiry growth.

Title: Growth, Care & Web Partner

Copy: Our team becomes an extension of yours—handling ongoing landing pages, CRO experiments, CRM/WhatsApp automation, and fast engineering iterations every month.

Price Anchor: From ₹14,999 to ₹74,999 / month

CTA: Explore Monthly Plans → (/services#retainers)

Section 4: Outcome-Driven Case Studies (Light Editorial Section #F7F7F9)

Modeled on Digidop's "Every project is measured by its results" multi-visual showcase.

Header Row:

H2: Every project is measured by its results.

Right-aligned link: View all case studies → (/works)

3 Large Editorial Case Study Rows (Clean white cards with desktop + mobile UI visuals, subtle border, and 1 oversized KPI):

01 · Avenor Logistics (CLIENT PROJECT · UI/UX & Web System)

Oversized Metric: +185% — Fulfillment Velocity

Summary: Re-architecting enterprise logistics workflows into a fast, modular web platform built for operational speed.

Link: Read Case Study → (/works/avenor)

02 · FlowTask (CLIENT PROJECT · SaaS Platform)

Oversized Metric: +210% — Sprint Velocity

Summary: Redesigning product onboarding and workspace navigation to reduce user friction and accelerate team adoption.

Link: Read Case Study → (/works/flow-task)

03 · Veyra Legal (CLIENT PROJECT · Conversion Website)

Oversized Metric: +320% — Inquiry Volume

Summary: Replacing a dated corporate brochure with an authoritative, high-speed Next.js site engineered for executive leads.

Link: Read Case Study → (/works/veyra-legal)

Section 5: Mid-Page Conversion Interrupt (Dark Luxury Banner #07070A with Subtle Gold Glow)

Modeled directly on Digidop's mid-page pause section.

H2: Your business is evolving. Does your website still reflect your level?

CTA Row:

Talk to an Expert (/contact)

Explore Our Work (/works)

Section 6: How We Deliver (Clean 5-Step Horizontal Rail on #FFFFFF)

Eyebrow: OUR PROCESS

H2: From brief to recurring growth.

5 Clean Numbered Columns:

01 Discover — Conversion audit, offer clarity, and target revenue goals.

02 Strategize — Sitemap, messaging hierarchy, and lead-capture architecture.

03 Build — High-speed Next.js frontend, CMS, and responsive UI engineering.

04 Automate — CRM, WhatsApp, booking flows, and analytics wired end-to-end.

05 Grow — Monthly retainer updates, landing page tests, and conversion reporting.

Section 7: Editorial Agency Identity Bento (Digidop "Paris / Global" + "Human + AI" Pattern)

2 large side-by-side editorial bento cards on #F7F7F9:

Bento Card 1 — Based in Delhi NCR. Operating globally.

Visual: Minimalist monochrome dot-map highlighting India + global client time zones.

Copy: Headquartered in Delhi NCR, we partner with ambitious startups and service businesses across India, the Middle East, Europe, and North America.

Link: More about PixelMutiny → (/about)

Bento Card 2 — Human craft. AI acceleration.

Visual: Clean minimalist diagram/abstract graphic of workflow automation.

Copy: We don't add AI gimmicks for show. We use AI where it creates real leverage—faster research, sharper lead automation, and tighter sprint turnaround—backed by senior human design and engineering.

Link: See how we work → (/services)

Section 8: Client Feedback & Founder Authority (#FFFFFF)

Modeled on Digidop's metric-anchored testimonial cards.

H2: The PixelMutiny experience, told by our clients.

3 Clean Testimonial Cards: Each card features 1 bold top metric pill ([Verified Metric]), a concise 2-line quote, and real client attribution ([Real Client Name], [Role] @ [Company]). Populate strictly with verified quotes from your 4 client projects.

Founder Strip: Clean horizontal card featuring [Real Headshot], Sumit [Last Name], Founder — PixelMutiny DigiMedia, a 2-line note on hands-on sprint leadership, and direct LinkedIn link (https://www.linkedin.com/in/gfxsumit/).

Section 9: Final Dark CTA Banner (#07070A with Abstract Black-and-Gold Metallic Ribbons)

H2: The best web projects start with a conversation.

Subtext: Book a free 20-minute strategy call. We'll audit your current site, pinpoint your biggest conversion leaks, and map the right sprint or monthly retainer.

CTA Row:

Book a Strategy Call → (/contact)

Message on WhatsApp (https://wa.me/919315580036)

Global Footer (bg-[#07070A] text-zinc-300 border-t border-white/10)

Modeled on Digidop's structured dark luxury footer:

Top Row:

Left: White PixelMutiny logo + 1-line positioning ("Your web engineering and monthly growth partner—from high-converting Next.js sites to automated lead systems.") + clean newsletter/audit signup (Work email + Subscribe).

Right: 2 compact dark-and-gold featured offer cards (Launch Sprints → /services#sprints and Monthly Retainers → /services#retainers).

Middle Links Row (3 Clean Columns):

Services: Conversion Website Sprint · Website + Lead System · Site Care & Ops · Growth & Lead Engine · Product & Web Partner

Agency: Selected Work (/works) · About Us (/about) · Process (/#process) · Contact (/contact)

Direct & HQ: hello@pixelmutiny.com · +91 93155 80036 · [Single Verified Office Address] · Live local clock (Delhi NCR — [Live IST Time])

Bottom Legal Bar:

© 2026 PixelMutiny DigiMedia Private Limited. All rights reserved. | Privacy Policy (/privacy-policy) · Terms of Use (/terms-of-use) | Back to Top ↑

Only include verified, active social links (remove generic twitter.com, instagram.com, behance.net, maps.google.com).

Services Page (/services)

Block A: Monthly Retainers (id="retainers" — Dark Luxury Hero Header transitioning into 3 Clean Cards)

H1: Simple, transparent systems built for monthly growth.

Subhead: All prices are in INR (excl. applicable GST). Billed monthly via Razorpay/UPI Autopay or Stripe.

Card 1 — Site Care & Ops (₹14,999 / month): Keep your site fast, secure, and updated. CTA: Start Site Care (/contact?plan=site-care)

Card 2 — Growth & Lead Engine (₹39,999 / month | Subtle Gold Border + MOST POPULAR): Turn traffic into consistent inquiries every month. CTA: Apply for Growth Engine (/contact?plan=growth-engine)

Card 3 — Product & Web Partner (₹74,999 / month): Your dedicated design and Next.js engineering team. CTA: Book Partner Slot (/contact?plan=web-partner)

Block B: One-Time Launch Sprints (id="sprints")

H2: Need a new build first? Start with a launch sprint.

Conversion Website Sprint (₹49,999 · 12–15 days): Up to 5 custom Next.js pages, mobile-first UI, technical SEO, analytics, and launch support. (10% off when paired with a 3-month retainer.) CTA: /contact?plan=website-sprint

Website + Lead System Sprint (₹89,999 · 3–4 weeks): Everything above + CRM/WhatsApp lead capture, booking calendar integration, and automated follow-up emails. CTA: /contact?plan=lead-system-sprint

Block C: 4-Question FAQ

Is there a minimum commitment on retainers? Growth & Partner plans have a 3-month initial term so optimizations compound, then roll monthly with 30 days' notice.

Do unused hours roll over? No—monthly capacity is reserved for your account so turnaround stays fast and predictable.

Can you handle our existing site? Yes. We run a quick audit first; if it is already modern (Next.js/React/Webflow), we can plug straight into a retainer.

How do payments work? Upfront on the 1st of every month via Razorpay/UPI Autopay (India) or Stripe (international USD billing).

Works (/works) & Contact (/contact) Adjustments

/works

Split projects into two explicit tabs/sections: Client Projects (04) (Avenor, FlowTask, Veyra Legal, Morrow House) and Concept Labs (04) (Veloce AI, Krono Pay, Maison Aura, Axon Robotics).

Ensure every card displays its full title, accurate category, and clean CLIENT PROJECT / CONCEPT LAB badge with zero overlap.

/contact

Limit the form to 6 clean fields:

Full Name (required)

Work Email (required)

Phone / WhatsApp

Current Website URL

Plan Selection (auto-populated from ?plan= URL query: Site Care & Ops, Growth & Lead Engine, Product & Web Partner, Conversion Website Sprint, Website + Lead System Sprint, Not sure yet)

Project Details

Remove duplicate Budget ("Flexible / Not decided yet" vs. "Not sure yet") and Timeline ("Flexible / Ready to discuss" vs. "Flexible") dropdown options.

Update submit button text to Talk to an Expert → or Request Strategy Call →.

6. Execution Priority Checklist

Day 1 — Visual & Contrast Rescue: Fix invisible footer, dark-on-dark cards, sticky header top padding (pt-[104px]) across subpages, remove Figma hero/audio/yellow highlights/clipped circle/tofu glyphs, and fix /works title truncation.

Day 2 — Trust & Legal Cleanup: Remove placeholder CIN, fix/remove generic social/map links, unify one address and hours, separate Client vs. Concept case studies, and delete stray template headings.

Day 3 — Premium Digidop-Style Rebuild (/ & /services): Implement the obsidian-and-gold hero with the "Latest Launch" pill, the "Two Clear Offers" dark cards, metric-led case study rows, the Delhi NCR/Global + Human/AI bento grid, and ?plan= pre-selection on /contact.

Day 4 — Proof & Launch: Add founder headshot/bio, 2–3 real client testimonials, connect custom domain, and verify mobile/desktop contrast and form submissions end-to-end.