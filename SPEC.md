# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: `BRAND-001` merged in PR #3; `BUILD-002` A/B demo-order stores published; classmate comparison pending.
- Current feature: `BUILD-002` — two shared-code storefronts and persistent fake orders.
- Status: PR #5 merged and GitHub Pages publication verified December 3, 2026; final submission on hold; independent peer test pending.
- Next decision: launch choice after the same-shirt classmate comparison.

## Product boundary

The product is the same white T-shirt throughout the comparison. The baseline offers a size selector and temporary demo bag. No real orders, payment, accounts, or persistence. Keep product facts stable between directions; do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

The primary need guides the page. Give the secondary card one contrasting need to check that same page; keep both cards brief.

| Tiny card                             | Primary audience                                                            | Secondary audience                                                        |
| ------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Person in a concrete situation        | A fashion-conscious man preparing for an evening with friends               | A young professional attending an after-work networking event             |
| Goal or meaning they seek             | Feel put together without looking too casual or try-hard; stand out subtly  | Look polished and sophisticated without feeling overdressed or too formal |
| Concern before choosing               | A shirt that appears ordinary or effortful rather than clean and effortless | A shirt that reads either too informal or unnecessarily formal            |
| What the page should help them decide | Whether the shirt and fit support a polished night-out look                 | Whether the shirt can bridge smart-casual networking attire               |
| Evidence or assumption                | Assumption; not validated                                                   | Assumption; not validated                                                 |

## Early brand brief

| Decision                                 | Agreement                                                                                                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand name                               | Iced-T                                                                                                                                                    |
| One-sentence promise                     | Iced-T brings effortless style to the classic white tee, helping you look fresh, feel confident, and stand out without trying too hard.                   |
| Primary archetype: the brand's character | Ruler; Hero may support the character as needed                                                                                                           |
| Three voice traits                       | Confident, polished, effortless                                                                                                                           |
| One example line in this voice           | Never Loud. Always Noticed.                                                                                                                               |
| Learner's predicted audience effect      | The visitor may feel stylish, self-assured, and attracted by the idea that a simple white T-shirt can create a strong impression without trying too hard. |

## Visual decision

Compare two small hero previews before building the whole page. Hold the product, headline, supporting copy, and action identical. Use specific real design references and annotate visual choices, intended effect, and risk.

A simple original SVG wordmark is enough. Show small-size and one-color presentations; they may use the same asset when it works.

| Item                                              | Agreement or evidence                                                                                                                                               |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared headline / support / action                | “Never Loud. Always Noticed.” / “The classic white T-shirt. Effortless style for evenings, friends, and rooms where first impressions matter.” / “Choose your size” |
| Modernist preview, reference, and annotations     | [modernist.html](public/explorations/modernist.html); Josef Müller-Brockmann, [MoMA](https://www.moma.org/artists/4182-josef-muller-brockmann)                      |
| Postmodernist preview, reference, and annotations | [postmodern.html](public/explorations/postmodern.html); David Carson, [designer archive](https://davidcarsondesign.com/)                                            |
| Chosen direction and reason                       | Modernist; confidence through simplicity, clean layouts, minimal colors, and strong typography so standing out does not require flash                               |
| Original SVG logo                                 | [wordmark.svg](public/assets/wordmark.svg); ICED-T, black lettering, thin blue underline                                                                            |
| Monochrome and small-size variants                | Same SVG works as a one-color wordmark; black lettering presentation reviewed at navigation size                                                                    |
| Logo review at actual use size                    | Kept by learner after revised actual-size presentation                                                                                                              |
| Shared palette, typography, spacing, and assets   | Not chosen yet                                                                                                                                                      |

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle                | Actual copy or interaction                                                                   | Visitor benefit / factual support                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Reciprocity              | “Reveal a free evening styling tip” gives an optional one-layer, clean-shoe suggestion       | Uses advice as the offered value; no purchase condition or unsupported product claim       |
| Commitment / consistency | Voluntary “I want an effortless look” checkbox displays a matching simple styling suggestion | The next suggestion follows the visitor’s stated preference without enrollment or pressure |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color; the presentations may share one asset.
- The storefront and live style guide share CSS variables, typography, components, and assets; they do not drift into separate identities.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard/mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository; agreed decisions and actual evidence are saved here. The learner has approved keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files                                                                                                                              | Issue / PR                                                           | Actual checks and observations                                                                                                                                                                                                                  |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-001 | [Storefront](public/index.html), [style guide](public/styleguide.html), [logo](public/assets/wordmark.svg), and [SPEC.md](SPEC.md) | [Issue #2](https://github.com/Jovandon9/is117-brand-studio/issues/2) | Final `npm run check`: formatting passed, 7 server tests passed, and 10 Chromium/axe browser tests passed; learner observed a clean/trustworthy/demo-like first impression, selected the implementation, and reported keyboard/mobile behavior. |

## Later

No follow-up is selected. After keeping `BRAND-001`, choose one next cycle: perhaps a brand story, a supported fit guide, or richer demo-bag behavior. Agree its scope and add one new spec ID at that time.

## BUILD-002 — Build A/B

**Direct checkpoint link:** [Build A/B](https://jovandon9.github.io/is117-brand-studio/build-ab.html). Keep both live layouts, repository/setup, observed checks and choice at that link.

The December 1 task authorizes extending the original no-persistence baseline with browser-only fake orders. No real commerce is introduced. [Issue #4](https://github.com/Jovandon9/is117-brand-studio/issues/4) tracks size S/M/L/XL, integer quantity 1–10, a fictional $25 unit price, validation, reference/total confirmation, reload history and clearing. Product values are shared across A and B. These are assistant implementation choices for the requested comparison, not invented learner explanations.

A places product and checkout side by side on wide screens; B uses a sequential product/checkout layout. Keep existing brand content and assets identical. Product image and wordmark come from this repository; no new external image or font dependency. The live checkpoint contains the task/check plan and clearly distinguishes automated checks, assistant observations and pending classmate feedback.

## BUILD-002 publication and live check

December 3, 2026: [PR #5](https://github.com/Jovandon9/is117-brand-studio/pull/5) merged; [production CI and publication passed](https://github.com/Jovandon9/is117-brand-studio/actions/runs/47046050535). The direct [Build A/B checkpoint](https://jovandon9.github.io/is117-brand-studio/build-ab.html) records both live versions, setup, assistant checks and pending classmate observations.

Codex placed the same fake order in both layouts: Demo Shopper, M, quantity 2, $50.00. A: ICED-4912B4F0C3F84999; B: ICED-58F53F2B4BE746EE. Exact references and totals remained in the same browser's history after reload; B also displayed A's order. Missing size/name and quantity zero were rejected, then corrected input recovered. These are assistant observations, not a classmate test. Chase was asked to perform the uncoached comparison in [issue #4](https://github.com/Jovandon9/is117-brand-studio/issues/4). Jovan's launch choice and reason remain pending; Campus Marketplace activity does not supply T-shirt A/B test results.

## Review 4 — Improve — T-shirt (December 4, 2026)

Launch version: **A**, selected by Jovan. No classmate attempt has occurred. Jovan authorized AI-assisted testing; real-classmate observation, role swap, observation-based change and same-person retry remain pending.

The same [Build A/B record](https://jovandon9.github.io/is117-brand-studio/build-ab.html#improve-review) now records the technical review. Codex found that correcting size cleared the still-required blank-name error. The shared form now keeps unresolved validation errors visible after a submission attempt, with regression assertions in both layouts. Before-change live phone check: M, quantity 2, fictional name Review Four Demo, reference ICED-A89460BAEB9640A2, total $50.00; exact reference and total persisted after reload. No horizontal overflow at a 390 × 844 viewport. Post-change results and request to retry: [issue #4](https://github.com/Jovandon9/is117-brand-studio/issues/4). AI checks do not substitute for the assignment's real-classmate requirement.

## Review response — December 6, 2026 (#6)

[Chase's review #6](https://github.com/Jovandon9/is117-brand-studio/issues/6) recommends A and explicitly labels his L × 3 / $75.00 A/B reload checks as assistant-run. Retain Jovan's existing A choice. No Iced-T defect is reported; do not add a speculative code change or claim classmate acceptance. The [Build A/B record](https://jovandon9.github.io/is117-brand-studio/build-ab.html) links the feedback and separates reported checks from real peer work.

Codex acted on the reciprocal walkthrough request: Deep White Home → Shop the tee → size L, quantity 3 → Add to demo bag → Review simulated checkout → default fictional Demo Diver → Place simulated order. The confirmation reference ab0fa627-fd4c-4477-9d28-8f5515243ca0 and $84.00 survived reload and matched Order history. The offer was presented as a dive-inspired plain white tee, fictional $28 each, with no real payment/shipment. The direct task completed without a blocker; this is AI-assisted observation, not Jovan's personal clicks or a real-classmate role swap. Keep #6 open and request Chase's actual Iced-T A walkthrough/retry, including the existing validation improvement, before closing.

## DESIGN-003 — Ruler visual refresh

[Implementation issue #7](https://github.com/Jovandon9/is117-brand-studio/issues/7). Shared presentation overrides are in `public/ruler-store.css`. Local formatting and lint passed; 9 of 10 model/server tests passed, with the symlink fixture blocked by Windows permissions (EPERM). All 16 Chromium tests passed, including A/B validation, saved-reference/total reload, keyboard, mobile and axe checks. GitHub's Linux checks cover the remaining server fixture before release. Desktop/phone previews were assistant-observed, not classmate results.

December 8, 2026. AI implementation based on the existing Ruler brief: onyx (#11110f), champagne gold (#e4be73), and ivory (#f8f3e8). Both order layouts share `brand-tokens.css` and `checkout.css`; a serif headline and framed product stage give the existing white tee stronger visual hierarchy. The gold action and explicit selected-size state retain clear feedback. The original storefront and live style guide use the same palette tokens. Product, price, validation, storage key and order behavior are unchanged. These visual choices are AI-designed; no new learner explanation, classmate observation or conversion improvement is claimed.
