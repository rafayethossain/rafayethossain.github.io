---
layout: post
title: "Requirements Analysis: A Practical Guide for Business Analysts"
share-title: "Requirements Analysis Guide"
subtitle: "How to analyze, model, and refine software requirements so the team builds the right thing."
last-updated: 2026-12-31
last_modified_at: 2026-12-31
tags:
  [
    "requirements analysis",
    "business analysis",
    "software requirements",
    "visual modeling",
    "business models",
    "technical models"
  ]
image: /assets/img/diary.png
bigimg: /assets/img/cover.jpg
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/diary.png
cover-img: /assets/img/cover.jpg
related_posts:
  - url: "/2019-03-03-What-is-Software-Requirements/"
    note: "the foundation before analysis."
  - url: "/2019-03-30-Requirement-Elicitation-Complete-Guidelines/"
    note: "gather the raw input."
  - url: "/2019-04-05-Mastering-Requirement-Analysis-Using-MoSCoW-Method/"
    note: "decide what matters most."
  - url: "/2019-04-15-Creating-Effective-Use-Case-A-Step-by-Step-Guide-for-Software-Developers/"
    note: "model user interactions clearly."
  - url: "/2019-04-20-BPMN-Basic-Guidelines-for-Business-Analysis/"
    note: "process notation in depth."
topic: "Business Analysis"
permalink: "/2019-04-04-Requirement-Analysis-Guidelines/"
date: 2019-04-04
author: "Rafayet Hossain"
description: "How business analysts turn elicited input into precise requirements using business and technical models, use cases, and process diagrams."
categories: [business analysis, requirements]
canonical_url: "https://rafayethossain.github.io/2019-04-04-Requirement-Analysis-Guidelines/"
meta_keywords: "requirements analysis a practical guide for business analysts, requirements analysis, business analysis, software requirements, visual modeling, business models, technical models"
---
An illustrative example (fictional): a stakeholder says managers should be able to approve leave "quickly." Analysis asks what "quickly" means, who counts as a manager, what happens when the manager is away, and which step of the current paper form the new system replaces. The output is a testable requirement plus a visible gap between today's process and the future one.

After [elicitation](/2019-03-30-Requirement-Elicitation-Complete-Guidelines/) comes analysis: turning raw stakeholder input into requirements the team can build and test. Analysis is where vague wishes become precise, prioritized, and traceable needs.


## Why Analyze Requirements?

Requirements analysis is crucial for several reasons:

1.  **Stakeholder Understanding:** Ensure all stakeholders clearly understand the requirements.
2.  **Client Comprehension:** Help the client articulate the need and prioritize demands against business value.
3.  **Team Alignment:** Enable your designers, developers, and team to create and construct a solution that precisely meets the requirements.

Requirements quality strongly influences whether a project succeeds: unclear or missing requirements surface later as rework, scope disputes, and testing gaps. Requirements should be documented, actionable, quantifiable, testable, traceable, tied to recognized business needs or opportunities, and stated with sufficient detail for system design.


## What is Visual Modeling?

Visual modeling is a graphical representation of something **complex** using a modeling language that makes it **easier to understand**. It shows information visually rather than only through text. For example, an organizational chart is a visual model that clearly depicts hierarchy and reporting structures, which would be cumbersome to explain in text alone.

Visual models help teams:

- Make complex information easier to understand
- Get all stakeholders involved
- Elicit requirements efficiently
- Identify the underlying problem
- Analyze “what if” scenarios
- Remove information that does not affect the decision

## What is being modeled?

Visual models typically represent three things, in order:

- **Current state (“as-is”):** how the process or system works today.
- **Future state (“to-be”):** how it should work after the change.
- **Requirements to fill the gaps:** what must change between the two.

The worked example below uses this sequence on a fictional leave-approval gap.

## Choosing a model: which question are you answering?

Models answer different questions, so choose by the question and the audience rather than by habit. Business-facing models keep conversations with stakeholders clear; technical models are used most often by business analysts working closely with system design. Which model helps depends on the question, not the job title.

| Question you need to answer | Model | Expected output | Validator |
|---|---|---|---|
| How is authority structured, and who escalates to whom? | Organizational chart | Reporting lines, authority, and escalation paths | Sponsoring executive or organizational owner |
| Which candidate product or service best fits our needs? | Competitive comparison matrix | Candidates compared criterion by criterion | Business sponsor and evaluation team |
| Who is affected, and who decides? | [Stakeholder map](/mastering-stakeholder-management-guide/) | Stakeholder groups, roles, and influence | Project sponsor |
| Who uses the system, and what do they need to accomplish? | [Use case diagram and use case descriptions](/2019-04-15-Creating-Effective-Use-Case-A-Step-by-Step-Guide-for-Software-Developers/) | Actors, goals, system boundary, and main scenarios | Business stakeholders and development lead |
| How does the process flow from start to finish, step by step, and who does each step? | [BPMN process map](/2019-04-20-BPMN-Basic-Guidelines-for-Business-Analysis/) or a simpler process flow diagram | Unit level: a few boxes showing the whole process for scope agreement. Task level: each step, decision, and handoff for detailed requirements and testing. | Process owner and workshop participants |
| What screens and layout will users work with? | User interface sketches or [wireframes](/2023-02-07-Mastering-User-Interface-Design-A-Step-by-Step-Introduction-to-Wireframes/) | Screen layout, fields, navigation, and interaction flow | End users and product owner |
| What is inside the system boundary, and what external actors or systems exchange with it? | System context diagram | System boundary, external actors and systems, and their exchanges | Solution architect and external system owners |
| How does data move and transform between processes, stores, and external entities? | Data flow diagram (DFD) | Processes, data stores, external entities, and data flows | Process owner and solution architect |
| Which roles can create, read, update, or delete each data entity? | CRUD matrix | Entity-by-role permission grid | Data owner and access administrator |
| What states can an object be in, what moves it, and which transitions are allowed? | State diagram | States, events, transitions, and allowed or forbidden moves | Business owner and developer |
| What data does the system store, and how do entities relate? | Entity-relationship diagram (ERD) | Entities, attributes, relationships, and cardinality | Data owner and developer |

BPMN (maintained by the Object Management Group; see the [OMG BPMN specification](https://www.omg.org/spec/BPMN/)) fits business processes that business and technical readers must share. UML covers a wider set of software questions, including use cases, classes, sequences, and states. Many BA toolkits use both: BPMN for the business process, and use-case, ERD, or state models for the system that supports it.


<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 105" width="680" role="img" aria-label="Analysis chain from current-state model through gap analysis to future model validated with stakeholders." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs><rect x="114" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="166.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Current</text><text x="166.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">model</text><line x1="218" y1="56" x2="230" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="230" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="282.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Gap</text><text x="282.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">analysis</text><line x1="334" y1="56" x2="346" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="346" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="398.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Future</text><text x="398.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">model</text><line x1="450" y1="56" x2="462" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="462" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="514.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Validate</text><text x="514.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">with stakeholders</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Analysis models answer named questions: current state, gaps, future state, validated.</figcaption>
</figure>

## Worked example: from vague wish to a testable requirement (fictional)

A stakeholder asks for managers to approve leave "quickly." Analysis turns that wish into a visible gap and a testable requirement. All details below are fictional.

Start with the current and future state:

| Current state (as-is) | Future state (to-be) | Gap / requirement |
|---|---|---|
| Manager approves leave on a paper form; HR rekeys it into the payroll system. | Manager approves in the HR system; payroll is updated automatically. | The HR system needs an approval queue and must send approved leave to payroll; include a path for when the manager is absent. |

The gap names the missing path, but not what the path should do. A minimal state view for the manager-absent gap exposes the decision.

**As-is state list (fictional):**

`Submitted on paper` → `Awaiting manager` → `Approved` or `Rejected` → `Rekeyed into payroll`

If the manager is away, `Awaiting manager` has no transition to a delegate; the request waits until the manager returns.

**To-be state list (fictional):**

`Draft` → `Submitted` → `Pending manager decision`

When the manager is away and a delegate is assigned:

`Pending manager decision` → `Pending delegate decision` → `Approved` or `Rejected` → `Sent to payroll`

If no delegate is assigned, the route stays open and must be agreed with the business before build. The same is true of the trigger for "away." These are decision points to confirm with the business, not facts assumed by the model.

Then derive the requirement. This is an illustrative statement; the trigger and the 1-business-day target are placeholders to confirm with the business:

> When a manager is marked away and has assigned a delegate, the system shall allow the delegate to approve or reject a leave request pending for that manager within 1 business day of submission.

Check it against the SMART variant and wording rules in [What Are Software Requirements?](/2019-03-03-What-is-Software-Requirements/):

| Check | Result for this requirement |
|---|---|
| Specific | Names the condition (manager marked away and delegate assigned), actor (delegate), object (leave request pending for that manager), and action (approve or reject). |
| Measurable | A tester can set up the condition, check that both outcomes are available, and measure the decision against the agreed time target. |
| Attainable | Feasibility must be confirmed with HR and the delivery team; the model does not assume technical capability. |
| Reasonable | Closes the manager-absent gap identified in the current and future state models. |
| Traceable | Links to the leave-approval gap and to the business decision on who may delegate. |
| Wording | One sentence, one "shall", stated positively, with a named condition and no vague qualifier such as "quickly." |

The 1-business-day target is an illustrative placeholder, not an agreed service level; replace it with the business's real threshold and record who confirmed it. The wording no longer leaves "quickly" undefined, and the manager-absent path is explicit enough to test.

## Try it on your project (35 minutes)

Pick one requirement or process change from your current work and work through it in three columns: the as-is situation, the to-be situation, and the gap. Use generic labels only (no real organization or system names). If the gap involves a status change or an exception, add a short as-is and to-be state list before writing the requirement.

For each gap, note which model would make the gap visible (process map, use case, state diagram, data model, or CRUD matrix) and who must validate it. Use the worked example above as a model, then apply the same SMART and wording checks from [What Are Software Requirements?](/2019-03-03-What-is-Software-Requirements/).

| Current state (as-is) | Future state (to-be) | Gap / requirement | Model that shows the gap | Validator |
|---|---|---|---|---|
| | | | | |

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Gap coverage | Gaps with a named model and validator / total gaps identified | Every gap tied to a requirement and a model that answers its question |
| Model fitness | Each model chosen answers the question it was drawn for (yes/no per model) | No decorative models survive |

**Insight:** analysis is choosing the right model for the question and naming the gap it exposes, not drawing every model you know. As-is and to-be models are only useful when they lead to a requirement someone can build and test; the gap column is where that requirement is born.

## Sources and further reading

- [What Are Software Requirements?](/2019-03-03-What-is-Software-Requirements/) — requirement types and quality criteria.
- [BPMN basics for business analysis](/2019-04-20-BPMN-Basic-Guidelines-for-Business-Analysis/) — process notation in depth.
- [Creating Effective Use Cases](/2019-04-15-Creating-Effective-Use-Case-A-Step-by-Step-Guide-for-Software-Developers/) — describing actor-system interactions.
- [Requirements Elicitation](/2019-03-30-Requirement-Elicitation-Complete-Guidelines/) — gathering the raw input for analysis.
- [How to Prioritize Requirements with the MoSCoW Method](/2019-04-05-Mastering-Requirement-Analysis-Using-MoSCoW-Method/) — prioritizing what analysis produces.
- [How to Write an SRS Document](/2019-05-07-How-to-Write-SRS-Document/) — documenting analyzed requirements.
- [OMG BPMN specification](https://www.omg.org/spec/BPMN/) — the official BPMN reference.

{% include blog-footer.html %}
