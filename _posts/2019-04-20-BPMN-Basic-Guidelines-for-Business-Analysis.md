---
layout: post
title: "BPMN for Business Analysts: A Practical Guide"
share-title: "BPMN for Business Analysts"
subtitle: "How to use BPMN to map, explain, and improve business processes."
last-updated: 2026-12-13
last_modified_at: 2026-12-12
tags: [bpmn, business process modeling, business analysis, process mapping, workflow analysis]
image: /assets/img/diary.png
bigimg: /assets/img/cover.jpg
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/diary.png
cover-img: /assets/img/cover.jpg
related_posts:
  - url: "/2019-04-15-Creating-Effective-Use-Case-A-Step-by-Step-Guide-for-Software-Developers/"
    note: "describe user-system interactions in detail."
  - url: "/2019-04-04-Requirement-Analysis-Guidelines/"
    note: "connect process maps to requirements."
  - url: "/swot-analysis-guide/"
    note: "understand the context around process changes."
  - url: "/2019-01-22-Introduction-to-Business-Analysis/"
    note: "the BA role behind process work."
topic: "Business Analysis"
permalink: "/2019-04-20-BPMN-Basic-Guidelines-for-Business-Analysis/"
date: 2019-04-20
author: "Rafayet Hossain"
description: "BPMN 2.0 for business analysts: core elements, common tasks, process mapping steps, and practical guidance for the next project."
categories: [business analysis, requirements]
canonical_url: "https://rafayethossain.github.io/2019-04-20-BPMN-Basic-Guidelines-for-Business-Analysis/"
meta_keywords: "bpmn for business analysts a practical guide, bpmn, business process modeling, business analysis, process mapping, workflow analysis"
---
A request is submitted, an approver reviews it, and the decision goes back to the requester. Draw that in a meeting and the hand-offs between the two sides are easy to miss, which is why the two-pool diagram later in this post shows sequence flows inside each pool and dashed message flows crossing between them. **Business Process Model and Notation (BPMN)** is the notation that gives those processes a shared picture.

This guide covers the core elements and a practical way to use them when mapping real processes. For BA basics, see [An Introduction to Business Analysis](/2019-01-22-Introduction-to-Business-Analysis/).




## What is BPMN?

BPMN (Business Process Model and Notation) is a standardized graphical language for visual models of business processes, often called **process mapping** or **workflow analysis**. It is designed so business and technical readers can share one picture of a process, although new readers still need a short legend walkthrough. Use it for both "as-is" (current) and "to-be" (future) states.

## Why Should a Business Analyst Use BPMN?

*   **Clarity and Communication:** A shared notation reduces misreading between business and IT, especially when you agree symbol meanings before the workshop.
*   **Identify Inefficiencies:** By mapping out a process, you can easily spot bottlenecks, redundancies, and areas for improvement (see [requirements analysis](/2019-04-04-Requirement-Analysis-Guidelines/)).
*   **Standardization:** A consistent notation gives the team one agreed picture to maintain, accurate only if owners update it when the process changes.

## The Basic Elements of BPMN 2.0

BPMN diagrams are built with a small set of core elements. Understanding these is the first step to mastering process modeling.

1.  **Flow Objects:** These are the main graphical elements that define the behavior of a business process.
    *   **Events (Circles):** Indicate something that *happens* during a process. They can be a **Start Event** (triggering the process), an **Intermediate Event** (occurring during the process), or an **End Event** (signaling the completion).
    *   **Activities (Rectangles):** Represent work that is performed. This can be a **Task** (an atomic piece of work) or a **Sub-Process** (a more complex activity that can be broken down further).
    *   **Gateways (Diamonds):** Control the flow of the process. They represent decision points, forks, and merges in the workflow. An **Exclusive Gateway** takes exactly one path based on conditions; a **Parallel Gateway** forks to all paths; an **Inclusive Gateway** takes one or more paths whose conditions are true.

2.  **Connecting Objects:** These objects connect the Flow Objects.
    *   **Sequence Flow (Solid Arrow):** Shows the order in which activities are performed.
    *   **Message Flow (Dashed Arrow):** Represents communication between different participants or departments.

    Keep the rule straight: **sequence flows stay inside one pool/process; message flows cross pool boundaries.** Mixing them is a common beginner BPMN error.

3.  **Swimlanes:** These are used to organize activities into different visual categories.
    *   **Pools:** Represent major participants in a process (e.g., different companies or departments).
    *   **Lanes:** Are sub-partitions within a Pool to organize activities by role or specific participant (e.g., "Sales Team" lane vs. "Finance Team" lane).

4.  **Artifacts:** Provide additional information about the process.
    *   **Data Object:** Shows what data is required for an activity.
    *   **Annotation:** Allows you to add explanatory text to the diagram.

## Common BPMN Tasks for Business Analysts

Within an activity, you can use different task types to be more specific:

*   **User Task:** A task performed by a person using a software application.
*   **Manual Task:** A task performed by a person without any application (e.g., filing a physical document).
*   **Service Task:** An automated task performed by a system or web service.
*   **Business Rule Task:** A task where a business rule engine is used to make a decision.

Other task types exist (send, receive, script). Learn the four above first; add types when the process actually needs them.

## Worked example: request approval across two pools

Walk through one simple approval flow to see the rules in action. A requester submits a request, an approver reviews it, and the decision comes back to the requester.

1.  **Draw one pool per participant.** Here that is a "Requester pool" and an "Approver pool". Add lanes inside a pool when one participant has several roles.
2.  **Place events and tasks inside each pool.** Requester: Start → Submit request → Receive decision → End. Approver: Start → Review request → gateway → Send approval or Notify rejection → End.
3.  **Connect objects inside a pool with sequence flows (solid arrows).** Solid arrows never cross a pool boundary.
4.  **Cross the boundary with message flows (dashed arrows).** The request travels from Submit request to Review request; the decision returns from Send approval to Receive decision. A message flow shows communication, not control flow.
5.  **Name the gateway decision.** The exclusive gateway asks "Approved?" and takes exactly one outgoing branch: Approved or Rejected.

Map the "as-is" process before designing the "to-be" process, and walk stakeholders through the model token by token to check it. Start with a simple as-is map before trying to model every exception; a clear basic flow is more useful than a crowded diagram nobody reads.

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 780 370" width="780" role="img" aria-label="Two-pool BPMN diagram: Requester pool has Start, Submit request, Receive decision, and End. A dashed message flow carries the request to Review request in the Approver pool. Review request leads to an exclusive gateway labelled Approved, which routes Approved to Send approval and Rejected to Notify rejection. Both branches end at End in the Approver pool, and a dashed message flow returns the decision from Send approval to Receive decision." style="max-width:100%;height:auto">
<defs>
<marker id="bpmnArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker>
<marker id="bpmnArrowAccent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-accent)"/></marker>
</defs>
<rect x="30" y="25" width="720" height="140" rx="10" fill="none" stroke-width="1.5" style="stroke:var(--color-border)"/>
<rect x="30" y="205" width="720" height="140" rx="10" fill="none" stroke-width="1.5" style="stroke:var(--color-border)"/>
<text x="42" y="46" font-size="13" font-weight="700" style="fill:var(--color-heading)">Requester pool</text>
<text x="42" y="226" font-size="13" font-weight="700" style="fill:var(--color-heading)">Approver pool</text>
<circle cx="100" cy="95" r="15" stroke-width="1.5" style="fill:var(--color-surface);stroke:var(--color-text-muted)"/>
<text x="100" y="129" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">Start</text>
<rect x="160" y="68" width="150" height="54" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<text x="235" y="99" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Submit request</text>
<rect x="490" y="68" width="170" height="54" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<text x="575" y="99" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Receive decision</text>
<circle cx="715" cy="95" r="15" stroke-width="3" style="fill:var(--color-surface);stroke:var(--color-text-muted)"/>
<text x="715" y="129" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">End</text>
<line x1="115" y1="95" x2="156" y2="95" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="310" y1="95" x2="486" y2="95" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="660" y1="95" x2="696" y2="95" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<circle cx="100" cy="275" r="15" stroke-width="1.5" style="fill:var(--color-surface);stroke:var(--color-text-muted)"/>
<text x="100" y="309" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">Start</text>
<rect x="160" y="248" width="130" height="54" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<text x="225" y="279" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Review request</text>
<polygon points="370,247 398,275 370,303 342,275" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-accent)"/>
<text x="370" y="280" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--color-heading)">X</text>
<text x="370" y="238" text-anchor="middle" font-size="12" style="fill:var(--color-text-main)">Approved?</text>
<rect x="470" y="218" width="150" height="44" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<text x="545" y="245" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Send approval</text>
<rect x="470" y="288" width="150" height="44" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<text x="545" y="315" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Notify rejection</text>
<circle cx="715" cy="275" r="15" stroke-width="3" style="fill:var(--color-surface);stroke:var(--color-text-muted)"/>
<text x="715" y="309" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">End</text>
<line x1="115" y1="275" x2="156" y2="275" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="290" y1="275" x2="338" y2="275" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<polyline points="370,247 370,240 466,240" fill="none" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<polyline points="370,303 370,310 466,310" fill="none" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<text x="420" y="233" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">Approved</text>
<text x="420" y="326" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">Rejected</text>
<polyline points="620,240 655,240 655,268 706,268" fill="none" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<polyline points="620,310 655,310 655,282 706,282" fill="none" stroke-width="2.5" marker-end="url(#bpmnArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="235" y1="122" x2="235" y2="244" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#bpmnArrowAccent)" style="stroke:var(--color-accent)"/>
<text x="243" y="186" font-size="12" style="fill:var(--color-accent)">message: request</text>
<line x1="545" y1="218" x2="545" y2="126" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#bpmnArrowAccent)" style="stroke:var(--color-accent)"/>
<text x="553" y="180" font-size="12" style="fill:var(--color-accent)">message: decision</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Two-pool BPMN example: solid sequence flows stay inside each pool, while dashed message flows carry the request and the decision across the pool boundary: the hand-offs where delays hide.</figcaption>
</figure>

## Try it on your project (35 minutes)

Model one approval flow from your own work (generic labels: "Requester," "Approver," "System"; no real organization or tool names) and validate it by walking tokens:

1. Draw two pools (requester side, approver side) with lanes inside each. Connect steps *within* a pool with sequence flows; connect the hand-off between pools with a message flow.
2. Use gateways deliberately: exclusive (XOR) where exactly one path is taken, parallel (AND) where all branches must complete. Write beside each gateway which type it is and why.
3. Token-walk three scenarios (approval, rejection, and timeout/no-response) and log every point where a token gets stuck (no outgoing flow, missing event, gateway with no exit).

| Scenario | Path taken | Stuck point found | Fix applied to the drawing |
|---|---|---|---|
| Approved | | | |
| Rejected | | | |
| Timeout | | | |

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Flow-type correctness | Cross-pool connections using message flow / total cross-pool connections | 100%; any sequence arrow crossing a pool boundary is redrawn |
| Walkthrough closure | Scenarios reaching an end event / 3 walked | 3/3 after fixes; stuck points logged, not silently patched |

**Insight:** in BPMN, sequence flow orders work inside one pool; message flow carries communication between pools. The boundary rule sounds pedantic until you count hand-offs: cross-pool sequence arrows hide exactly where requests wait, get lost, or bounce: the points a process improvement most needs to see.

## Sources and further reading

- [OMG BPMN 2.0 specification](https://www.omg.org/spec/BPMN/) — official specification from the Object Management Group.
- [Requirements Analysis: A Practical Guide for Business Analysts](/2019-04-04-Requirement-Analysis-Guidelines/) — choosing between BPMN and other models.
- [How to Write Effective Use Cases](/2019-04-15-Creating-Effective-Use-Case-A-Step-by-Step-Guide-for-Software-Developers/) — describing user-system interactions alongside a process map.
- [Requirements Elicitation: Practical Techniques and Guidelines](/2019-03-30-Requirement-Elicitation-Complete-Guidelines/) — running process workshops with stakeholders.
- [How to Write an SRS Document That the Team Actually Uses](/2019-05-07-How-to-Write-SRS-Document/) — turning process decisions into requirement statements.

{% include blog-footer.html %}
