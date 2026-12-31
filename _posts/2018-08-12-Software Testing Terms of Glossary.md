---
layout: post
title: "Software Testing Glossary: Common QA Terms Explained"
share-title: "Software Testing Glossary"
subtitle: "A plain-English reference for common software testing and QA terms."
date: 2018-08-12
last-updated: 2026-12-13
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "A practical glossary of software testing terms for QA professionals and beginners, defining common concepts, testing types, and test artifacts."
tags: [software testing, software testing Glossary, QA Terminology, testing Terms, quality assurance, QA, testing]
categories: [Software Testing, QA]
cover-img: /assets/img/diary.png
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/diary.png
image: /assets/img/diary.png
bigimg: /assets/img/cover.jpg
permalink: /the-ultimate-software-testing-glossary/
canonical_url: https://rafayethossain.github.io/the-ultimate-software-testing-glossary/
meta_keywords: "software testing glossary, qa terminology, testing terms, software testing, quality assurance, qa, testing definitions"
toc: true
toc_float: true
related_posts:
  - url: "/introduction-to-software-testing-guide/"
    note: "the basics behind these terms."
  - url: "/software-testing-types-guide/"
    note: "where functional, non-functional, and other test types fit."
  - url: "/how-to-write-test-cases-guide/"
    note: "common test artifacts in practice."
  - url: "/how-to-write-effective-bug-report/"
    note: "how defect terms show up in real reports."
topic: "Software Testing"
---
A tester files a bug report that says "login broken" while the requirements document calls the same thing a defect and the acceptance test calls it a failure. Software testing comes with a lot of overlapping terms, and this glossary is a quick reference for the ones you'll see most often in QA work, interviews, and project docs.

If you're new to the field, read [Introduction to Software Testing](/introduction-to-software-testing-guide/) first, then return here whenever a term feels fuzzy. Terms are grouped by topic rather than alphabetically; use your browser's find (Ctrl+F) to jump to a term quickly.




## Core Concepts

These are the fundamental ideas that form the basis of software testing.

| Term | Definition | Example |
|---|---|---|
| **Bug** | A common name for a defect. The ISTQB Glossary lists bug, fault, and flaw as synonyms of defect. | A reported defect: clicking "Save" clears the form instead of saving it. |
| **Defect** | An imperfection in a work product that does not meet its requirements or specification, or that impairs its intended use. | The login page is missing a password field required by the specification. |
| **Error** | A human action that results in a defect (a mistake). | A developer misreads a requirement and builds the feature incorrectly. |
| **Failure** | An event during execution where a component or system does not meet its requirements within specified limits. | The application crashes when a user uploads a large file. |
| **Fault** | A synonym for defect in the ISTQB Glossary; in everyday speech, the underlying cause, often a wrong step in code, process, or data. | Code divides by zero when the quantity field is 0. |
| **Quality Assurance (QA)** | Activities focused on providing confidence that quality requirements will be fulfilled. QA works on the process to prevent defects. | Adopting review and coding standards to reduce defects escaping into testing. |
| **Quality Control (QC)** | Activities designed to evaluate the quality of a component or system, such as reviews and testing. | Executing test cases to find defects before release. |
| **Software Testing** | The process within the development lifecycle that evaluates the quality of a component or system and related work products. Testing identifies defects; fixing them is development work. | Executing a test case to check that login behaves as specified. |
| **Verification** | Checking that a work product meets its specified requirements (building the product right). Reviews and static checks are typical; the code does not need to run. | Reviewing a requirements specification against the agreed business need. |
| **Validation** | Checking that the product meets the user's actual needs in its intended context of use (building the right product). Testing and user acceptance are typical. | Users complete real business scenarios in acceptance testing. |


## Testing Levels

Testing is typically performed at different levels throughout the software development lifecycle.

| Term | Definition | Example |
|---|---|---|
| **Unit Testing** | A level of software testing where individual units or components of a software are tested. | A developer tests a single function to ensure that it is working correctly. |
| **Integration Testing** | A level of software testing where individual units are combined and tested as a group. | A tester verifies that the login module is working correctly with the user management module. |
| **System Testing** | A level of software testing where a complete and integrated software is tested. | A tester verifies that the entire system is working correctly, from the user interface to the database. |
| **Acceptance Testing** | Testing to evaluate whether a system satisfies business requirements and is acceptable for delivery, usually performed by users or business roles. | Users verify key scenarios and sign off before release. |


## Testing Types

There are many different types of testing, each with a specific purpose.

| Term | Definition | Example |
|---|---|---|
| **Ad-hoc Testing** | Informal testing performed without test analysis and test design. Unlike exploratory testing, ad-hoc testing has little planned learning behind it. | After smoke tests pass, a tester tries a few unplanned paths that look risky. |
| **Alpha Testing** | Acceptance testing performed in the developer's test environment by roles outside development (for example internal QA or customer representatives). | QA and customer representatives test a near-release build at the developer's office or lab. |
| **Beta Testing** | Acceptance testing performed at an external site by users outside the development organization, before general release. | A limited group of real customers uses the product and reports problems. |
| **Black-box Testing** | A specification-based approach: test from the specified behavior of a component or system, without relying on its internal structure. | A tester checks login behavior from the requirement, without reading the code. |
| **End-to-End Testing** | A methodology used to test whether the flow of an application is performing as designed from start to finish. | A tester simulates a user journey, from creating an account to making a purchase. |
| **Exploratory Testing** | A test approach where tests are dynamically designed and executed from the tester's knowledge, exploration, and earlier results. It is planned learning, not random clicking. | With a charter such as "checkout with an expired card," the tester explores, then adapts the next checks from what they learn. |
| **Functional Testing** | Tests to determine functional suitability: whether functions behave as specified in functional requirements. | A tester verifies that login accepts valid credentials and rejects invalid ones as specified. |
| **Non-functional Testing** | Tests to evaluate whether a component or system complies with non-functional requirements such as performance, security, and usability. | A tester verifies the application stays responsive at expected peak load. |
| **Performance Testing** | A non-functional test type to determine performance efficiency (for example response time and stability) under a particular workload. | A tester loads checkout at expected peak orders and measures response times. |
| **Regression Testing** | Change-related testing to detect whether defects were introduced or uncovered in unchanged areas. Usually a selected subset is re-run, not every test ever written. | After fixing tax calculation, re-run tax, checkout, and nearby order-history tests. |
| **Security Testing** | A non-functional test type to determine security: whether data and functions are protected as required. Test only with authorization. | An authorized tester probes session handling and reports evidence of a vulnerability. |
| **Smoke Testing** | A quick test type to gain enough confidence that a build is ready for planned testing. | After a new build, a tester checks that login and the main flows still work before deeper testing. |
| **Usability Testing** | Testing to evaluate effectiveness, efficiency, and satisfaction for specified users in a specified context of use. | Representative users attempt key tasks while observers note errors and feedback. |
| **White-box Testing** | An internal-structure-based approach (also called structural or code-based testing): design tests from code structure, branches, or coverage. | A developer uses coverage results to find untested branches in a calculation function. |


## Test Artifacts

These are the documents and other items that are created during the testing process.

| Term | Definition | Example |
|---|---|---|
| **Bug Report** | A document that describes a bug that was found during testing. | A tester creates a bug report with a detailed description of the bug, including steps to reproduce it. |
| **Test Case** | A set of preconditions, inputs, actions (where applicable), expected results, and postconditions, developed from test conditions. | A tester verifies that login with a locked account shows the specified message (see [the test-case guide](/how-to-write-test-cases-guide/) for the full format). |
| **Test Plan** | A document that describes the scope, approach, resources, and schedule of intended test activities. | A test manager creates a [test plan](/create-comprehensive-test-plan/) that outlines the entire testing process for a new project. |
| **Test Strategy** | A high-level document that defines the testing approach for a project. | A test architect creates a test strategy that defines the overall testing approach for a new product. |
| **Traceability Matrix** | A record that links requirements to test cases and results, so coverage and gaps are visible. The team maintains it as requirements and tests change. | Each requirement row points to its test cases; rows without tests show as gaps; see the [traceability matrix guide](/2019-04-13-Best-Approach-to-Creating-and-Maintaining-Requirement-Traceability-Matrices/). |


## Frequently Asked Questions (FAQ)

**Q: What is the difference between a bug, a defect, and an error?**

A: Think of a chain. An **error** is the human action (a mistake). It can create a **defect** in a work product (ISTQB lists bug, fault, and flaw as synonyms of defect). A **failure** is what you observe at runtime when the system does not meet requirements within limits. Example: a developer misreads a tax rule (error), writes the wrong formula (defect/fault), and checkout shows the wrong total (failure).

**Q: What is the difference between QA and QC?**

A: QA covers planned, process-level activities that give confidence quality requirements will be met (prevention). QC covers evaluation techniques such as reviews and testing that detect defects (detection). The same team often does both; labels vary by organization.

**Q: What is the difference between black-box testing and white-box testing?**

A: Black-box (specification-based) testing designs tests from specified behavior, without relying on internal structure. White-box (structure-based) testing designs tests from the internal structure, such as code branches and coverage.


## Try it on your project (15 minutes)

This is an audit, not a reading exercise. Take five terms your team actually writes in documents or tickets (for example: *defect, incident, regression, severity, exit criteria*; anonymize the documents; copy terms only, no project names or links).

For each term, fill in:

| Term (yours) | Meaning in your documents | Meaning in this glossary | Match? (same / narrower / wider / different) | Action (keep, align wording, or add local note) |
|---|---|---|---|---|
| 1. | | | | |
| 2. | | | | |
| 3. | | | | |
| 4. | | | | |
| 5. | | | | |

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Mismatch count | Terms marked narrower/wider/different / 5 | 0 unexplained mismatches; every mismatch has an action |
| Re-audit result | Repeat after aligning wording, next documentation update | Mismatches trending to zero |

**Insight:** the common failure is not ignorance of terms but *glossary drift*: the same word quietly meaning different things in test reports, bug trackers, and contracts. Define each term once in your project glossary, link to it, and reuse the wording; where local usage legitimately differs, say so in a local note instead of silently diverging.

## Sources

- ISTQB Glossary (glossary.istqb.org), official API definitions checked on 2026-12-12: defect (bug/fault/flaw synonyms), error, failure, verification, validation, quality assurance, quality control, ad hoc and exploratory testing, regression testing, white-box testing, and test case wording is paraphrased here for beginners. <https://glossary.istqb.org/en/search>
- Atlassian, "Software testing in continuous delivery": practical overview of manual/automated testing in a delivery pipeline. <https://www.atlassian.com/continuous-delivery/software-testing>

Definitions were simplified for beginners; where exact ISTQB wording matters (exams, audits), use the glossary itself.


{% include blog-footer.html %}
