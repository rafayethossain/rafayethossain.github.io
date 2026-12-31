---
layout: post
title: "How to Write SMART User Stories and Epics"
subtitle: "A practical guide to writing clear user stories, epics, and acceptance criteria."
share-description: "How to write clear user stories, epics, SMART goals, acceptance criteria, and INVEST checks, with examples and a 2026 AI review workflow."
last-updated: 2026-12-31
last_modified_at: 2026-12-31
tags: [user stories, epics, agile, scrum, requirements, acceptance criteria, smart goals]
image: /assets/img/diary.png
bigimg: /assets/img/cover.jpg
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/diary.png
cover-img: /assets/img/cover.jpg
related_posts:
  - url: "/2019-03-03-What-is-Software-Requirements/"
    note: "the bigger requirements context."
  - url: "/2019-05-07-How-to-Write-SRS-Document/"
    note: "when you need more formal documentation."
  - url: "/2019-04-05-Mastering-Requirement-Analysis-Using-MoSCoW-Method/"
    note: "prioritize the backlog."
  - url: "/2019-04-04-Requirement-Analysis-Guidelines/"
    note: "refine stories before build."
  - url: "/user-stories-to-functional-specifications/"
    note: "turn stories into detailed specs."
  - url: "/2019-04-15-Creating-Effective-Use-Case-A-Step-by-Step-Guide-for-Software-Developers/"
    note: "compare story detail with a full use case."
topic: "Project Management"
permalink: "/2022-11-15-A-Beginners-Guide-to-Writing-SMART-User-Story/"
date: 2022-11-15
author: "Rafayet Hossain"
description: "How to write clear user stories, epics, SMART goals, acceptance criteria, and INVEST checks, with examples and a 2026 AI review workflow."
categories: [agile, requirements]
canonical_url: "https://rafayethossain.github.io/2022-11-15-A-Beginners-Guide-to-Writing-SMART-User-Story/"
meta_keywords: "how to write smart user stories and epics, user stories, epics, agile, scrum, requirements, acceptance criteria"
---
A good user story is short, but it still needs to be clear enough for a team to estimate, build, and test. This guide shows a practical way to write user stories and epics: state the user's goal, check the story with SMART, and agree on acceptance criteria before planning.

## Stories and epics

A user story is a short statement of what a user wants to achieve, written from that user's point of view: "As a [user], I want [goal] so that [benefit]." The card is only a starting point. The detail comes from conversation with stakeholders and from acceptance criteria agreed before the work is planned.

Treat the format as a prompt, not a form to fill mechanically. A clear sentence that names the user, the goal, and the benefit matters more than perfect wording. For the wider requirements context, see [What Are Software Requirements?](/2019-03-03-What-is-Software-Requirements/).

An epic is a larger feature or outcome that is too big for one user story. The team breaks it into smaller user stories, each of which can be planned and delivered in an iteration. If a piece of work already needs several stories to explain it, it is probably still an epic. Keep each story linked to its epic so progress toward the outcome stays visible; an epic is done when its stories are done, not when its first story ships.

## Writing user stories with SMART

SMART is a useful check, but apply it to the outcome and the plan, not just the sentence. Bill Wake, who coined INVEST for stories, uses SMART for tasks and goals: specific, measurable, achievable, relevant, and time-boxed. For a user story, that means the goal is specific, success can be checked with acceptance criteria, the work is small enough to finish, it supports the product goal, and delivery fits the sprint timebox. See Sources below.

### Five steps to write a SMART user story

1. **Name the user.** Use a real role (customer, salesperson, support agent), not just "user."
2. **State the goal and benefit.** "As a [user], I want [goal] so that [benefit]."
3. **Keep one outcome per story.** If you need "and" to connect two features, split the story.
4. **Check it with SMART.** Specific goal, measurable success, achievable size, relevant to the product goal, and realistic inside the sprint timebox.
5. **Add acceptance criteria.** Write the conditions that show the story is done, before estimation and planning.

Write the story in the user's words, avoid technical jargon in the story statement itself, and agree it with the customer or product owner. Stories are conversation starters, not tickets thrown over a wall, so refine them during backlog refinement and sprint planning rather than polishing them alone.

### Examples of SMART user stories

- As a customer, I want to be able to view my order history, so I can track my purchases.
- As a website visitor, I want to be able to search for products by name or category, so I can quickly find what I'm looking for.
- As a salesperson, I want to be able to view my sales metrics, so I can track my progress towards my goals.

### Check an existing story against SMART

Take the order history story and test each criterion:

| Criterion | Evidence in the story and its criteria |
|---|---|
| Specific | Names a customer, the order history view, and the purpose: tracking purchases. |
| Measurable | The acceptance criteria below make success checkable: list orders, filter by date, status, or product, and open order details. |
| Achievable | The story describes one outcome, so the team can assess whether it fits an iteration and size the work. |
| Relevant | Supports the customer's ability to track purchases and check order history. |
| Time-bound | Delivery is expected to fit the sprint timebox; if the goal has a real deadline, state it in the story or acceptance criteria. |

### Weak to rewritten: one example

The weak version below is an illustrative before version of the sales metrics example, not a real backlog item.

- **Weak:** "As a salesperson, I want a dashboard."
- **Rewritten:** "As a salesperson, I want to view my sales metrics, so I can track my progress towards my goals."

The rewrite names the role, narrows the request to viewing sales metrics, and states the benefit. It still needs acceptance criteria before the team treats it as ready.

## How to set acceptance criteria with an example

Acceptance criteria define the conditions that need to be met for a user story to be considered done. Acceptance criteria are often written in a specific format and are used to ensure that the development team and the customer have a shared understanding of what needs to be done.

Let's take a look at an example of acceptance criteria for the user story "As a customer, I want to be able to view my order history, so I can track my purchases":

- The user should be able to view all their previous orders.
- The user should be able to filter their orders by date, status, or product.
- The user should be able to view detailed information about each order, including the products ordered and the shipping information.

In Given/When/Then form, the same criteria read:

- **Given** a signed-in customer with previous orders, **when** they open their order history, **then** they can see their orders, filter by date, status, or product, and open an order to see its items and shipping information.

## Check story quality with INVEST

SMART checks the goal and the plan. INVEST checks whether the story itself is ready to plan. Bill Wake's criteria (see Sources) are:

- **Independent:** can be planned and built without overlapping another story.
- **Negotiable:** the card captures the essence; details are agreed in conversation, not fixed as a contract.
- **Valuable:** delivers a benefit to the user or customer, not only to the codebase.
- **Estimable:** the team can size it. If it cannot be estimated yet, refine it or agree on a short investigation first.
- **Small:** fits comfortably in an iteration. Split it if it behaves like several stories.
- **Testable:** acceptance criteria (or tests) can show whether it is done.

## Split and write epics

Breaking an epic into smaller user stories lets the team work on one feature or requirement at a time and deliver business value iteratively and incrementally. Use these steps:

1. Identify the high-level requirement or feature that the epic will represent.
2. Break the epic into smaller user stories that can be completed within an iteration.
3. Write each user story using SMART.
4. Define acceptance criteria for each user story.
5. Prioritize the stories based on business value and risk.

Map each story to its epic so progress toward the outcome stays visible. For example:

- **Epic:** Customers can purchase products online, from browsing to payment.
- **User Stories:**
    - As a customer, I want to be able to add products to my cart, so I can purchase multiple items at once.
    - As a customer, I want to be able to view my cart, so I can see the items I have selected.
    - As a customer, I want to be able to enter my billing and shipping information, so I can complete my purchase.
    - As a customer, I want to be able to review my order before finalizing the purchase, so I can make any necessary changes.

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 243" width="680" role="img" aria-label="Story anatomy stacked from epic outcome at the base through user story and acceptance criteria to the done check at the top." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs><rect x="70" y="25" width="540" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.95;stroke:var(--color-border)"/><text x="340" y="45" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Done check</text><text x="340" y="61" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">testable</text><rect x="90" y="77" width="500" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.81;stroke:var(--color-border)"/><text x="340" y="97" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Acceptance</text><text x="340" y="113" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">criteria</text><rect x="110" y="129" width="460" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.67;stroke:var(--color-border)"/><text x="340" y="149" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">User story</text><text x="340" y="165" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">one slice</text><rect x="130" y="181" width="420" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.53;stroke:var(--color-border)"/><text x="340" y="201" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Epic</text><text x="340" y="217" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">outcome</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Story anatomy: epic outcome, story slice, testable criteria, done check.</figcaption>
</figure>

## Using AI tools to critique and split user stories (2026 update)

AI can rewrite weak stories, test them against SMART and INVEST, draft Given/When/Then acceptance criteria, and suggest slices. It cannot decide real user value, priority, or what the product owner and team agree is in scope. Use approved tools from the [AI-era skills guide](/ai-era-skills-guide/) (map checked on 2026-12-26; access and data terms vary). ChatGPT, Claude, or Gemini can critique sanitized story drafts; Claude Projects or Gemini Notebook can keep approved product context if that use is permitted.

1. **Supply the story and its boundaries.** Give the sanitized draft, user role, product goal, known business rules, and constraints. Do not paste the raw backlog or customer data; use generic roles and labels.
2. **Ask for a SMART and INVEST critique plus criteria.** Require one-line evidence for each criterion and Given/When/Then criteria tied to an input. Where a rule is not supplied, require `OPEN QUESTION`; where a story holds several outcomes, ask for slices.
3. **Agree the story with the product owner and team.** Confirm value, priority, size, and testability. The team estimates; AI does not assign story points or priority. Hand the rewritten story to someone outside the conversation to check whether it can be tested without follow-up questions.
4. **Measure readiness and rework.** Track clarification questions, criteria changed after refinement, and time saved. Keep the prompt if stories reach a shared definition of ready with fewer follow-ups.

```
Context: Sanitized [product type] draft story, product goal, known rules, and constraints are below.
Role: Agile requirements reviewer.
Action:
1. Rewrite the story as As a [role], I want [one goal], so that [benefit], using only the supplied role, goal, and benefit.
2. Assess SMART for the goal and plan, and INVEST for story readiness; give one-line evidence for each criterion.
3. Draft Given/When/Then acceptance criteria for agreed behavior; mark any unsupplied rule OPEN QUESTION instead of inventing it.
4. If the story holds more than one outcome, propose slices and state the value each delivers.
Output: Rewritten story | SMART table | INVEST table | Acceptance criteria | Open questions | Suggested slices.
Constraints: Do not invent users, benefits, rules, thresholds, priorities, estimates, or technical design. Do not mark priority or size agreed. Use no customer data.
Self-check: Every acceptance criterion is testable and traces to an input; remove unsupported claims before answering.
Story and inputs: ...
```

**Check before the story enters a sprint:**

- The product owner confirms the user, benefit, and priority; the team confirms size and estimate.
- Each acceptance criterion is testable, linked to an agreed rule, and written in Given/When/Then form where useful.
- SMART and INVEST failures are fixed rather than waived, and each slice delivers value on its own.
- Inputs are sanitized, a fresh reader has no blocking questions, and measured rework or clarification questions trend down.

### Tools for writing and tracking stories

Jira, Azure DevOps, Asana, Trello, Monday.com, and ClickUp are backlog and tracking tools. Spreadsheets (Excel or Google Sheets) are enough for a small backlog or a first draft. Choose the one your team already uses well; no tool fixes a vague story.

Good user stories are small, clear, and testable. If a story is vague, the acceptance criteria usually expose the problem.

## Try it on your project (35 minutes)

Rewrite three weak stories from your current backlog (paraphrased; generic roles like "customer" or "support agent", with no real product names). For each, apply both checks from this post and add acceptance criteria in Given/When/Then form:

| # | Original story (weak) | SMART check: specific goal? measurable? achievable? relevant? time-bound where it matters? | INVEST check: independent, negotiable, valuable, estimable, small, testable | Rewritten story + Given/When/Then criteria |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

Then hand each rewritten story to someone who was not in the refinement conversation. If they could not test it without asking you anything, the story is ready; every question they ask marks a criterion to sharpen.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Checklist score | Stories passing SMART + INVEST (each criterion named, not assumed) / 3 | 3/3 with failures written as fixes, not waived |
| Stranger-test questions | Questions the fresh reader still needed answered (count per story) | 0 after one revision round |

**Insight:** SMART and INVEST do different jobs. SMART disciplines the goal and plan (specific, measurable, achievable, relevant, time-bound), while INVEST disciplines story readiness (independent, negotiable, valuable, estimable, small, testable). A story can be SMART and still untestable; run both checks because they catch different defects. And keep epics phrased as outcomes ("customers can purchase products online"), with stories as the slices that deliver them.

## Sources

- Schwaber, K. and Sutherland, J. *The Scrum Guide* (2020), official HTML version — Product Backlog items are refined into smaller, more precise items, and the Product Owner is accountable for clear Product Backlog items and a shared Definition of Done. <https://scrumguides.org/scrum-guide.html>
- Agile Alliance Glossary, "User Story Template" — the "As a… I want… So that…" format and the warning against using it mechanically. <https://agilealliance.org/glossary/user-story/>
- Wake, B. "INVEST in Good Stories, and SMART Tasks" (XP123, 2003) — INVEST for stories; SMART for tasks and goals. <https://xp123.com/articles/invest-in-good-stories-and-smart-tasks/>

Sources checked on 2026-12-12.

{% include blog-footer.html %}