---
layout: post
title: "Software Testing Life Cycle (STLC): Phases, Activities, and Deliverables"
subtitle: "A practical walkthrough of the STLC phases and what each one should produce."
date: 2025-08-05
last-updated: 2026-12-13
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "A practical guide to the Software Testing Life Cycle (STLC): phases, entry/exit criteria, activities, deliverables, and how to use it in real projects."
tags: [software testing life cycle, stlc phases, software testing process, qa process, test planning, test execution, test cycle closure]
categories: [software testing, qa process]
cover-img: /assets/img/cover.jpg
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/share-image.png
permalink: /software-testing-life-cycle-guide/
canonical_url: https://rafayethossain.github.io/software-testing-life-cycle-guide/
meta_keywords: "software testing life cycle, stlc phases, software testing process, qa process, test planning, test execution, test cycle closure"
---

Good testing doesn't start when someone clicks "Run." It starts much earlier, when requirements are still being discussed.

The **Software Testing Life Cycle (STLC)** is a simple way to organize that work. It breaks testing into phases, from requirement analysis to test closure, so the team knows what to do, what to produce, and when to move on.

If you're new to QA, read [Introduction to Software Testing](/introduction-to-software-testing-guide/) first. If you already know the basics, this post will help you see how the pieces fit together.

## The Six Phases of the Software Testing Life Cycle (STLC)

The STLC is a systematic and iterative process, ensuring that quality is embedded at every stage of software development. This cyclical process typically consists of six distinct phases, each with its own objectives, activities, and deliverables:

**Requirement Analysis → Test Planning → Test Case Development → Test Environment Setup → Test Execution → Test Cycle Closure**

Phases overlap and repeat in real projects. Defects found during execution often send you back to update test cases, and lessons from closure feed the next cycle's planning. Treat entry and exit criteria as checkpoints for a cycle, not rigid gates that stop all parallel work.

ISTQB names similar work differently, which is why guides do not always match word for word. In ISTQB terms, test analysis identifies test conditions, test design derives test cases, test implementation prepares the testware needed for execution, and test execution runs the tests. Test control runs throughout: it applies corrective actions when the project deviates from the plan. Test completion makes testware available for later use, leaves environments in a satisfactory condition, and communicates results to stakeholders. Entry criteria are the conditions for officially starting a task; exit criteria are the conditions for officially completing it.

### Phase 1: Requirement Analysis

**Goal:** To thoroughly understand the software requirements from a testing perspective, identify testable requirements, and define the scope of testing.

**Activities:** Review and analyze requirements, identify testable requirements, define scope of testing, prepare a draft [Requirement Traceability Matrix (RTM)](/2019-04-13-Best-Approach-to-Creating-and-Maintaining-Requirement-Traceability-Matrices/), identify test conditions.

**Entry Criteria:** SRS or other relevant requirement documents are available and formally approved.

**Exit Criteria:** All testable requirements identified, scope defined, draft RTM prepared, test conditions identified.

### Phase 2: Test Planning

**Goal:** To define the overall testing strategy, scope, objectives, resources, and schedule for the entire testing effort.

**Activities:** Develop Test Plan, define Test Strategy, resource planning, test estimation, risk identification and mitigation, define test environment requirements. See [How to Create a Test Plan](/create-comprehensive-test-plan/) for what a useful plan contains.

**Entry Criteria:** Requirement Analysis is complete enough to plan against, and the draft RTM is available.

**Exit Criteria:** Test Plan document prepared, reviewed, and approved; estimations finalized; risks identified; environment requirements defined.

### Phase 3: Test Case Development

**Goal:** To design and develop detailed test cases, test scripts, and test data based on the identified requirements and test plan.

**Activities:** Design Test Cases, prioritize Test Cases, develop Test Scripts (for automation), prepare Test Data, review Test Cases and Scripts, update Traceability Matrix. For more on this, see our guide on [How to Write Test Cases](/how-to-write-test-cases-guide/).

**Entry Criteria:** Test Planning phase is complete, and the Test Plan document is approved.

**Exit Criteria:** All required test cases designed, reviewed, and approved; test data prepared; test scripts developed; RTM updated.

### Phase 4: Test Environment Setup

**Goal:** To prepare and configure the necessary hardware, software, and network infrastructure where the testing activities will be performed.

**Activities:** Understand Environment Requirements, Set Up Test Environment, Install Application Under Test (AUT), Configure Test Data, Perform Smoke Testing/Environment Sanity Check, Troubleshoot and Resolve Issues.

**Entry Criteria:** Test Plan approved and environment requirements defined. Test-case drafting can continue in parallel; the data needed for setup should be identified.

**Exit Criteria:** Test environment fully set up, configured, and stable; AUT deployed and accessible; successful environment sanity check performed.

### Phase 5: Test Execution

**Goal:** To systematically execute the designed test cases, record the results, and identify and report any defects found.

**Activities:** Execute Test Cases, Record Test Results, Log Defects, Retest Defects, Perform Regression Testing (a selected, risk-based subset), Track Defects. For more on this, see our guide on [How to Write an Effective Bug Report](/how-to-write-effective-bug-report/).

**Entry Criteria:** Test Environment set up and stable; test cases and test data ready and approved; AUT deployed and accessible.

**Exit Criteria:** All planned test cases executed; test results recorded and analyzed; all identified defects logged, tracked, and retested; regression testing completed.

### Phase 6: Test Cycle Closure

**Goal:** To formally conclude the testing process, evaluate the overall testing effort, and prepare a comprehensive report for stakeholders.

**Activities:** Evaluate Test Cycle Completion, Prepare Test Summary Report, Archive Test Artifacts, Conduct Lessons Learned Meeting, Handover Documentation.

**Entry Criteria:** Test Execution phase is complete; all critical and high-priority defects are closed or deferred with stakeholder approval; exit criteria for the current test cycle are met.

**Exit Criteria:** Test Summary Report prepared, reviewed, and approved; all test artifacts archived; lessons learned documented and shared; release decision and any deferred defects recorded.


## The V-model view: every build phase has a test partner

Read the six phases above as the right side of a V. On the left (development) sits requirements, then system design, architecture design, module design. Each left-side level has a test level on the right that verifies it:

| Development level (left) | Test partner (right) | What is checked |
|---|---|---|
| Requirements | Acceptance / user acceptance testing | Does the delivered system meet the business need? Users decide: accept or reject |
| System design | System testing | Does the whole software match the system design in its real environment? |
| Architecture / module design | Integration testing | Do the assembled modules interface as designed? |
| Module design | Unit testing | Does each module do what its design specifies? |

Why bother drawing the V? Four payoffs, especially where failure is expensive: test planning starts at requirements time (not after code); verification happens at every level, not only at the end; traceability runs down one side and up the other (requirement -> acceptance test is a straight line); and entry/exit criteria per level become concrete ("no integration testing until module tests pass their exit criteria"). UAT itself differs from earlier levels in who decides (customers/end users, against business requirements and real scenarios, in a realistic environment) -- unit through system testing ask "does it work as built?", UAT asks "is it what we asked for, and can we accept it?"

## Benefits of STLC

Implementing the STLC offers significant advantages:

*   **Improved Quality:** A defined process makes testing more thorough and consistent, which helps quality — it does not guarantee it.
*   **Reduced Costs:** Defects found early usually need less rework than defects found after release. The saving depends on the project; treat it as a direction, not a fixed multiplier.
*   **Enhanced Efficiency:** Provides a structured approach, optimizing testing efforts.
*   **Better Planning:** Facilitates accurate test planning and resource allocation.
*   **Increased Transparency:** Provides clear visibility into the testing process and progress.


## Challenges in STLC Implementation

While beneficial, STLC implementation can face challenges:

*   **Lack of Clear Requirements:** Ambiguous requirements can lead to ineffective test cases.
*   **Resource Constraints:** Insufficient human or technical resources can hinder thorough testing.
*   **Tight Deadlines:** Pressure to meet deadlines can lead to skipping testing phases.
*   **Communication Gaps:** Poor communication between teams can result in misunderstandings and delays.
*   **Resistance to Change:** Teams may resist adopting a structured testing process.


## Frequently Asked Questions (FAQ)

**Q1: Is STLC applicable to Agile projects?**
A1: Yes. In Agile the same activities shrink into each sprint or release: acceptance criteria and test design during refinement, execution and regression inside the sprint, and a short closure at release. The phase labels change; the need to plan, execute, and learn does not. For more on this, see our guide on [Agile Scrum in a Nutshell](/agile-scrum-in-a-nutshell/).

**Q2: What is the difference between STLC and SDLC?**
A2: SDLC (Software Development Life Cycle) is the overall process of software development, while STLC (Software Testing Life Cycle) is a subset of SDLC, focusing specifically on testing activities.

**Q3: How do I measure the success of my STLC implementation?**
A3: Pick a small set and define each one. Escaped defects (production defects found by users) trending down is a strong signal. Requirements coverage from the RTM — the share of requirements with executed, passing tests — shows breadth. Defects found by phase show whether early checks are catching problems sooner. Be careful with pass rate or code-coverage percentages alone: both can look healthy while important risks remain untested.


## Try it on your project (30 minutes)

Map your most recent release (call it "Release A" -- no real names or dates needed) onto the life cycle. For each phase, record the artifact that proves the phase happened and whether its entry criteria were actually met before work started.

| Phase | Artifact produced (name or "none") | Entry criteria met? (y/n) | Gap carried into next phase |
|---|---|---|---|
| Requirements analysis | | | |
| Test planning | | | |
| Test case design | | | |
| Test environment & data setup | | | |
| Test execution | | | |
| Test closure | | | |

Then pick the single largest gap and write the smallest fix for the next release -- for example, "no entry check on environment readiness; add a 5-item readiness confirmation to the execution kickoff."

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Artifact completeness | Phases with a produced artifact / 6 phases | 6/6, or a conscious "not applicable because…" per gap |
| Entry-criteria failures | Phases started without entry criteria met (count) | Trending to 0; every failure has a named cause |

**Insight:** a requirements traceability matrix is drafted early and finalized when test design completes -- not reconstructed at closure. A matrix built at the end only proves someone can draw lines after the fact; built during design, it exposes uncovered requirements while covering them is still cheap.

## Sources

- ISTQB Glossary (official API, glossary.istqb.org), checked on 2026-12-12 — entry criteria, exit criteria, test planning, test control, test analysis, test design, test implementation, test execution, and test completion definitions are paraphrased here. <https://glossary.istqb.org/en/search>
- Atlassian, "Software testing in continuous delivery" — how testing activities run inside a delivery pipeline week to week. <https://www.atlassian.com/continuous-delivery/software-testing>

## Related reads

- [Introduction to Software Testing](/introduction-to-software-testing-guide/) — the basics before the process view.
- [How to Create a Test Plan That Covers All Your Bases](/create-comprehensive-test-plan/) — the planning phase in detail.
- [How to Write Test Cases](/how-to-write-test-cases-guide/) — the test design/development phase.
- [Understanding the Bug Life Cycle in Software Testing](/bug-life-cycle-software-testing/) — what happens after defects are found.
- [Why Quality Assurance Matters in Project Management](/2023-01-28-The-Importance-of-Quality-Assurance-in-Project-Management/) — where QA fits in delivery.

{% include blog-footer.html %}
