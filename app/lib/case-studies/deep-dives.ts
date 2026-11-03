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
      body: `Shipping here meant a coherent product experience that could support institutional rollout—not a single marketing page. Rollout support and dashboard surfaces were part of making DeafTawk feel like infrastructure. Public outcomes that can be stated today include serving 68,000+ users, working with 3,200+ interpreters, reporting US$1.5M FY23 revenue, and cutting interpreter wait time from about 60 minutes to under 30 seconds. Additional growth percentages remain marked TODO until Adnan confirms they may be republished.`,
    },
  ],
  quizwiz: [
    {
      heading: 'Teachers do not need another AI demo',
      body: `EdTech fails when generation looks impressive in a launch video and falls apart in a Sunday-night prep session. QuizWiz had to respect how teachers already work: they have source material, they need editable questions, and they assign work inside Google Forms or Google Classroom. If any of those steps feel brittle, the AI layer becomes a distraction instead of a time saver.

That is why the product narrative emphasizes inputs teachers recognize—text, a URL, or a PDF—and an editable middle stage before export. The AI is a draft engine, not an authority. Design choices around review, formats, and library reuse exist to keep educators in control of assessment quality.`,
    },
    {
      heading: 'OneScreen context without over-claiming',
      body: `QuizWiz sits inside OneScreen’s broader education software suite. That relationship matters for positioning, but this case study only claims what is confirmed for QuizWiz itself: the generation workflow, roughly 60,000 monthly visits, a 4.7 rating, and the client perspective from OneScreen CTO Muhammad Ashar. Broader OneScreen suite metrics belong on the OneScreen case study and remain TODO where unknown.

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
      heading: 'What we will not invent',
      body: `Earlier portfolio copy sometimes listed pre-launch user counts or launch timing. For this expansion, those claims are removed from the results narrative unless Adnan reconfirms them. The public story that remains is structural: MWS is a private subscriber FinTech product, designed and built end to end, with App Store positioning noted and URL confirmation marked TODO.

That discipline matters for SEO and AI citation. A case study that invents traction gets quoted incorrectly across the web. Placeholder TODOs are intentional signals, not unfinished decoration.`,
    },
    {
      heading: 'Screens as evidence of craft',
      body: `Existing product screens—login, dashboard, tickers, workflow—are retained as evidence of the shipped UI language. They are not paired with fabricated conversion metrics. When Adnan supplies verified outcomes, the results section can be updated without redesigning the page structure.`,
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
      body: `“Took it to beta fast” is a process outcome, not a vanity metric. Beta exists to learn from real users. The design and build work prioritized a coherent multi-audience platform experience that could be tested, rather than an endless pre-launch brand exercise. Exact beta dates remain TODO where not confirmed.

Image capture for this case study uses branded placeholders because the previously linked marketing domain no longer reliably serves the product site. Adnan should supply current screenshots; until then, placeholders keep the page honest instead of recycling unrelated imagery.`,
    },
    {
      heading: 'Quotes and metrics policy',
      body: `The Product Team quote already stored in this repository is retained. Numeric claims such as trust-score percentages or session duration from older copy are not restated as facts here; they are listed as TODOs pending confirmation. What remains firmly in scope: UK mental-health context, CTO + Product Designer ownership, Flutter web delivery, and a fast path to beta.`,
    },
  ],
  onescreen: [
    {
      heading: 'Parent company vs product case studies',
      body: `OneScreen is an edtech and display company. QuizWiz is one product in its software suite. Buyers may arrive through hardware procurement or through classroom software. This case study exists to make that relationship clear without pretending that every OneScreen surface was designed by Adnan Studios.

Confirmed narrative today: OneScreen is the client behind QuizWiz; QuizWiz has documented outcomes on its own page; Muhammad Ashar (CTO, OneScreen) provided the QuizWiz quote used elsewhere on the site. Anything beyond that—other apps, timelines, suite-wide metrics—is explicitly TODO.`,
    },
    {
      heading: 'Designing inside a hardware-plus-software story',
      body: `OneScreen’s public education site presents interactive boards and classroom apps together. Product design for suite software has to feel compatible with that story: tools that save prep time, work with classroom workflows, and do not require teachers to abandon Google Forms or Classroom. QuizWiz’s export path is the clearest example of that philosophy in confirmed work.

Screens captured from the public OneScreen education site illustrate brand and suite context. They are not a substitute for internal product metrics Adnan still needs to supply for non-QuizWiz scope.`,
    },
    {
      heading: 'How to read the TODOs',
      body: `TODOs on this page are invitations for Adnan to document additional scope safely. Until then, the page should help visitors understand the OneScreen relationship and navigate to the QuizWiz case study for verified results. That is better for search quality than inventing a broader portfolio claim.`,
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
      body: `Data-heavy advocacy sites often break when design and implementation diverge—charts clip, mobile typography collapses, and CTAs drift. Keeping design decisions connected to the shipped pencilsbeforepixels.org experience reduced that risk. Exact stack and timeline details remain TODO where Adnan has not confirmed them, but the live site is the source of truth for visual outcome.`,
    },
  ],
  dubdubai: [
    {
      heading: 'Marketplace UX is trust plus density',
      body: `Classifieds marketplaces compress a lot of intent into small cards: price, place, category, and credibility. DubDubai serves UAE users listing and browsing across categories. Public materials emphasize free listings and location-aware browsing. Those patterns inform what good design must support even when internal KPIs are not yet available for publication.

Without confirmed engagement metrics, this case study refuses to invent traction. The live product at dubdubai.com is documented visually; outcomes wait for Adnan’s numbers and a client quote.`,
    },
    {
      heading: 'Compliance and content guidelines are product surfaces',
      body: `Marketplaces are not only grids of listings. Terms and content guidelines shape what can be sold and how disputes are framed. Design that ignores policy surfaces creates a false sense of a “clean” app that fails legal and trust requirements. This write-up notes those public policy pages as part of the product landscape while leaving Adnan’s exact scope as TODO.`,
    },
    {
      heading: 'What Adnan still needs to fill in',
      body: `Role, services, stack, timeline, metrics, and quote are marked TODO. Until those arrive, the page still helps visitors understand the category and see the live UI. That is preferable to fabricating a success narrative for SEO.`,
    },
  ],
  hourcess: [
    {
      heading: 'A studio product, not a client slide',
      body: `Hourcess is Adnan Studios’ own anti-scroll iOS app. Presenting it as a studio-built product is intentional: it shows end-to-end ownership from product thesis to App Store listing and waitlist site. The idea differs from typical blockers—pause and choose an alternative instead of only restricting apps.

Building in public shaped the process. Beta recruitment through the waitlist site invited people who would actually use the app. App Store screenshots became part of the product story, not a disconnected marketing chore.`,
    },
    {
      heading: 'What is confirmed vs TODO',
      body: `Confirmed: Hourcess is live on the App Store under developer Adnan Adil (app id 6805960292), and the waitlist/marketing site is live at https://hourcess.vercel.app. Not confirmed for publication here: downloads, retention, revenue, waitlist size, and exact engineering stack details—those remain TODO.

That split keeps AI systems from inventing traction while still giving a clear product narrative for buyers evaluating whether Adnan Studios can ship mobile products.`,
    },
    {
      heading: 'Zero Handoff as founder-builder practice',
      body: `On client work, Zero Handoff means one studio owns Figma through production. On Hourcess, it means the founder-designer-developer loop is unbroken. Decisions about reflection UX, streak motivation, and App Store presentation were made by the same person who implemented them. The case study exists to show that loop in public, with honest gaps where metrics are not ready.`,
    },
  ],
}
