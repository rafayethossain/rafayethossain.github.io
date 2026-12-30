---
layout: post
title: "Kano Analysis: A Practical Guide to Prioritizing Requirements"
subtitle: "How to separate must-haves, performance features, and delighters using the Kano model."
last-updated: 2026-12-13
last_modified_at: 2026-12-12
tags: [business system analysis, system analysis, business analysis, kano analysis, requirements prioritization]
image: /assets/img/diary.png
bigimg: /assets/img/back.gif
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/diary.png
cover-img: /assets/img/cover.jpg
related_posts:
  - url: "/2019-04-05-Mastering-Requirement-Analysis-Using-MoSCoW-Method/"
    note: "a simpler prioritization approach."
  - url: "/2019-04-04-Requirement-Analysis-Guidelines/"
    note: "the broader analysis process."
  - url: "/2019-03-30-Requirement-Elicitation-Complete-Guidelines/"
    note: "gather the customer input Kano needs."
  - url: "/a-b-testing-for-business-analysts/"
    note: "validate feature ideas with real data."
topic: "Business Analysis"
permalink: "/2019-04-07-Mastering-Requirement-Prioritizing-Using-Kano-Analysis/"
date: 2019-04-07
author: "Rafayet Hossain"
description: "How to run a Kano analysis study, classify must-be, performance, and delighter requirements, and use the results to prioritize a backlog."
categories: [business analysis, requirements]
canonical_url: "https://rafayethossain.github.io/2019-04-07-Mastering-Requirement-Prioritizing-Using-Kano-Analysis/"
meta_keywords: "kano analysis a practical guide to prioritizing requirements, business system analysis, system analysis, business analysis, kano analysis, requirements prioritization"
---
As a business analyst, one of your most important tasks is prioritizing requirements. This means identifying the most critical requirements for a project and allocating resources to meet them. Requirement prioritization is a complex process, and there are many methods you can use. This guide introduces Kano Analysis, a method for requirement prioritization that can help you make better decisions. For the basics, see [An Introduction to Business Analysis](/2019-01-22-Introduction-to-Business-Analysis/). You can also compare this with the [MoSCoW Method](/2019-04-05-Mastering-Requirement-Analysis-Using-MoSCoW-Method/).



## What is Kano Analysis?

Kano Analysis is a technique for requirement prioritization developed by Japanese researcher Noriaki Kano in the 1980s. It is based on the idea that not all requirements are created equal - some requirements are essential, while others are simply nice to have. The Kano model categorizes requirements into five categories: must-have requirements, performance requirements, attractive requirements, indifferent requirements, and reverse requirements. Each category represents a different level of importance, and understanding these categories can help you make better decisions about which requirements to prioritize.

## Why is Kano Analysis important for business analysis?

It separates "users expect this" from "users would love this," a distinction MoSCoW alone cannot make. That prevents two errors: gold-plating basics while missing expected table stakes, and dismissing delighters that competitors already treat as normal.

## Understanding the Kano Model

The Kano model categorizes requirements into five categories:

**Must-be requirements:** Expected basics. Present and working, users are merely neutral; absent or broken, they are very dissatisfied. (Call them "must-be," not "must-have," to avoid confusion with MoSCoW Musts.)

**One-dimensional (performance) requirements:** Satisfaction rises with fulfillment and falls without it: the more, the better (up to a point).

**Attractive requirements:** Unexpected delights. Present, users are pleased; absent, they are not dissatisfied, because they never expected them.
**Indifferent Requirements:** These are requirements that have little or no impact on the project. They are neither good nor bad.

**Reverse requirements:** For at least one segment, having the feature *reduces* satisfaction (some users dislike what others love). Handle by segmenting or gating; do not ship universally on majority vote alone.

## Benefits of Using Kano Analysis

One of the key benefits of using Kano Analysis is that it can help you make better decisions about which requirements to prioritize. By categorizing requirements into different levels of importance, you can ensure that you're allocating resources to meet the most critical requirements first. This can help you achieve better project outcomes and increase stakeholder satisfaction.

Another benefit of Kano Analysis is that it can help you identify which requirements are essential, and which are simply nice to have. This can help you avoid over-investing in requirements that are not critical to the success of the project, and instead focus on those that will make the biggest impact.

## Step-by-step: running a Kano study

Kano classification comes from **paired questions**, not a 1–5 importance rating. For each candidate feature, ask both:

- **Functional:** "How would you feel if the product *had* this feature?"
- **Dysfunctional:** "How would you feel if the product *did not* have this feature?"

Each question offers five answers: *I like it / I expect it / I am neutral / I can tolerate it / I dislike it.* (Weaker variants shorten the scale; keep the wording consistent within a study.)

1. **List candidate features** from research and elicitation (see [The Art of Elicitation](/2019-03-30-Requirement-Elicitation-Complete-Guidelines/)). One feature per pair; compound features ("fast and pretty") corrupt the answers.
2. **Ask both questions** for every feature (online survey or interview). Expect the questionnaire to roughly double in length; that is the method's cost.
3. **Classify each response pair** with the evaluation table. Common patterns:

| Functional | Dysfunctional | Category |
|---|---|---|
| I expect it | I dislike it | Must-be |
| I like it | I dislike it | One-dimensional |
| I like it | I am neutral | Attractive |
| I am neutral | I am neutral | Indifferent |
| I dislike it | I expect it | Reverse |

Illogical pairs (for example "I like it" both ways) are **Questionable**; discard or re-ask, since they usually signal a misunderstood feature.

4. **Aggregate per feature** (most frequent category). Check segment differences before averaging them away: a feature that is Attractive for one segment and Reverse for another needs segmentation, not a global vote.
5. **Prioritize with the categories:** secure Must-bes first (entry-level expectations), then One-dimensional items by value/effort, then Attractive items as differentiators within capacity. Indifferent items are deprioritization candidates. Kano tells you *satisfaction dynamics*; it does not estimate effort, so combine it with [MoSCoW](/2019-04-05-Mastering-Requirement-Analysis-Using-MoSCoW-Method/) or cost/benefit analysis for sequencing.
6. **Validate and revisit:** walk the classification past stakeholders, and re-run periodically; categories drift as expectations rise (today's delighter becomes tomorrow's baseline).

## Worked example (hypothetical)

For a support-ticket app, the team surveys the paired questions for candidate features:

- **"Office-hours notifications off"**: Functional: like; Dysfunctional: dislike → **One-dimensional** for support leads, **Reverse** for night-shift staff. Decision: ship with a per-user toggle, not a global default.
- **"Auto-suggest a reply summary"**: Functional: like; Dysfunctional: neutral → **Attractive**. Decision: pilot it after Must-bes; absence will not anger users yet.
- **"Dark mode"**: Functional: neutral; Dysfunctional: neutral → **Indifferent** for this audience. Decision: deprioritize despite internal enthusiasm.

No real company is claimed here; the point is the paired answers, not the ratings.

### Best Practices for Successful Kano Analysis

To ensure successful implementation of Kano analysis in requirement prioritization, here are some best practices to follow:

- Involve stakeholders from the beginning
  Involve stakeholders from the beginning to ensure that their needs and expectations are met.

- Use a data-driven approach
  Use data and analysis to prioritize requirements rather than relying on assumptions or opinions.

- Communicate effectively
  Effective communication is crucial to ensure that everyone understands the results and their implications.

- Regularly review and update the prioritized requirements list
  Review and update the prioritized requirements list regularly to ensure that it aligns with changing needs and expectations.

## Challenges of Using Kano Analysis

One of the main challenges of using Kano Analysis is that it can be difficult to categorize requirements accurately. It's important to understand the different categories and what they represent, and to work closely with stakeholders to ensure that their needs are being accurately represented.

Another challenge is cost: paired questions double item count, so long feature lists need sampling or splitting across respondents. Categories also drift as competitors normalize yesterday's delights, so a Kano result has a shelf life. None of this makes Kano wrong; it means budget for a focused study (few, well-defined features) instead of rating your entire backlog.

Kano analysis is useful when you need more than a simple high/medium/low list. It helps the team see which features are basic expectations, which improve satisfaction linearly, and which can pleasantly surprise users.

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 200" width="680" role="img" aria-label="Six Kano categories in a grid: Must-be, One-dimensional, Attractive, Indifferent, Reverse, and Questionable, each with its one-line meaning." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs><rect x="40" y="25" width="190" height="64" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="135.0" y="45" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Must-be</text><text x="135.0" y="61" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">absence angers</text><rect x="245" y="25" width="190" height="64" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="340.0" y="45" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">One-dimensional</text><text x="340.0" y="61" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">more is better</text><rect x="450" y="25" width="190" height="64" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="545.0" y="45" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Attractive</text><text x="545.0" y="61" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">presence delights</text><rect x="40" y="110" width="190" height="64" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="135.0" y="130" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Indifferent</text><text x="135.0" y="146" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">no strong feeling</text><rect x="245" y="110" width="190" height="64" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="340.0" y="130" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Reverse</text><text x="340.0" y="146" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">love or hate it</text><rect x="450" y="110" width="190" height="64" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="545.0" y="130" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Questionable</text><text x="545.0" y="146" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">contradictory</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Kano categories from paired functional/dysfunctional answers, per segment, never averaged.</figcaption>
</figure>

## Try it on your project (40 minutes)

Run a miniature Kano study on five features of your own product area (label features F1-F5; respondents described by segment only, such as "new users" or "support staff"; no real names or organizations):

For each feature, ask the paired questions with these five answer options (I like it / I expect it / I am neutral / I can tolerate it / I dislike it):

- **Functional:** "If this feature were present, how would you feel?"
- **Dysfunctional:** "If this feature were absent, how would you feel?"

Record each respondent's pair, then classify each feature using the standard Kano evaluation table (for example: like + dislike = Attractive; expect + tolerate = Must-be; neutral + dislike = One-dimensional; like + like or expect + expect patterns land in Questionable when contradictory; use the table in this post to classify, do not eyeball it).

| Feature | Functional answers (tally by segment) | Dysfunctional answers (tally by segment) | Kano category per segment | Action |
|---|---|---|---|---|
| F1 | | | | |
| F2 | | | | |
| F3 | | | | |
| F4 | | | | |
| F5 | | | | |

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Classification groundedness | Features with a category derived from the evaluation table / 5 | 5/5 table-derived, per segment; a feature that is Must-be for one segment and Attractive for another stays split, never averaged |
| Drift check | Date of this study; re-run date set (Kano categories drift as expectations rise) | Re-run scheduled; last study's categories compared, movers explained |

**Insight:** Kano's counter-intuitive core is that absence and presence are asymmetric: the same feature can delight when present and enrage when absent (One-dimensional), or delight when present and barely register when absent (Attractive). A single "how important is this feature, 1-5?" question cannot see that asymmetry, which is why the paired questions exist.

## Sources and further reading

- [How to Prioritize Requirements with the MoSCoW Method](/2019-04-05-Mastering-Requirement-Analysis-Using-MoSCoW-Method/): a simpler prioritization approach.
- [Requirements Analysis: A Practical Guide for Business Analysts](/2019-04-04-Requirement-Analysis-Guidelines/): the broader analysis process.
- [Requirements Elicitation: Practical Techniques and Guidelines](/2019-03-30-Requirement-Elicitation-Complete-Guidelines/): gather the customer input Kano needs.
- [A/B Testing for Business Analysts](/a-b-testing-for-business-analysts/): validate feature ideas with real data.

{% include blog-footer.html %}
