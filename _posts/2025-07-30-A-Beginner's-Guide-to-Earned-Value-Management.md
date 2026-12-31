---
layout: post
title: "A Beginner's Guide to Earned Value Management (EVM)"
share-title: "Earned Value Management Guide"
subtitle: "PV, EV, AC, CPI, SPI, and forecasting -- with worked formulas and honest limits"
date: 2025-07-30
last-updated: 2026-12-31
last_modified_at: 2026-12-31
author: "Rafayet Hossain"
description: "A beginner-friendly guide to Earned Value Management: key metrics, a hypothetical worked example, benefits and limits, and a practical setup approach."
tags: [project management, EVM, earned value management, project control, project performance, project metrics, project budgeting]
categories: [project management]
cover-img: /assets/img/cover.jpg
cover-img-alt: "A visual representation of project progress and financial charts."
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/diary.png
image: /assets/img/cover.jpg
bigimg: /assets/img/cover.jpg
permalink: /earned-value-management-guide/
canonical_url: https://rafayethossain.github.io/earned-value-management-guide/
meta_keywords: "earned value management, EVM guide, project performance measurement, project cost control, project schedule control, project management for beginners"
related_posts:
  - url: "/project-monitoring-control-guide/"
    note: "use EVM inside a wider control process."
  - url: "/2023-01-10-How-to-Develop-and-Manage-a-Project-Budget-for-as-a-Beginner/"
    note: "budget basics."
  - url: "/2023-01-05-How-to-Develop-a-Project-Schedule-as-a-Beginner-Project-Manager/"
    note: "schedule basics."
  - url: "/critical-path-method-guide/"
    note: "understand schedule drivers."
  - url: "/2023-01-30-The-Role-of-Data-Analysis-in-Project-Management/"
    note: "use project data for decisions."
topic: "Project Management"
---

Earned Value Management (EVM) integrates scope, schedule, and cost so progress is measured in budget terms: how much work was planned, how much was actually completed, and what it actually cost. This beginner's guide defines PV/EV/AC and the derived indicators, shows the formulas, and states the limits: EVM is only as honest as its baseline and its percent-complete estimates.

## Key Concepts and Metrics

EVM relies on three fundamental metrics to assess project performance:

### Planned Value (PV)

Also known as Budgeted Cost of Work Scheduled (BCWS), PV represents the budgeted cost of the work that was planned to be completed by a certain point in time. It answers the question: "How much work *should* have been done by now, in terms of budget?"

### Earned Value (EV)

Also known as Budgeted Cost of Work Performed (BCWP), EV represents the budgeted value of the work that has actually been completed to date. It answers the question: "How much work *has* been done by now, in terms of budget?"

Because EV depends on how "completed" is measured, state the percent-complete rule up front. Percent-complete is often estimated subjectively; prefer objective rules such as 0/100, 50/50, or weighted milestones. EV is therefore a structured judgment, not pure objectivity.

### Actual Cost (AC)

This is the total cost incurred for the work actually completed to date. It answers the question: "How much *has been spent* to do the work that's been completed?"

### Derived Performance Indicators

From these core metrics, several key performance indicators (KPIs) and variances are derived:

*   **Cost Variance (CV):** Measures the difference between the earned value and the actual cost (CV = EV - AC).
    *   Positive CV: Under budget
    *   Negative CV: Over budget
*   **Schedule Variance (SV):** Measures the difference between the earned value and the planned value (SV = EV - PV).
    *   Positive SV: Ahead of schedule
    *   Negative SV: Behind schedule
*   **Cost Performance Index (CPI):** Measures cost efficiency (CPI = EV / AC).
    *   CPI > 1: Under budget, getting more value for money
    *   CPI < 1: Over budget
*   **Schedule Performance Index (SPI):** Measures schedule efficiency (SPI = EV / PV).
    *   SPI > 1: Ahead of schedule
    *   SPI < 1: Behind schedule
*   **Budget at Completion (BAC):** The total planned budget for the entire project.
*   **Estimate at Completion (EAC):** Forecast total cost. The common EAC = BAC / CPI assumes future cost efficiency equals past efficiency; state that assumption, and use a different formula (for example AC + bottom-up re-estimate) when the future work differs from the past.
*   **To-Complete Performance Index (TCPI):** Cost efficiency required on remaining work to hit a target budget: TCPI = (BAC - EV) / (BAC - AC) for the original BAC. A TCPI far above past CPI means the target is unrealistic.

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 330" width="680" role="img" aria-label="Schematic earned value chart: Planned Value rises to the budget at completion; Earned Value lags below it (behind schedule); Actual Cost runs above Earned Value (over budget)." style="max-width:100%;height:auto">
<line x1="90" y1="60" x2="560" y2="60" stroke-width="1.5" stroke-dasharray="6 5" style="stroke:var(--color-border)"/>
<line x1="90" y1="40" x2="90" y2="280" stroke-width="1.5" style="stroke:var(--color-border)"/>
<line x1="90" y1="280" x2="560" y2="280" stroke-width="1.5" style="stroke:var(--color-border)"/>
<polyline points="90,280 200,240 320,190 440,120 560,60" fill="none" stroke-width="3" style="stroke:var(--color-text-muted)"/>
<polyline points="90,280 200,248 320,218 440,162 560,100" fill="none" stroke-width="3" style="stroke:var(--color-accent)"/>
<polyline points="90,280 200,255 320,230 440,175 560,110" fill="none" stroke-width="3" style="stroke:var(--color-heading)"/>
<text x="570" y="65" font-size="14" font-weight="700" style="fill:var(--color-text-muted)">PV</text>
<text x="570" y="105" font-size="14" font-weight="700" style="fill:var(--color-accent)">AC</text>
<text x="570" y="115" font-size="14" font-weight="700" style="fill:var(--color-heading)">EV</text>
<text x="95" y="52" font-size="12" style="fill:var(--color-text-muted)">BAC (total budget)</text>
<text x="90" y="305" font-size="12" style="fill:var(--color-text-muted)">Time -&gt;</text>
<text x="325" y="305" text-anchor="middle" font-size="13" style="fill:var(--color-text-main)">EV below PV = behind schedule · AC above EV = over budget</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Illustrative shape only (not project data): how the three curves separate when a project is both late and over budget. BAC = Budget at Completion.</figcaption>
</figure>

### Worked example (hypothetical)

The figures below are illustrative, not benchmarks. A six-month project has a budget at completion (BAC) of $120,000 and is reviewed at the end of Month 2, when one-third of the budgeted work was planned (PV = $40,000). Ratios are rounded to two decimal places, while the EAC calculation uses the unrounded CPI.

| Input | Value |
|---|---|
| Reporting period | End of Month 2 of a 6-month project |
| Planned Value (PV) | $40,000 |
| Earned Value (EV) | $30,000 |
| Actual Cost (AC) | $36,000 |
| Budget at Completion (BAC) | $120,000 |

| Metric | Formula and substitution | Result |
|---|---|---|
| Cost Variance (CV) | EV - AC = $30,000 - $36,000 | -$6,000 (over budget) |
| Schedule Variance (SV) | EV - PV = $30,000 - $40,000 | -$10,000 (behind schedule) |
| Cost Performance Index (CPI) | EV / AC = $30,000 / $36,000 | 0.83 |
| Schedule Performance Index (SPI) | EV / PV = $30,000 / $40,000 | 0.75 |
| Estimate at Completion (EAC) | BAC / CPI = $120,000 / (30,000 / 36,000), assuming future cost efficiency matches past efficiency | $144,000 |
| To-Complete Performance Index (TCPI) | (BAC - EV) / (BAC - AC) = ($120,000 - $30,000) / ($120,000 - $36,000) = $90,000 / $84,000 | 1.07 |

Read it together: work is behind schedule (SPI 0.75) and spending is ahead of earned value (CPI 0.83). Under the common EAC assumption that future cost efficiency equals past efficiency, finishing costs $144,000, which is $24,000 above BAC. To still hit the original $120,000, the remaining work needs a TCPI of 1.07, well above the 0.83 achieved so far. If the remaining work differs from the work done so far (for example, a new team or new technology), replace BAC / CPI with AC plus a fresh bottom-up estimate and state that assumption.

## Benefits of EVM

EVM gives project managers and stakeholders a shared, evidence-based view of performance:

*   **Quantified performance view:** Integrates scope, schedule, and cost into one consistent picture of planned, earned, and actual performance.
*   **Early problem identification:** Comparing planned, earned, and actual figures surfaces cost overruns and schedule delays while corrective options remain open.
*   **Structured forecasting:** EAC and TCPI show what current performance implies for the remaining work, provided the stated assumptions hold.
*   **Accountability and communication:** Clear targets and shared metrics give status reports evidence and give the team specific variances to discuss.

## Implementing EVM: A Step-by-Step Approach

Implementing Earned Value Management typically involves several steps:

1.  **Define Project Scope and Objectives:** Clearly define the project's scope and objectives, often using a Work Breakdown Structure (WBS) to break down work into measurable packages.
2.  **Planning, Scheduling, and Budgeting:** Develop a detailed project plan, schedule tasks, and allocate budgets (Planned Value) to each work package.
3.  **Establish Progress Tracking Mechanisms:** Put reliable methods in place for tracking progress and actual costs incurred for each work package.
4.  **Track Progress and Actual Costs:** Regularly collect data on the actual work completed (Earned Value) and the actual costs incurred (Actual Cost).
5.  **Analyze Performance Metrics:** Calculate and analyze the EVM metrics (PV, EV, AC, CV, SV, CPI, SPI, EAC, TCPI) to assess project performance against the baseline.
6.  **Take Action and Communicate:** Based on the analysis, take corrective actions to bring the project back on track if deviations are identified. Communicate project health and performance to stakeholders.
7.  **Review, Update Data, and Improve:** Continuously review and update EVM metrics, and use lessons learned to improve future project implementations.

## Limits to know

- EVM needs a baselined WBS, schedule, and budget; without them PV is fiction.
- SPI trends to 1.0 at completion even on late projects, so track schedule slip against baseline dates as well.
- Small projects may not repay the reporting overhead; scale the cadence to project size.

## Using AI tools to explain and check EVM calculations (2026 update)

AI can explain PV, EV, AC, and the derived indices, check formula substitution, and draft a plain-language variance note. It cannot make percent-complete measurement objective, invent project data, or decide which forecast assumption fits. Use approved tools from the [AI-era skills guide](/ai-era-skills-guide/) (map checked on 2026-12-26; access and data terms vary). ChatGPT, Claude, or DeepSeek can explain and check sanitized calculations; a spreadsheet remains the calculation of record. Index or express confidential cost data as percentages before using an unapproved or personal tool.

1. **Prepare the minimum data set.** Supply period, PV, EV, AC, BAC, the percent-complete rule with evidence, and whether remaining work differs from work done. Mask or index confidential costs; do not upload raw contract detail.
2. **Ask for formulas, substitutions, and assumptions.** Require CV, SV, CPI, SPI, EAC, and TCPI with arithmetic shown. The common `EAC = BAC / CPI` forecast is allowed only with the assumption stated; if remaining work differs, ask for a fresh bottom-up estimate instead.
3. **Recalculate and test the story.** Recompute every metric in a spreadsheet, check signs, verify denominator issues, and confirm progress against delivery evidence. The project manager chooses the forecast view and any corrective action; the assistant only explains the arithmetic.
4. **Measure accuracy and time.** Compare with the manual calculation, count formula or interpretation errors caught, and track whether review time falls. Keep the prompt only if the numbers and narrative remain trustworthy.

```
Context: Sanitized [project type] data below: period, PV, EV, AC, BAC, percent-complete rule, and evidence note.
Role: EVM calculation checker and plain-language reviewer.
Action:
1. Compute CV = EV - AC, SV = EV - PV, CPI = EV / AC, and SPI = EV / PV, showing substitution.
2. Compute EAC = BAC / CPI, label it conditional on future efficiency matching past, and note when a bottom-up estimate is needed instead.
3. Compute TCPI = (BAC - EV) / (BAC - AC) and compare it with CPI.
4. Draft a three-sentence status note from the computed results only.
Output: Formula | Substitution | Result | Caveat; then assumptions and OPEN QUESTIONS.
Constraints: Do not invent PV, EV, AC, BAC, progress, dates, causes, or forecasts. Do not call a subjective percent-complete objective. Flag division by zero as NOT COMPUTABLE.
Self-check: Verify every arithmetic result and sign before drafting the note.
Data and rules: ...
```

**Check before reporting EVM:**

- PV, EV, AC, and BAC trace to the baseline and approved progress evidence; the percent-complete rule is stated.
- Every index is independently recomputed, signs agree with whether CPI and SPI are above or below 1.0, and zero denominators are flagged.
- EAC states its assumption, TCPI is compared with CPI, and no cause or corrective action is invented.
- Inputs are sanitized or indexed, and measured corrections plus review time show a net gain.

## Try it on your project (40 minutes)

Compute EVM for one active week of your current project (label it "Project A"; index costs to a neutral scale or use proportions if real figures are confidential; the ratios are what matter). You need a baselined WBS/schedule/budget first; without PV the indices are fiction.

| Input | Your value | How obtained |
|---|---|---|
| Planned Value (PV) for this week | | From baseline budget of work scheduled |
| Earned Value (EV) | | Budgeted value of work actually completed (state your percent-complete rule: 0/100, 50/50, weighted milestones) |
| Actual Cost (AC) | | Actual spend for that completed work |

Then compute and interpret, showing arithmetic: CV = EV - AC; SV = EV - PV; CPI = EV / AC; SPI = EV / PV. Forecast: EAC = BAC / CPI *only under the stated assumption* that future cost efficiency equals past efficiency; if remaining work differs (new team, new technology), use AC + a fresh bottom-up estimate instead and say so. Realism check: TCPI = (BAC - EV) / (BAC - AC) is the cost efficiency the remaining work must achieve to hit the original BAC; compare it with your CPI to date.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Formula verification | Each index recomputed from PV/EV/AC and cross-checked (CV/SV signs match CPI/SPI sides of 1.0) | Internally consistent before any interpretation is quoted |
| Forecast honesty | EAC assumption written in one sentence beside the number | Assumption stated; TCPI-vs-CPI gap named, so an unrealistic BAC is flagged early |

**Insight:** EVM is only as honest as its baseline and its percent-complete rule; EV estimated by feel produces precise-looking fiction. Prefer objective completion rules, and remember SPI converges to 1.0 at completion even on late projects: track schedule slip against baseline dates alongside SPI.

## Sources and further reading

- [Project Monitoring and Control: A Practical Guide](/project-monitoring-control-guide/)
- [A Beginner's Guide to Developing and Managing a Project Budget](/2023-01-10-How-to-Develop-and-Manage-a-Project-Budget-for-as-a-Beginner/)
- [How to Develop a Project Schedule as a Beginner Project Manager](/2023-01-05-How-to-Develop-a-Project-Schedule-as-a-Beginner-Project-Manager/)
- [The Critical Path Method (CPM)](/critical-path-method-guide/)

{% include blog-footer.html %}
