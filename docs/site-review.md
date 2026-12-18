# Maxsash Studio website review

**Owner review pending · 19 December 2026 · [live site](https://www.maxsash.com/) v1.5.0**

Keep the sea. Let a shop owner or researcher identify the offer, find relevant work and
contact Yash without exploring the sea. These [proposals](follow-ups.md#website-review)
await owner review. Existing [decisions](decisions.md) still apply.

## What people actually said

The tables combine both public snapshots and the owner's copies, including replies.
D4 and D5 summarise earlier comments now marked removed. These opinions cannot measure demand.

### [Website feedback](https://www.reddit.com/r/websitefeedback/comments/1xaj4o5/built_my_website_around_a_creative_vision_would/)

[Original link](https://www.reddit.com/r/websitefeedback/comments/1xaj4o5/comment/19rld08tnb2ci/?context=3).
The full thread and supplied copy cover eight outside contributors.

| Ref | Visitor reaction | Proposed response |
| --- | --- | --- |
| W1 | The first impression was an ocean-loving mathematician. | Make web development the headline. |
| W2 | Scrolling sounded good, but the page felt busy. | Keep the cues and shorten the pitch. |
| W3 | The sound resembled typing. Sperm whale clicks might fit the setting better. | Identify the distracting cue before testing another sound. |
| W4 | Clean, polished and distinctive. The cursor footprints added personality. Top text felt small. | Keep the shore and increase essential type. |
| W5 | Project presentation and the ocean stood out. The contact action needed more emphasis. | Give Contact the strongest visual weight. |
| W6 | Strong figures for businesses and deployments, memorable sea. The service line sat low and View work was tiny. | Put both paths with the offer and lead Work with results. |
| W7 | The mix of type felt generated. On clarification, face choices, weights and sizes all contributed. | Simplify the hierarchy before changing fonts. |
| W8 | A visitor guessed nautical objects or trips and found the visual ambition unconvincing. | Test whether a stranger can name the service. |
| W9 | The headline felt odd. | Keep the phrase as a signature. |

### [Design critiques](https://www.reddit.com/r/design_critiques/comments/1xak1h7/built_my_studios_website_around_a_creative_vision/)

| Ref | Visitor reaction | Proposed response |
| --- | --- | --- |
| D1 | Excess wording felt machine-written and buried the point. | Cut generic openings. Keep decisions and evidence. |
| D2 | The design was appealing but felt AI-made. In a follow-up, the gull felt especially human. | Preserve small authored details. Let Yash tell the story of a choice. |
| D3 | The diagrams, projects and process felt overwhelming. Separate pages for diagrams and demos were suggested. Having to scroll through the drawing was frustrating. | Use existing case pages for depth and make bypassing the drawing obvious. |
| D4 | Earlier snapshot, since removed. Test the offer, audience and one-tap contact on a phone. Show the person and two or three projects. Hide generated posts during rewrites. | Test the existing three client projects and decide the fate of each public URL. |
| D5 | Earlier snapshot, since removed. Desktop Chrome made the art memorable but the service secondary. Put availability and the person by a button. Explain outcomes before technical diagrams. | Pair the offer with a named contact and put the result above each drawing. |

**Owner context.** Yash wants to keep the artwork and give the business more prominence.
His replies acknowledged type size, consistency, brevity and contact visibility. He described
small businesses managing daily work and scholars preparing a product for sale. He also described
AI assistance, plans to rewrite the copy himself and an intention to take down generated posts.
He designed the local sky, moonlit water, worn boat, slowing sea and gull deliberately.

## Independent assessment

**Overall 7/10.** Editorial judgement for a prospective client. I read the public homepage,
[Notebook](https://www.maxsash.com/blog), [portfolio](https://ctrl-alt-yash.github.io/portfolio/)
and project sources, and inspected isolated production captures in headless Chrome.
Phone sizes are emulated. No field speed, conversion lift or accessibility conformance is implied.

| Area | /10 | What I saw |
| --- | --- | --- |
| First impression | 6 | I can recall the three words and cutter immediately. I have to read the caption to know what I can commission. |
| Visual design | 9 | The sail, engraved portrait and measured drawings make the studio recognisable across sections. |
| Hierarchy and layout | 5 | At 390 × 844, Work spends about 620 px before the first drawing. The first quantified result starts around 1,440 px into Work. |
| Typography | 6 | At 390 px the title is 78 px and the offer 12.16 px. At 320 × 568 the offer drops to 11.2 px while the Work heading stays at 56 px. |
| Colour and contrast | 7 | Ink on paper and cream on blue read well. Daytime wave highlights cross small copy. The heading check excludes the sea. |
| Navigation | 7 | Work and Contact are already direct links. The staged touch screen hides the bottom View work link and shows Next first. |
| Contact and trust | 6 | Play waves gets the outlined button. Contact has the same weight as other links. Once there, email, copy and WhatsApp are clear. |
| Mobile | 6 | The boat fits on short screens, but a swipe changes scenes before it moves down the page. The first drawing precedes its explanation. |
| Accessibility | 8 | Skip link, pause, still and fallback views help. A 44 px high link can still have a hard-to-read label. |
| Brand consistency | 9 | Sea, engineering drawings and chart paper feel related. Repeated slogans weaken the direct voice of the project details. |

## Proposed changes in order

### 1. The first screen

**Draft for Yash to edit** (W1, W4–W9, D4–D5). Keep the mark and cutter. Try this reading order.

> **Websites and web apps, built end to end.**\
> I’m Yash. I help small businesses manage daily work and researchers turn prototypes into products.\
> **Contact Yash** · View work\
> Sea. Ship. _Math._

Use the existing availability line next to Contact and keep backend and real-time expertise
visible. Confirm the researcher wording with Yash. The five projects do not establish a
researcher case study. On short screens, trim supporting copy first. Reserve space for the sail.
Use the current Work and Contact anchors. One tap reaches the channel choices, a second opens
email or WhatsApp. No extra form. Keep Play waves operable and visually quieter.

In `components/observatory/Hero.tsx` reuse `content/site.ts`. In `Observatory.module.css`,
give the actions their own interactive area. The intro ignores pointer events and fades.
An invisible link must never receive focus. In staged mode test a direct Work link from Sea
alongside the option to explore Drawing. Preserve the [approved timings](decisions.md#mobile-hero).
If the stronger bypass still feels forced, ask the owner about native scrolling with an optional
drawing control before changing gestures.

### 2. Let clients recognise their problem

W5 and W6 value the projects. D3 and D5 explain why they take effort. In `components/Work.tsx`,
try “Selected work” and drop the repeated project inventory. In `components/ProjectFeature.tsx`
place the result and case link ahead of the diagram in reading order. Keep the three drawings,
two personal rows and Velora lead for the first test. Use the existing detail pages for depth.

| Card | Lead with this evidence from [project content](../content/projects.ts) |
| --- | --- |
| [Velora Rights](https://www.maxsash.com/work/velora-rights) | In one month, search brought the law practice a new client and five internship applications. The owner can publish without a developer. |
| [Business operations](https://www.maxsash.com/work/business-operations) | Four businesses with teams of 2–12 joined. An owner can set a daily price once and use it across the business. |
| [Intrusion detection](https://www.maxsash.com/work/intrusion-detection) | Operators see alerts beside live video. The system was deployed at five sites over a year and a half. |

The case pages already put proof before the figure. Keep the brief and outcome framing there.
If the homepage still feels long, test smaller diagrams there with full-size versions on the
case pages. The [portfolio](https://ctrl-alt-yash.github.io/portfolio/) serves recruiters.
Try opening About with “I’m Yash. When you contact Maxsash, you’re talking to the person who
writes the code.” Keep the handover detail in Contact so clients know they get the accounts
and source code. Retain the concise invitation to send an idea, audience and target date.

### 3. Put Yash’s voice back in the Notebook

For D1, D2 and D4, start with the three notes featured on home. Each of the eight Markdown
notes has a closing maxim. Try ending with a decision or an unresolved question Yash remembers.
For example, the screenshot and computed style disagreeing in note 08 is a stronger ending
than another general rule. Check the two original essays separately with their existing approval.

Prefer rewriting in place. If Yash wants text offline immediately, consider an honest interim
editorial notice at the same URL with revised metadata and listings. Switching a live note to
draft alone makes it a production 404 and breaks the [URL contract](../AGENTS.md#versioning).
Agree the exact slugs and treatment first. Check internal links, article navigation, sitemap,
structured data, preview cards and indexing together. Nothing has been withdrawn.

### Brand guardrails

The posts disclosed AI use. W7 flagged type variety, D1 flagged writing and D2 loved the gull.
Nobody singled out the palette. My concern is the repeated tiny label, oversized slogan and
explanation. At 1440 px, “Ideas, made tangible” gets 130 px and “Written as I build” gets 122 px.
At 390 px the Notebook label gets 7.52 px. Vary the composition by what visitors need to read.

| Element | First test with the existing [tokens](../app/globals.css) |
| --- | --- |
| Display | Keep Montagu Slab at 450. Try 40–48 px for the mobile offer and 30–36 px for section headings. Keep the gold slant on _Math._ |
| Text | Rethink Sans 400 at 16–18 px. Try 14–16 px medium navigation and controls in sentence case. The phone nav is 10.08 px today. Reserve Reddit Mono for data and code. |
| Work | Let “Velora Rights” lead, followed by the search result and drawing. Use the pennant rule to mark the result. Keep technical labels inside drawings. |
| Contact | Try deep ink on a solid sail-cream link (10.50:1) beside underlined Work. Give the blue panel to Contact and test a ruled paper index for the home Notebook. Keep the separate blog design. |
| Colour | Ink on paper is 10.42:1, cream on day blue 5.33:1 and night ink on night paper 14.86:1. Gold on day blue is 3.73:1. Use cream for small labels. These are solid pairs only. Check moving highlights behind the offer across seeds. |
| Signature | Keep the sail, gull and shore footprints. Let Yash explain one decision, such as why the sea slows at rest, in the Notebook. W2 and W3 differ on sound. Listen before retuning and preserve mute, pause, reduced motion and privacy controls. |
