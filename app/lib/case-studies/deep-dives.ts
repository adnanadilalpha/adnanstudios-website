/** Extra narrative blocks to reach 1,000–1,500 words without inventing metrics. */
export const deepDives: Record<
  string,
  Array<{ heading: string; body: string }>
> = {
  deaftawk: [
    {
      heading: 'Why enterprise accessibility is a product problem',
      body: `Accessibility products often stall when the experience is treated as a compliance checkbox rather than an operational system. DeafTawk’s users do not get a second chance at a moment of need: if an interpreter cannot be reached quickly, trust collapses for the person requesting help and for the institution that promised coverage. That is why connection latency and status clarity were not cosmetic UX issues—they were the product.

Enterprise buyers also evaluate tools differently from consumer users. They ask who is online, which languages are covered, how failures are handled, and whether usage can be reported. Designing only for the video session would have left DeafTawk unable to sell into telecom, government, and retail programs that require proof of reliability. The redesign therefore treated the session and the enterprise dashboard as one system with two audiences sharing a single performance promise.`,
    },
    {
      heading: 'Designing for trust under time pressure',
      body: `When wait times previously stretched toward an hour, every ambiguous screen made the wait feel longer. The design response was to reduce uncertainty: show what is happening, what happens next, and when the user should expect a human interpreter. Those patterns sound simple, but they require careful empty states, loading language, and failure recovery so the product never looks abandoned mid-request.

Zero Handoff mattered because those states are easy to lose in translation. A separate engineering team receiving static mocks often ships a happy path and improvises the rest. Keeping design ownership through production detail meant the edge cases that protect trust were specified and implemented with the same intent as the primary flow.`,
    },
    {
      heading: 'What “shipped” meant for this engagement',
      body: `Shipping here meant a coherent product experience that could support institutional rollout—not a single marketing page. Rollout support and dashboard surfaces were part of making DeafTawk feel like infrastructure. Public outcomes include serving 68,000+ users, working with 3,200+ interpreters, reporting US$1.5M FY23 revenue, about 25% month-on-month growth, and cutting interpreter wait time from about 60 minutes to under 30 seconds.`,
    },
  ],
  quizwiz: [
    {
      heading: 'Teachers do not need another AI demo',
      body: `EdTech fails when generation looks impressive in a launch video and falls apart in a Sunday-night prep session. QuizWiz had to respect how teachers already work: they have source material, they need editable questions, and they assign work inside Google Forms or Google Classroom. If any of those steps feel brittle, the AI layer becomes a distraction instead of a time saver.

That is why the product narrative emphasizes inputs teachers recognize—text, a URL, or a PDF—and an editable middle stage before export. The AI is a draft engine, not an authority. Design choices around review, formats, and library reuse exist to keep educators in control of assessment quality.`,
    },
    {
      heading: 'Client context that stays specific',
      body: `QuizWiz was built for OneScreen. That client relationship matters for positioning, and this case study claims what the product achieved: the generation workflow, roughly 60,000 monthly visits, 1,000+ active users, a 4.7 rating, and the client perspective from OneScreen CTO Muhammad Ashar.

The one-month timeline for the documented design engagement forced prioritization. Feature prioritisation focused on the ingest-edit-export loop rather than expanding into every possible classroom workflow on day one.`,
    },
    {
      heading: 'Zero Handoff in a short engagement',
      body: `Short timelines punish handoffs. Prototypes, UI decisions, and production behavior had to stay aligned so teachers would not hit mismatches between promised flows and shipped screens. Zero Handoff kept Figma intent connected to what educators actually click—especially around export paths where a small interaction bug can erase the value of generation entirely.`,
    },
  ],
  stock: [
    {
      heading: 'Privacy is the product boundary',
      body: `Subscriber-only FinTech experiences live or die on access clarity. If a visitor can glimpse member tools, trust in exclusivity drops. If a legitimate subscriber hits confusing gates, retention drops. MWS required an experience that made the boundary obvious: authentication first, then member workflows for dashboards, tickers, and related tools.

Because the release environment was constrained, design and implementation had to proceed without the luxury of wide open staging feedback loops. That constraint is exactly where Zero Handoff helps—fewer people need access if one person owns Figma through production.`,
    },
    {
      heading: 'Traction that matches a paid subscriber product',
      body: `Outcomes for this write-up: 142+ paid users, a 1,000+ Stack Overflow subscriber increase, and $10k+ in revenue. Those numbers sit alongside the shipped product surfaces—Momentum Pulse Check, ticker detail, portfolio performance, and Ask MWS—so the case study shows both craft and commercial proof.

The product remains gated for paying members only, so this case study does not publish a public live link; the screens document what subscribers actually use.`,
    },
    {
      heading: 'Screens as evidence of craft',
      body: `Latest product captures show the Pulse Check dashboard, ticker Quick Read, portfolio performance tables, and Ask MWS AI chat. They are evidence of the shipped UI language—dense market data that stays scannable—paired with the traction metrics above.`,
    },
  ],
  moodia: [
    {
      heading: 'Multi-audience mental health products are hard',
      body: `Mental-health platforms fail when they speak only to patients, only to clinicians, or only to partners. Moodia needed a UK-facing experience that could hold all three without sounding clinical to the wrong audience or promotional to people seeking care. Privacy and consent could not be footer footnotes; they had to shape information architecture.

Adnan’s dual role as CTO and Product Designer compressed decision time. Technical feasibility and UX intent moved together, which is the practical meaning of Zero Handoff on a founding-team timeline: the person designing the trust model also owned how it would ship in Flutter web.`,
    },
    {
      heading: 'Beta as the goal, not a slogan',
      body: `“Took it to beta fast” is a process outcome with a clock on it: six weeks from design through Flutter web build. Beta exists to learn from real users. The work prioritized a coherent multi-audience platform experience that could be tested, rather than an endless pre-launch brand exercise.

Early beta feedback showed a 98% user trust score and 5.2-minute average sessions—signals that the privacy-first architecture and calm UI were landing with the people Moodia needed to serve.`,
    },
    {
      heading: 'Ownership across design and build',
      body: `The Product Team quote already stored in this repository captures the outcome: one product, not three websites stitched together. What remains firmly in scope: UK mental-health context, CTO + Product Designer ownership, Flutter web delivery, and a fast path to beta with measurable trust and engagement.`,
    },
  ],
  'pencils-before-pixels': [
    {
      heading: 'Advocacy sites need evidence, not vibes',
      body: `Pencils Before Pixels speaks to parents concerned about classroom screen time in Omaha’s Westside community. The site has to carry research, local data, and action paths without tipping into panic. Parents deciding whether to opt out of one-to-one devices deserve calm hierarchy, readable data, and clear next steps.

Content architecture separates mission, findings, Nebraska/Westside data, resources, and opt-out guidance so visitors can enter at different depths. A parent who only needs opt-out help should not be forced through an academic paper; a parent preparing for a board conversation should still find citable material.`,
    },
    {
      heading: 'WD Awards nominee — wording matters',
      body: `The project was recognized as a WD Awards nominee. This case study deliberately does not call it a winner or claim Website of the Day as an award received. Nominee language is the accurate public status and should stay that way in SEO titles, body copy, and AI-facing summaries.

Recognition is useful social proof, but the primary product story remains the advocacy job: help parents understand how screens affect learning and what they can do next.`,
    },
    {
      heading: 'Zero Handoff for content-heavy marketing',
      body: `Data-heavy advocacy sites often break when design and implementation diverge—charts clip, mobile typography collapses, and CTAs drift. Designing in Figma and shipping in Next.js on pencilsbeforepixels.org kept those surfaces coherent. The live site is the source of truth for visual outcome.`,
    },
  ],
  dubdubai: [
    {
      heading: 'Marketplace UX is trust plus density',
      body: `Classifieds marketplaces compress a lot of intent into small cards: price, place, category, and credibility. DubDubai serves UAE users listing and browsing across categories. Free listings and location-aware browsing set the bar for what good design must support.

The engagement focused on making listing and discovery feel reliable on mobile while keeping dense grids scannable. The live product at dubdubai.com is the visual proof of that work.`,
    },
    {
      heading: 'Compliance and content guidelines are product surfaces',
      body: `Marketplaces are not only grids of listings. Terms and content guidelines shape what can be sold and how disputes are framed. Design that ignores policy surfaces creates a false sense of a “clean” app that fails legal and trust requirements. This write-up treats those public policy pages as part of the product landscape alongside trading UI.`,
    },
    {
      heading: 'What shipped for DubDubai',
      body: `Adnan Studios contributed product design for marketplace UX/UI—listing creation, category browsing, discovery filters, and trust surfaces—under a Zero Handoff approach. The result is a clearer path for UAE buyers and sellers across cars, property, jobs, and general classifieds.`,
    },
  ],
  hourcess: [
    {
      heading: 'A studio product, not a client slide',
      body: `Hourcess is Adnan Studios’ own anti-scroll iOS app. Presenting it as a studio-built product is intentional: it shows end-to-end ownership from product thesis to App Store listing and waitlist site. The idea differs from typical blockers—pause and choose an alternative instead of only restricting apps.

Building in public shaped the process. Beta recruitment through the waitlist site invited people who would actually use the app. App Store screenshots became part of the product story, not a disconnected marketing chore.`,
    },
    {
      heading: 'What is live today',
      body: `Hourcess is live on the App Store under developer Adnan Adil (app id 6805960292), and the waitlist/marketing site is live at https://hourcess.vercel.app. The stack is Figma for product UI, SwiftUI for iOS, and Next.js on Vercel for the waitlist site.

That split gives buyers evaluating Adnan Studios a clear mobile product narrative: thesis, design, implementation, and distribution owned by one person.`,
    },
    {
      heading: 'Zero Handoff as founder-builder practice',
      body: `On client work, Zero Handoff means one studio owns Figma through production. On Hourcess, it means the founder-designer-developer loop is unbroken. Decisions about reflection UX, streak motivation, and App Store presentation were made by the same person who implemented them in SwiftUI. The case study exists to show that loop in public.`,
    },
  ],
}
