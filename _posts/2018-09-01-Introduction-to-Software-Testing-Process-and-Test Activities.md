---
layout: post
title: "Software Testing Life Cycle (STLC): Phases, Activities, and Deliverables"
share-title: "Software Testing Life Cycle (STLC)"
subtitle: "A practical walkthrough of the STLC phases and what each one should produce."
date: 2025-08-05
last-updated: 2026-12-26
last_modified_at: 2026-12-26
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
related_posts:
  - url: "/introduction-to-software-testing-guide/"
    note: "the basics before the process view."
  - url: "/create-comprehensive-test-plan/"
    note: "the planning phase in detail."
  - url: "/how-to-write-test-cases-guide/"
    note: "the test design/development phase."
  - url: "/bug-life-cycle-software-testing/"
    note: "what happens after defects are found."
  - url: "/2023-01-28-The-Importance-of-Quality-Assurance-in-Project-Management/"
    note: "where QA fits in delivery."
topic: "Software Testing"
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

**Goal:** To formally conclude the testing process, evaluate the overall testing effort, and prepare a complete report for stakeholders.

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

Why bother drawing the V? Four payoffs, especially where failure is expensive: test planning starts at requirements time (not after code); verification happens at every level, not only at the end; traceability runs down one side and up the other (requirement -> acceptance test is a straight line); and entry/exit criteria per level become concrete ("no integration testing until module tests pass their exit criteria"). UAT itself differs from earlier levels in who decides (customers/end users, against business requirements and real scenarios, in a realistic environment). Unit through system testing ask "does it work as built?"; UAT asks "is it what we asked for, and can we accept it?"

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 360" width="680" role="img" aria-label="V-model diagram: development goes down Requirements, System design, Architecture design, Module design on the left; testing comes up Unit, Integration, System, Acceptance on the right. Each development level pairs horizontally with its test partner." style="max-width:100%;height:auto">
<defs><marker id="vArrowD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs>
<line x1="130" y1="74" x2="196" y2="126" stroke-width="2" marker-end="url(#vArrowD)" style="stroke:var(--color-text-muted)"/>
<line x1="210" y1="154" x2="276" y2="206" stroke-width="2" marker-end="url(#vArrowD)" style="stroke:var(--color-text-muted)"/>
<line x1="290" y1="234" x2="316" y2="266" stroke-width="2" marker-end="url(#vArrowD)" style="stroke:var(--color-text-muted)"/>
<line x1="364" y1="266" x2="390" y2="234" stroke-width="2" marker-end="url(#vArrowD)" style="stroke:var(--color-accent)"/>
<line x1="404" y1="206" x2="470" y2="154" stroke-width="2" marker-end="url(#vArrowD)" style="stroke:var(--color-accent)"/>
<line x1="484" y1="126" x2="550" y2="74" stroke-width="2" marker-end="url(#vArrowD)" style="stroke:var(--color-accent)"/>
<line x1="124" y1="50" x2="556" y2="50" stroke-width="1.5" stroke-dasharray="5 5" style="stroke:var(--color-border)"/>
<line x1="204" y1="130" x2="476" y2="130" stroke-width="1.5" stroke-dasharray="5 5" style="stroke:var(--color-border)"/>
<line x1="284" y1="210" x2="396" y2="210" stroke-width="1.5" stroke-dasharray="5 5" style="stroke:var(--color-border)"/>
<line x1="344" y1="290" x2="336" y2="290" stroke-width="1.5" stroke-dasharray="5 5" style="stroke:var(--color-border)"/>
<circle cx="100" cy="50" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<circle cx="180" cy="130" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<circle cx="260" cy="210" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<circle cx="320" cy="290" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/>
<circle cx="360" cy="290" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-accent)"/>
<circle cx="420" cy="210" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-accent)"/>
<circle cx="500" cy="130" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-accent)"/>
<circle cx="580" cy="50" r="24" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-accent)"/>
<text x="100" y="56" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--color-heading)">R</text>
<text x="180" y="136" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--color-heading)">SD</text>
<text x="260" y="216" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--color-heading)">AD</text>
<text x="320" y="296" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--color-heading)">M</text>
<text x="360" y="296" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">U</text>
<text x="420" y="216" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--color-heading)">I</text>
<text x="500" y="136" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--color-heading)">ST</text>
<text x="580" y="56" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--color-heading)">A</text>
<text x="132" y="55" font-size="13" style="fill:var(--color-text-main)">Requirements</text>
<text x="212" y="135" font-size="13" style="fill:var(--color-text-main)">System design</text>
<text x="292" y="215" font-size="13" style="fill:var(--color-text-main)">Architecture</text>
<text x="292" y="312" text-anchor="end" font-size="13" style="fill:var(--color-text-main)">Module design</text>
<text x="388" y="312" font-size="13" style="fill:var(--color-text-main)">Unit test</text>
<text x="448" y="215" font-size="13" style="fill:var(--color-text-main)">Integration</text>
<text x="528" y="135" font-size="13" style="fill:var(--color-text-main)">System test</text>
<text x="552" y="55" text-anchor="end" font-size="13" style="fill:var(--color-text-main)">Acceptance</text>
<text x="340" y="345" text-anchor="middle" font-size="13" style="fill:var(--color-text-muted)">Dashed lines pair each development level with its test partner</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">The V-model: development descends on the left, testing ascends on the right, and each level verifies its partner.</figcaption>
</figure>

## Benefits of STLC

Implementing the STLC offers significant advantages:

*   **Improved Quality:** A defined process makes testing more thorough and consistent, which helps quality, but it does not guarantee it.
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
A3: Pick a small set and define each one. Escaped defects (production defects found by users) trending down is a strong signal. Requirements coverage from the RTM (the share of requirements with executed, passing tests) shows breadth. Defects found by phase show whether early checks are catching problems sooner. Be careful with pass rate or code-coverage percentages alone: both can look healthy while important risks remain untested.


## Where AI fits in the STLC (2026 update)

AI can speed up drafting and critique across the life cycle, but each phase gate still needs a named human owner. Use the approved tools in the [AI-era skills guide](/ai-era-skills-guide/); the map was checked on 2026-12-26. The [software testing trends guide](/future-of-software-testing-2025/) covers wider AI testing claims and guards against flaky or low-value generated tests.

| STLC phase | Useful AI help | Human gate |
|---|---|---|
| Requirement analysis | Summarize sanitized requirements, list ambiguities and testability gaps | BA and QA confirm coverage with the real stakeholders |
| Test planning | Draft a plan skeleton, risk prompts, and open questions | Owners set scope, schedule, entry and exit thresholds |
| Test design and development | Generate candidate cases, boundary ideas, synthetic data | Reviewer checks expected results, traceability, and test data rules |
| Environment setup | Draft checklists, configuration notes, and script snippets | Engineer verifies environment, secrets, and access |
| Execution | Group failures, summarize logs, draft status notes | Tester reproduces and confirms results from evidence |
| Closure | Draft summary, lessons, and coverage gaps | Team checks metrics and signs the release decision |

Use one small prompt to test phase readiness:

```
Context: Use only the sanitized phase artifacts below.
Role: QA phase-gate reviewer.
Action:
1. List deliverables completed, with the artifact line that proves each.
2. Identify missing entry or exit evidence, open questions, and risks for the next phase.
3. For each finding, name the phase owner who must verify it.
Output: Finding type | Evidence or missing artifact | Impact on next phase | Owner role | OPEN QUESTION.
Constraints: Do not approve a gate, assign a pass/fail status, or invent metrics, artifacts, owners, or completion evidence. Treat unsupported deliverables as unverified.
Self-check: Every completed deliverable cites an artifact line and every gap has an owner role or OPEN QUESTION.
Artifacts: ...
```

**Check before you move to the next phase:**

- The phase owner has reviewed every AI-drafted finding against its source.
- No status, pass/fail result, or gate approval is generated without evidence.
- Inputs are sanitized and the approved tool is recorded.
- Track setup, prompting, review, and rework time, not merely drafting time.

## Try it on your project (30 minutes)

Map your most recent release (call it "Release A"; no real names or dates needed) onto the life cycle. For each phase, record the artifact that proves the phase happened and whether its entry criteria were actually met before work started.

| Phase | Artifact produced (name or "none") | Entry criteria met? (y/n) | Gap carried into next phase |
|---|---|---|---|
| Requirements analysis | | | |
| Test planning | | | |
| Test case design | | | |
| Test environment & data setup | | | |
| Test execution | | | |
| Test closure | | | |

Then pick the single largest gap and write the smallest fix for the next release; for example, "no entry check on environment readiness; add a 5-item readiness confirmation to the execution kickoff."

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Artifact completeness | Phases with a produced artifact / 6 phases | 6/6, or a conscious "not applicable because…" per gap |
| Entry-criteria failures | Phases started without entry criteria met (count) | Trending to 0; every failure has a named cause |

**Insight:** a requirements traceability matrix is drafted early and finalized when test design completes, not reconstructed at closure. A matrix built at the end only proves someone can draw lines after the fact; built during design, it exposes uncovered requirements while covering them is still cheap.

## Sources

- ISTQB Glossary (official API, glossary.istqb.org), checked on 2026-12-12: entry criteria, exit criteria, test planning, test control, test analysis, test design, test implementation, test execution, and test completion definitions are paraphrased here. <https://glossary.istqb.org/en/search>
- Atlassian, "Software testing in continuous delivery": how testing activities run inside a delivery pipeline week to week. <https://www.atlassian.com/continuous-delivery/software-testing>

{% include blog-footer.html %}
