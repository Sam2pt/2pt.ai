# 2PT search and AI search plan

Updated December 2026. Goal: show up in Google and in AI answers (ChatGPT, Perplexity, Gemini, Google AI Overviews, Claude) when buyers search for a creative, marketing or AI agency in New York or London.

Search volumes below are estimates. They come from Google autocomplete, directory listing counts and how crowded the result pages are. We don't have Ahrefs or Semrush data. Treat them as tiers, not numbers.

## 1. Where we stand

- **The site was telling Google to ignore itself.** Every page had two canonical tags. One of them pointed at the homepage, and every canonical used `2pt.ai`, which redirects to `www.2pt.ai`. Fixed in this release (see section 4).
- **There was no working analytics.** The Vercel Analytics script returns 404 on Netlify, so nothing was being recorded. Fixed in code. It goes live once the GA4 ID is set (section 5).
- **Almost nothing about 2PT exists on other sites.** Searches for "Two Point Technologies" return nothing about us. AI engines recommend agencies that third-party lists and directories mention, so this is the biggest gap.
- **There is a name clash.** 2POINT Agency (2pointagency.com) has a large Clutch profile and its own "New York" page. AI engines could merge us with them. We now say on the site, in llms.txt and in the FAQ schema that we are not connected.

## 2. The market

**Who wins the head terms.** "creative agency nyc", "marketing agency new york" and "branding agency nyc" are won by:
- directories: Clutch, DesignRush, Sortlist, GoodFirms, Built In NYC;
- listicles that agencies publish themselves (Darkroom, Single Grain, Webtonic);
- SEO-led agencies with city landing pages.

Prestige shops like Huge, R/GA, Instrument and Code and Theory mostly don't rank for these terms. Their visibility comes from awards and press.

**What winning pages have in common:**
- a city in the H1;
- long pages (roughly 1,500 to 3,000 words);
- the street address and neighbourhood;
- five or more FAQs answered directly;
- reviews and star ratings on display;
- a visible "updated" date.

**How AI answers choose agencies.**
- Ahrefs found that "best X" lists made up about 44% of the pages ChatGPT cited for recommendation prompts.
- For agency prompts specifically, an agency's own landing pages and homepage were cited often.
- Clutch and Sortlist appear across all the major engines.
- Google Business Profiles feed local AI answers.
- Bing Webmaster Tools is cheap to set up. Bing reportedly feeds ChatGPT search.

**Direct competitors for our position:**

| Competitor | Their position | Our angle against them |
|---|---|---|
| Code and Theory | Engineers plus creatives, holdco scale | Senior team, no holdco layers, mid-market consumer brands |
| Monks | Global, AI-centric, listed holdco | Same: senior team, no layers |
| R/GA | AI creative studio, mid-transition | Stability and a clear offer |
| Instrument | Design-led | No media or retail media offer; we have both |
| Brandtech, Jellyfish, Pencil | Platform-first | Bespoke creative plus custom Claude engineering |
| NoGood, Superside | Performance only, or subscription and not NYC | Nobody else combines strategy, creative, retail media and AI engineering in one New York team |

## 3. Keyword targets

| Priority | Query | Volume | Difficulty | Page |
|---|---|---|---|---|
| Win now | ai creative agency nyc | Low | Low-med | /new-york |
| Win now | ai agency new york | Med | Med | /new-york |
| Win now | generative ai agency new york | Low | Low | /new-york |
| Win now | creative technology agency nyc | Low | Low-med | /new-york, /services/technology |
| Win now | retail media agency new york | Low | Low-med | /services/media (topic page next) |
| Win now | walmart connect agency | Low | Low-med | topic page next |
| Win now | cpg creative agency | Low-med | Low-med | topic page next |
| Win now | claude partner agency | Very low | Low | /services/technology |
| Win now | ai creative agency london | Low-med | Low-med | /london |
| Build toward | creative agency nyc / new york | High | Very high | /new-york plus off-site |
| Build toward | marketing agency nyc | High | Very high | /new-york plus off-site |
| Build toward | ai marketing agency nyc | Med | Med-high | /new-york plus listicles |
| Build toward | creative agency london | High | Very high | /london plus off-site |

"tech agency nyc" gets little real buyer intent: people searching it mostly want jobs and recruiters. We cover it inside "technology and AI agency" instead.

## 4. What shipped in code (this release)

- **One host.** Every canonical, sitemap and schema URL now uses `https://www.2pt.ai`. A single constant in `lib/site.ts` sets it.
- **One canonical per page.** I removed the hard-coded homepage canonical from the root layout, and the homepage now sets its own.
- **Titles lead with what buyers search:**
  - Homepage: "2PT | Creative, marketing and AI agency in New York and London".
  - Service pages: "Creative agency in New York and London", "Technology and AI agency…" and so on.
  - Case pages: "Barker Beds case study: …".
  - Hub pages retitled the same way.
- **New city landing pages: /new-york and /london.** Each has:
  - a city H1, address and neighbourhood;
  - five services linked in search language;
  - six case studies with their results;
  - the industries we work in and the four-step method;
  - the office address, a map link and email;
  - 11 FAQs, visible on the page and marked up as FAQPage;
  - an "updated" date.
  - Both are in the sitemap at high priority and linked from the homepage footer.
- **Structured data:**
  - Site-wide: Organization, WebSite, offices and founder.
  - On their own pages:
    - FAQ and glossary, as before;
    - the method and products, on the homepage;
    - CreativeWork plus breadcrumbs on every case page;
    - Service plus breadcrumbs on every service page.
  - Before this release, every page carried the full FAQ and glossary, which goes against Google's guidelines.
  - I removed the deprecated sitelinks search box.
- **Case pages:**
  - Share cards now use the case image, not the generic card.
  - Descriptions now include the headline result.
- **robots.txt:**
  - `/_next/` is crawlable again. It was blocking the CSS and JS Google needs to render pages.
  - Explicitly allows the AI search crawlers: OAI-SearchBot, Claude-SearchBot, Claude-User, Perplexity-User and Bingbot.
- **Name clash:**
  - New FAQ entries: "Is 2PT the same as 2POINT Agency?" and "Is 2PT a creative agency in New York?".
  - A matching line in llms.txt.
- **Tracking:** GA4 with Consent Mode v2. Details in section 5.

## 5. Tracking

**Set up December 2026.**

- **GA4:** account "Two Point Technologies", property "2pt.ai", web stream `https://www.2pt.ai`, measurement ID `G-R0KGMZYY56`. Time zone New York, currency USD. Optional data sharing with Google is off.
- **Search Console:** URL-prefix property `https://www.2pt.ai/`, verified by HTML meta tag.
- **Bing Webmaster Tools:** `www.2pt.ai` imported from Search Console with its sitemap, under sam@twopointtechnologies.com. No tag was needed.
- **Who owns what:** sam@twopointtechnologies.com is an Owner of the Search Console property and an Administrator of the GA4 account. samjgormley@gmail.com created both and is still the verified owner.
- **Search Console is linked to GA4,** so search queries show up in Analytics.

The GA4 ID and the Search Console token are public by design, since they ship in every page. They live in code (`components/seo/analytics.tsx` and `app/layout.tsx`). The env vars `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` override them if they're ever needed.

**What gets measured:**
- Page views, including in-app navigation.
- Scroll depth, outbound clicks and file downloads (GA4 enhanced measurement, on by default).
- Custom events:
  - `contact_open`: the contact form opened, with the page it was opened from.
  - `generate_lead`: the contact form was sent. Mark this as a key event in GA4.
  - `contact_error`: the contact form failed.
  - `contact_email_click`: someone clicked an email link.

**Consent:**
- UK and EEA visitors are cookieless by default. GA models their data without setting cookies.
- US visitors are measured normally.
- If you want full UK measurement, we add a consent banner. That's a design decision, so I haven't built one yet.

**After setup:**
- Submit `https://www.2pt.ai/sitemap.xml` in both Search Console and Bing Webmaster Tools.
- Link Search Console to GA4.

## 6. Off-site actions, in priority order (Sam)

These move rankings and AI answers more than anything on the page.

1. **Google Business Profiles** for 447 Broadway and 45 Fitzroy Street, each with categories (Marketing agency, Advertising agency), photos and the matching city page as the website. Ask 5 to 10 clients for reviews.
2. **Clutch profile with 10 to 25 verified client reviews within 90 days.** Page-one agencies we saw had between 4 and 109. Then add profiles on Sortlist, DesignRush, GoodFirms, The Manifest, Built In NYC and Agency Spotter.
3. **Search Console and Bing Webmaster Tools** (section 5), plus GA4.
4. **Complete the Anthropic partner listing** and link it to /new-york. Add every profile to the `sameAs` list in `app/layout.tsx` as it goes live.
5. **Listicle outreach.** Ask to be added to the NYC lists that AI answers cite: Built In NYC (its list is from 2024), Designity, Superside, Mythology, Digital Agency Network.
6. **Awards and press:**
   - Campaign US (it has an AI Creative Studio category);
   - Ad Age Small Agency Awards;
   - The Drum;
   - Fast Company Most Innovative.
   - Only use case facts the client has approved.
7. **Wikidata entry and a complete LinkedIn page.** Don't write our own Wikipedia article.
8. **Monthly AI prompt check.** Run about 20 prompts logged out, e.g. "best AI creative agency in New York" and "creative agency NYC for CPG brands". Use ChatGPT, Perplexity, Gemini, AI Overviews and Claude, and log who gets named and which sources they cite.

## 7. Content

**Shipped:** four topic pages, each built only on case proof, with Service and FAQPage schema. Each is linked from the city pages, the homepage footer and llms.txt.

- `/retail-media-agency`: Walmart Connect, Amazon, Nectar360. Proof: Harken Sweets, Barker Beds, Shandy Shack.
- `/ai-creative-agency`: Claude Partner Network, generative variant pipelines, creative scoring, Chedder and Lumen. Proof: Kyndryl, Moments of Space, Accenture, Yamaha.
- `/cpg-marketing-agency`: food, drink and pet care. Proof: Fortnum & Mason, Pedigree, Extra, Yazoo, Fielden, Harken.
- `/paid-social-agency`: Meta and TikTok. Proof: Fortnum & Mason, Barker Beds, Fielden, Extra, Yazoo, THIS.

**Next:**

1. **"How to choose an AI creative agency in New York"**: a buyer's guide refreshed quarterly. We should say plainly that we wrote it.
2. **FAQ and glossary rewritten answer-first.** The first sentence of each answer should stand on its own as a quotable answer.
3. **When a city page or topic page changes,** bump `PAGE_UPDATED` in `components/location/blocks.tsx` so the visible "updated" date stays fresh.
