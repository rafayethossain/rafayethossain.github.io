---
layout: post
title: "Bug Life Cycle in Software Testing: Stages, Statuses, and What to Do at Each Step"
subtitle: "A practical guide to how defects move from report to closure."
date: 2025-06-30
last-updated: 2026-12-13
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "A practical guide to the bug life cycle in software testing: common statuses, who owns each step, and how to handle defects from discovery to closure."
tags: [bug life cycle, defect life cycle, software testing, quality assurance, qa, stlc, bug resolution, defect management, software quality, testing process, software development life cycle, sdlc, bug tracking, defect tracking, software quality assurance]
categories: [testing, software development]
image: /assets/img/diary.png
bigimg: /assets/img/cover.jpg
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/diary.png
cover-img: /assets/img/cover.jpg
permalink: /bug-life-cycle-software-testing/
canonical_url: https://rafayethossain.github.io/bug-life-cycle-software-testing/
meta_keywords: "bug life cycle, defect life cycle, software testing, quality assurance, qa, stlc, bug resolution, defect management, software quality, testing process, software development life cycle, sdlc, bug tracking, defect tracking, software quality assurance"
related_posts:
  - url: "/how-to-write-effective-bug-report/"
    note: "the report that starts the cycle."
  - url: "/how-to-write-test-cases-guide/"
    note: "how defects are found in the first place."
  - url: "/software-testing-life-cycle-guide/"
    note: "the bigger QA process around defect management."
  - url: "/the-ultimate-software-testing-glossary/"
    note: "common defect and QA terms."
topic: "Software Testing"
---

Finding a bug is only the start. What happens next - who owns it, what status it moves to, when it gets fixed, and how it gets closed - matters just as much.

That's what the **bug life cycle** (also called the defect life cycle) is for. It gives the team a shared path from "I found a problem" to "it's fixed and verified."

If you haven't already, read [How to Write a Bug Report Developers Will Actually Use](/how-to-write-effective-bug-report/). A clear report is what makes the rest of this cycle go smoothly.

## Key takeaways

*   **Systematic Process:** The Bug Life Cycle is a structured workflow that tracks a defect from its discovery to its closure.
*   **Improved Communication:** It provides a common language and framework for testers, developers, and project managers to communicate about bugs.
*   **Enhanced Efficiency:** A well-managed life cycle streamlines the bug resolution process, reducing delays and rework.
*   **Quality still depends on the work:** A clear life cycle helps track whether fixes actually work; quality also depends on testing and fixing well.


## The Stages of the Bug Life Cycle

Let's have a look at the various stages of a bug's life cycle:

Status names vary by tracker (Jira, Bugzilla, Azure DevOps, and others label them differently). One common path is:

```
New → Triage → Assigned / In progress → Fixed → Retest → Closed
                          ↑________ Reopen ________|
```

At triage — or later, when discovered — a defect can also exit as **Duplicate** (link to the original), **Deferred** (owner + review date recorded), or **Not a bug / Enhancement** (reclassified).

### New/Open Status

This is the initial stage in the Bug Life Cycle. It begins when a test engineer or end-user discovers a defect and logs it into a bug tracking system (e.g., Jira, Bugzilla, Azure DevOps). At this point, the bug is typically given a 'New' status. Key actions in this stage include:

*   **Bug Discovery & Reporting**: The tester identifies an anomaly, gathers relevant information (steps to reproduce, expected vs. actual results, environment details, screenshots/videos), and creates a detailed bug report.
*   **Initial Review & Validation**: Triage — usually the tester, a developer or team lead, and the product owner together — confirms it is a defect (not a duplicate or misunderstanding) and sets initial severity and priority.
*   **Status Transition**: If validated, the bug's status transitions to 'Open' or 'Active,' signifying that it's a confirmed issue ready for further action. It's now in the queue for a developer to investigate and resolve. At this point, it might also be assigned to a specific developer or development team, or remain unassigned until a team lead allocates it.

### Assigned Status

Once a bug is in the 'New/Open' state and has been validated, it is assigned to a specific developer or development team. This assignment is typically done by a team lead or project manager, indicating that the bug has been acknowledged and is now the responsibility of the assigned party to investigate and resolve. Key activities during this stage include:

*   **Developer Analysis**: The assigned developer thoroughly analyzes the bug report, attempting to reproduce the issue in their local environment.
*   **Root Cause Identification**: The developer investigates the codebase to pinpoint the exact cause of the defect.
*   **Status Update**: The bug's status might be updated to 'Assigned' or 'In Progress' (depending on the workflow) to reflect that work has begun.

### In Progress/Fixed Status

Once a bug is assigned, the developer begins working on its resolution. During this phase, the bug's status is typically 'In Progress' or 'Active'. The developer implements the necessary code changes to rectify the defect. Once the fix is implemented and unit-tested by the developer, they mark its status as 'Fixed'. This indicates that the bug has been addressed and is ready for retesting by the QA team. It's crucial that the developer provides clear notes on the fix, which can aid the tester during verification.

### Retest/Verify Status

After the developer marks a bug as 'Fixed', it moves to the 'Retest/Verify' stage. Here, the QA tester re-examines the functionality to confirm that the bug has indeed been resolved and that no new issues (regressions) have been introduced. This involves executing the original test case that identified the bug, along with any related test cases. If the expected behavior now passes in the same setup, the bug can proceed to the 'Closed' stage. "Cannot reproduce today" in a different setup is not enough — note the build and conditions you tested. If the bug is still present, it will be reopened and sent back to the developer.

### Reopen Status

If, during the 'Retest/Verify' stage, the QA tester finds that the bug has not been fixed correctly, or if the fix introduced new issues, the bug's status is changed to 'Reopen'. This signifies that the bug is still active and needs further attention from the development team. When a bug is reopened, it typically goes back to the 'Assigned' or 'In Progress' stage for the developer to re-investigate and provide a new fix. It's crucial to provide clear details on why the bug was reopened to avoid miscommunication and expedite the resolution process.

### Deferred Status

If a bug is identified but not fixed immediately, its status is marked as 'Deferred'. This means the bug will be addressed in a future release or iteration of the software. Deferred is not closed: record the decision owner, any workaround, and a review trigger (date or release). Common reasons for deferring a bug include:

*   **Lower Priority**: The bug's impact is minimal, and higher-priority issues need immediate attention.
*   **Time Constraints**: There isn't enough time to fix the bug before the current release deadline.
*   **Future Enhancements**: The bug might be related to a feature planned for a later development phase.
*   **Complexity**: The fix requires significant effort or architectural changes that cannot be accommodated in the current sprint/release.

### Dropped/Rejected Status

A bug is marked as 'Dropped' or 'Rejected' when the development team determines that it is not a valid defect and will not be fixed. This decision is typically made after careful review and can occur for several reasons:

*   **Not a Bug**: The reported issue is actually intended functionality or a misunderstanding of the system's behavior.
*   **Cannot Reproduce**: The developer is unable to consistently reproduce the bug, even after following the provided steps.
*   **Out of Scope**: The issue falls outside the current project's scope or requirements.
*   **Needs information:** Steps are missing, or the bug cannot be reproduced after agreed attempts. Ask the reporter for details first; teams differ on whether to close or park these, so agree the rule in advance.

When a bug is rejected, the developer should provide a clear explanation for the decision, which is then communicated back to the tester.

### Duplicate Status

A bug is marked as 'Duplicate' when it is found to be identical to an issue that has already been reported and is either active, fixed, or closed. This often happens in larger projects with multiple testers or when different users encounter the same problem independently. When a bug is marked as duplicate, link it to the original report instead of working it separately — and add any new symptoms or evidence to the original, so nothing is lost. This helps in maintaining a clean bug tracking system and avoids redundant efforts.

### Closed Status

The 'Closed' status signifies the successful completion of the Bug Life Cycle for a particular defect. This stage is reached after the QA tester has thoroughly verified the fix and confirmed that the bug is no longer reproducible and that the affected functionality works as expected. Key aspects of this stage include:

*   **Final Verification**: The tester re-runs the original test case plus a selected, risk-based set of related regression tests, confirming the expected behavior now passes.
*   **Confirmation**: Once satisfied, the tester updates the bug's status to 'Closed'.
*   **Documentation**: The tracker retains the report and its history as a record of the issue and resolution, useful for later analysis and knowledge sharing.

### Not a Bug / Enhancement Status

This status is used when the reported issue is not considered a defect but rather a request for a new feature, an improvement to existing functionality, or a misunderstanding of the application's design. In such cases, the issue is typically reclassified:

*   **Not a Bug**: If the reported behavior is actually the intended functionality.
*   **Enhancement**: If the request is for a new feature or an improvement that goes beyond fixing a defect. These are often moved to a separate backlog for future consideration and development.

Choose one convention and use it consistently: either keep these as defect statuses, or reclassify the issue as a task/story. Using both for the same issue creates duplicate records.


## Best Practices for Effective Bug Life Cycle Management

To ensure a smooth and efficient bug life cycle, consider implementing these best practices:

*   **Clear Communication:** Foster open and transparent communication between all stakeholders (testers, developers, project managers). Use a centralized bug tracking tool to ensure everyone has access to the latest information.
*   **Detailed Bug Reports:** As discussed in our guide on [How to Write an Effective Bug Report](/how-to-write-effective-bug-report/), provide clear, concise, and reproducible steps, along with expected and actual results, screenshots, and environmental details.
*   **Prioritization and Severity:** Clearly define and consistently apply severity and priority levels to bugs. This helps the team focus on the most critical issues first.
*   **Short, regular triage:** Hold a brief triage at a cadence the team will actually keep (a daily stand-up slot or a weekly session) to review new bugs, set priority, and assign owners.
*   **Automate Where Possible:** Automate repetitive tasks in the bug life cycle, such as notifications, status updates, and report generation.
*   **Continuous Improvement:** Regularly review your bug life cycle process to identify bottlenecks, areas for improvement, and opportunities to streamline the workflow.


## Measure the cycle, gently

Track trends to improve the process — not to blame individuals:

*   **Reopen rate:** defects reopened divided by defects closed in the period. A rising rate often means fixes were verified too narrowly or the root cause was missed.
*   **Aging / work in progress:** how long bugs sit in New or Assigned. Long queues usually point to a triage or assignment bottleneck.
*   **Escaped defects:** defects found in production. Review patterns (area, test gap, similar symptoms) at closure or in a post-incident review.

Review these monthly with the team and change one bottleneck at a time.

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 700 330" width="700" role="img" aria-label="Bug life cycle flow: New to Assigned to Fixed to Retest to Closed. A failed retest loops back as Reopened. Side exits lead to Deferred, Rejected, and Duplicate." style="max-width:100%;height:auto">
<defs><marker id="bugArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker>
<marker id="bugArrowAcc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-accent)"/></marker></defs>
<line x1="128" y1="78" x2="162" y2="78" stroke-width="2.5" marker-end="url(#bugArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="266" y1="78" x2="300" y2="78" stroke-width="2.5" marker-end="url(#bugArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="404" y1="78" x2="438" y2="78" stroke-width="2.5" marker-end="url(#bugArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="542" y1="78" x2="576" y2="78" stroke-width="2.5" marker-end="url(#bugArrow)" style="stroke:var(--color-accent)"/>
<path d="M483,118 L483,190 L345,190 L345,128" fill="none" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#bugArrowAcc)" style="stroke:var(--color-accent)"/>
<text x="414" y="182" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-accent)">Reopened (failed retest)</text>
<line x1="207" y1="118" x2="207" y2="232" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#bugArrow)" style="stroke:var(--color-text-muted)"/>
<line x1="483" y1="118" x2="483" y2="232" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#bugArrow)" style="stroke:var(--color-text-muted)"/>
<rect x="10" y="56" width="118" height="44" rx="8" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<rect x="148" y="56" width="118" height="44" rx="8" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<rect x="286" y="56" width="118" height="44" rx="8" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<rect x="424" y="56" width="118" height="44" rx="8" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<rect x="562" y="56" width="118" height="44" rx="8" stroke-width="2.5" style="fill:var(--color-surface-alt);stroke:var(--color-accent)"/>
<rect x="137" y="236" width="140" height="38" rx="8" stroke-width="1.5" stroke-dasharray="5 4" style="fill:var(--color-surface);stroke:var(--color-text-muted)"/>
<rect x="413" y="236" width="140" height="38" rx="8" stroke-width="1.5" stroke-dasharray="5 4" style="fill:var(--color-surface);stroke:var(--color-text-muted)"/>
<rect x="562" y="236" width="118" height="38" rx="8" stroke-width="1.5" stroke-dasharray="5 4" style="fill:var(--color-surface);stroke:var(--color-text-muted)"/>
<text x="69" y="84" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--color-heading)">New</text>
<text x="207" y="84" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--color-heading)">Assigned</text>
<text x="345" y="84" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--color-heading)">Fixed</text>
<text x="483" y="80" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--color-heading)">Retest /</text>
<text x="483" y="97" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--color-heading)">Verify</text>
<text x="621" y="84" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--color-heading)">Closed</text>
<text x="207" y="260" text-anchor="middle" font-size="13" style="fill:var(--color-text-main)">Deferred</text>
<text x="483" y="260" text-anchor="middle" font-size="13" style="fill:var(--color-text-main)">Rejected</text>
<text x="621" y="260" text-anchor="middle" font-size="13" style="fill:var(--color-text-main)">Duplicate</text>
<text x="350" y="305" text-anchor="middle" font-size="13" style="fill:var(--color-text-muted)">Side exits: postponed (deferred), not a bug (rejected), already reported (duplicate)</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Bug life cycle: the happy path across the top, the Reopened loop on failure, and the three side exits below. Status names follow the stages defined above.</figcaption>
</figure>
## One defect, three names: error, fault, failure

The life-cycle statuses above track a defect's journey, but the vocabulary underneath them follows a causal chain worth keeping straight:

| Term | Meaning | Where it lives |
|---|---|---|
| Error (mistake) | A human action that produces something incorrect -- e.g., misreading a requirement | In a person's reasoning |
| Fault (defect) | The incorrect step, instruction, or data that results -- e.g., code that checks `qty > 100` when the rule says "100 or more" | In the work product (code, design, document) |
| Failure | The visible deviation when the fault executes -- e.g., an order of exactly 100 gets no discount | In running software, seen by user or tester |

Worked chain (invented illustration): the requirement says "discount for orders of 100 or more." A developer misreads it as "more than 100" (error), writes `if (qty > 100)` (fault), and an order of exactly 100 is charged full price (failure). Bug reports then enter the life cycle above at New. Two practical corollaries: fixing the *failure* without the *fault* (patching the symptom) guarantees recurrence; and root-cause work aims at the *error* (why was it misread -- ambiguous requirement? missing example?), which is where prevention lives. Note that textbooks vary in how they label these terms -- this blog follows the glossary definitions in [Software Testing Glossary: Common QA Terms Explained](/the-ultimate-software-testing-glossary/); align your team's tracker vocabulary to one consistent set and write it down.

## Try it on your project (30 minutes)

**Part A -- simulate one defect.** On paper, walk a single defect (call it "DEF-1" -- invented for the exercise) through every status your team uses, from New to Closed, and write at each transition: who acts, what evidence moves it forward, and what makes it bounce back (for example, failed retest sends it to Reopened, not back to New).

**Part B -- audit your real tracker (counts only, no names or titles).** For the last completed release cycle, export or count:

| Measurement | Formula | Your value |
|---|---|---|
| Reopen rate | Defects reopened after a "fixed" claim / defects closed as fixed in the period | |
| Average aging per status | Sum of days in status / defects that passed through it (report the worst status) | |
| Escaped defects | Defects found after release that should have been caught earlier / total defects found in the release | |

Set your threshold from your own history: if your reopen rate is, say, consistently the highest status-bounce in your trap, the fix is in retest evidence quality, not in exhorting people to be careful. Record the baseline now; re-measure next cycle.

**Insight:** "deferred" and "rejected" are different decisions. Deferred means *real, but not now* -- it needs a revisit trigger (release, date, or condition). Rejected means *not a defect as reported* -- it needs a reason the reporter can check. Collapsing the two is how known problems silently become accepted risks nobody chose.

## Sources

- ISTQB Glossary (official API, glossary.istqb.org), checked on 2026-12-12 — defect management (recognizing, recording, classifying, investigating, fixing, and disposing of defects), defect report, and failure definitions are paraphrased here. <https://glossary.istqb.org/en/search>
- Atlassian, "Software testing in continuous delivery" — how defect fixes and regression checks run inside a delivery pipeline. <https://www.atlassian.com/continuous-delivery/software-testing>

Status names and workflows vary by organization; this post describes one common model, not a mandated one.

{% include blog-footer.html %}
