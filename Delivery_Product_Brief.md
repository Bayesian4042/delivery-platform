# Delivery Platform | Product brief and engineering plan

**Build a full software delivery product for Heizen.** A delivery team should be able to run a real engagement here, from a qualified opportunity to measured customer value. Compass Group’s Article Master Management is the first project. The platform must also work for the next client without a code change.

## 1. Product promise

Help teams ship high-quality supply chain software on time. Protect client trust, revenue, margin and a sustainable workload. Put the decision that matters most on the first screen. Let the user check the evidence and act in the same place.

**Example of the experience**

> Compass needs a second approval step. You can keep 12 March and 30% margin if Compass agrees to move optional analytics to Phase 2. Keeping both features needs ten more working days. The catalogue still has 190 exceptions to clear.

The next action is **Compare options**. One click shows the trade-offs. Another reveals the signed scope, estimate and dependency chain. Saving a proposal must never count as client consent. Once authorised, update the plan, budget and engineering work together. When no decision is needed, show the next milestone, its owner and the evidence needed to complete it.

### What to build

- Build a multi-project, multi-user product with durable records, real roles, secure documents, version history and working integrations. No scripted progress, fake approvals, hardcoded customer logic or reset button in the live product.
- The supplied Next.js workspace is a design reference. Its sample account, local saving and static data are isolated examples. Replace the data boundary in the product. A finished screen must work against stored records, including empty and failure states.
- Start by inspecting the repository, sales handover and existing Studio contracts. Reuse their IDs, identity and permissions when available. Keep sales pipeline ownership outside this product. A project can also start with a manually entered brief when there is no upstream connection.
- Use the existing engineering stack where possible. For a greenfield build use Next.js App Router, TypeScript, shadcn/ui, Tailwind, NestJS, Prisma and PostgreSQL. Store files in private object storage. Use background jobs for long imports, exports, sync and forecasting. Start with one modular service, one web app and a worker. Avoid splitting services prematurely.
- Source files under references provide a proposed delivery workflow and stage ownership. This brief supersedes legacy UI instructions. Keep the PM, FDE and SDE close to the client. Do not assign routine accountability to founders.

### Customer, business and team outcomes

| Perspective         | Questions the product must answer                   | Evidence                                                                                   |
| ------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Customer            | Did article onboarding improve? Are errors falling? | Time from submission to approval, rejected submissions, first-pass validation and adoption |
| Client relationship | Are commitments clear and being met?                | Agreed milestone dates, acceptance history, open decisions and response time               |
| Business            | Is the project financially healthy?                 | Sold vs forecast margin, billing milestones, outstanding invoices and approved changes     |
| Delivery team       | Is the plan achievable without overload?            | Weekly allocations, leave, blocked work, rework and a voluntary team pulse                 |

Agree targets and measurement windows with the client during discovery. Store source, owner and measurement date. Do not treat story completion or hours worked as business value.

## 2. Design research and working principles

Use Slack light styling, project-first navigation and plain English. Preserve the calm, compact feel of the supplied workspace. Keep requirements and technical details one level deeper than the decision. Give management a route from portfolio to evidence without forcing them through issue queues.

Study these public screens. Spend one short design pass on this. Save a table in docs/patterns.md with the URL, observed interaction, what to use, what to omit and the target component. Verify the observed behaviour before describing it. If a site is unavailable, record that and keep building. Use the public interfaces as references. Implement original components without borrowing proprietary source, logos or customer data.

| Reference                                                                                                                                                                                                              | Inspect                                                      | Product decision                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| [Sprintrix projects](https://shadcn-nextjs-sprintrix-app-template.vercel.app/workspace/projects)                                                                                                                       | Slack light palette and type                                 | Use the plum selection, lavender rail, white canvas and Inter. Choose delivery-specific navigation independently. |
| [Rocketlane templates](https://help.rocketlane.com/support/solutions/articles/67000692193-how-to-create-project-templates-) and [project creation](https://help.rocketlane.com/support/solutions/articles/67000716376) | How reusable phases, tasks and placeholders become a project | Preview the template, assign people, review imports, create an independent project.                               |
| [Productive forecasting](https://help.productive.io/en/articles/4611165-forecasting-and-profitability-charts-in-budgets)                                                                                               | How planned work affects forecast costs and profit           | Put the financial consequence next to the decision.                                                               |
| [Scoro quoted vs actual](https://support.scoro.com/hc/en-us/articles/12383234670477-Quoted-vs-Actual-table)                                                                                                            | Compare the sale with actual delivery                        | Separate original sale, approved baseline, actuals and forecast.                                                  |
| [Monday Excel import](https://support.monday.com/hc/en-us/articles/360000219209-Import-files-from-Excel)                                                                                                               | Column mapping, duplicates and conflict handling             | Keep the source visible until the user confirms.                                                                  |

## 3. Compass Group | Article Master Management

This is the first implementation context. People, terms, dates, counts, customer requirements and rates below are illustrative test fixtures. Validate with the customer before loading actual records. Use English UI, Indian currency and these German sample names only in development.

| Person        | Role            | Responsibility                                                       |
| ------------- | --------------- | -------------------------------------------------------------------- |
| Karl Marx     | PM              | Scope, outcomes, schedule, change requests and stakeholder decisions |
| Anna Weber    | FDE             | Solution design, mapping rules, effort and release quality           |
| Felix Braun   | SDE             | Mapping validation, exceptions and regression tests                  |
| Lena Hoffmann | SDE             | Article review and approvals                                         |
| Jonas Keller  | Sales Lead      | Pricing and commercial approval                                      |
| Eva Schneider | Account Manager | Client relationship and signed terms                                 |
| Clara Vogel   | Finance Lead    | Cost model, margin, billing and reconciliation                       |
| Max Fischer   | Client sponsor  | Business approval, acceptance and adoption                           |

### Scope of the delivered software

Compass needs consistent article records before downstream use. In the example, the delivery team builds intake, category mapping, validation, human review, publication and change history. The delivery platform tracks that work and its results. The client’s catalogue remains in its own source system. Do not turn the platform into a customer-specific master data application.

| Work package | Deliverable                                            | Acceptance evidence                                                        |
| ------------ | ------------------------------------------------------ | -------------------------------------------------------------------------- |
| WP-01        | Profile the catalogue and agree definitions            | Versioned data dictionary, business owner and quality baseline             |
| WP-02        | Validate article code, description, unit and hierarchy | Duplicate codes, missing fields and invalid units are flagged with reasons |
| WP-03        | Assign one approved hierarchy path per article         | Batch reconciliation and exception ownership                               |
| WP-04        | Review uncertain records                               | Reviewer, timestamp, decision and correction retained                      |
| WP-05        | Publish accepted records                               | Failed validation prevents publication. Retry cannot create duplicates     |
| WP-06        | Pilot and handover                                     | UAT evidence, rollback test, training and support owner                    |
| WP-09        | Optional analytics                                     | Unstarted, separately accepted scope with no required release dependency   |

### Evidence and decisions

- Objective AMM-V1. Reduce median approval time from five to two working days while maintaining full validation. Compare the first 30 days after adoption with an agreed baseline window. Show the number of completed requests and still-open items. This target is a hypothesis.
- REQ-04 → WP-03 → engineering story AMM-41 → test AT-04 → Batch 07. Of 6,000 articles across 357 hierarchy paths, 5,810 match. 142 lack category references and 48 have ambiguous matches. These sets are disjoint. Matched rate is 96.83%. Show numerator, denominator, source version, last sync and responsible owners. Missing source evidence means unknown.
- Karl sees **190 exceptions block full release**. Open Studio to view the two groups and assign remediation. A rerun clears only resolved IDs. Rerunning the same batch cannot double count. Approval of CR-014 never clears a failed data gate. Full release needs every article valid, acceptance sign-off and no critical blocker.
- CR-014 is a separate request for a second approver on ambiguous matches. The signed scope includes manual review, not a second approval. Show the relevant clause before classification. Anna estimates 240 h. The proposed analytics swap is permissible only after dependency, skill, calendar and client checks. “Keep 12 March” is conditional on resolving the data gate.
- The reference date is 12 Feb 2027. Original target is 12 Mar 2027. Show dates relative to the project calendar in live use. The test calendar assumes Monday–Friday and no holidays.

## 4. Routes and interaction contracts

| Route           | Build                                                                                                                                                                                                                          | Primary action                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| /projects       | Default landing. Project summaries with client, phase, PM, due date, progress, next decision and consequence. Search, filter by lead or health, and add a table option for larger portfolios. Keep Gantt inside Delivery Plan. | Open project or New project             |
| /overview       | Compact exception list sorted by blocked releases, milestone slips and margin risk. Show owner, evidence timestamp and reason.                                                                                                 | Jump to affected task, change or budget |
| /templates      | Folder/type filters, versions, state, usage count, owner and row menu. Tabs for Active, Drafts and Archived.                                                                                                                   | Create, import, edit or duplicate       |
| /templates/[id] | Outline on left, selected item in centre, fields on right. Reorder steps and preview a generated project.                                                                                                                      | Validate and publish                    |
| /people         | People by role, weekly capacity, assigned hours, remaining hours and overbooking.                                                                                                                                              | Inspect allocations for a week          |
| /projects/[id]  | Persistent name, customer, PM, stage and baseline version. Seven project sections below. Use the project sidebar on desktop and a compact section selector on mobile.                                                          | Resume the next open decision           |

### Project tabs

1. **Overview**. Business problem, agreed KPI, starting value, target, measurement owner and due date. Show actual progress, next milestone, forecast margin and at most three exceptions. Expand each to its trigger, evidence, recommended action and owner. Never infer business value from delivery progress.
2. **Delivery Plan**. Tree table with WBS ID, task, owner, effort, start, finish, dependency and status. List, Gantt and RACI use the same task IDs. Inline edits validate before saving. Show critical path and original bars as an overlay. Open a side sheet for acceptance criteria, evidence and activity. Editing a committed scope, cost or date creates a proposed change.
3. **SDLC Studio**. Requirements, design, backlog, tests and releases as linked views. Connect business objective → requirement → work package → story → test → release. Display PRD, HLD, LLD and decisions from Documents. Link an issue to a milestone and demonstrate two-way navigation. Completing a story updates progress once. Failed acceptance tests block release. A failed test goes to triage, never straight to billing.
4. **Documents**. Brief, SOW, proposal, WBS, estimates, RACI, requirements, designs and status report. Show version, uploader, source, linked stage and review state. Preview, replace as a new version, download original and compare mapped values.
5. **Change Requests**. Filter by state. Right sheet for intake. Full-width comparison for estimates and approvals. Preserve original request, linked test or requirement, requester, rationale, decision, approver and timestamp.
6. **Financials**. Compare Sold, Current baseline, Actual to date, Forecast at completion and Proposed. Show hours, cost, fee, margin and date variance. Separate invoiced amounts from contract value. Do not calculate final margin from partial costs.

7. **Team**. Show named assignments, weekly capacity, planned vs actual effort, responsibilities and handover acceptance. Link to a person’s cross-project availability subject to access controls.

### Ownership and gates

Use the supplied matrix as the proposed default. Map roles to named people during setup. One accountable person and at least one responsible person per activity. Allow the same person in both. No founder fallback. A PM owns the outcome and coordination, the FDE owns technical quality, SDEs implement and test. The client accepts deliverables. Split internal approval from client agreement.

| Stage                | Internal lead | Evidence needed to leave                                                                |
| -------------------- | ------------- | --------------------------------------------------------------------------------------- |
| Sales                | Sales Lead    | Qualified brief and opportunity reference, imported from pipeline                       |
| Pre-Sales            | FDE           | Preliminary scope, assumptions, feasible approach, estimate range                       |
| Contracting          | Sales Lead    | Finance margin check and accepted SOW or paid discovery terms                           |
| Mobilisation         | PM            | Named team, available capacity, escalation path and kick-off                            |
| Discovery & Planning | PM            | Requirements, KPI baseline, WBS, critical path, Gantt, budget, RACI and client approval |
| Execution            | FDE           | Reviewed implementation and passing release tests                                       |
| Release              | FDE           | UAT sign-off, pilot if required, rollback plan, deployment and hypercare                |
| Value & Closure      | PM            | Outcome evidence or scheduled follow-up, handover, finance reconciliation and lessons   |

A project may be commercially closed with an open KPI follow-up. Keep an outcome owner and date. Display “Awaiting measurement” until observed.

## 5. Reusable templates

Support Fixed Price, Time & Material, Paid Discovery and Proof of Concept as editable packs. Calculate T&M billing from approved billable hours and effective rates, subject to caps. Treat paid discovery as its own contract with a decision to stop or start implementation. A proof of concept ends with an agreed evaluation. Implement a shared template registry. Each template has an ID, type, version, state, owner and ordered children. Types include lifecycle, phase, document, planning, financial, SDLC and governance. A lifecycle references exact published child versions. Resolve the complete tree before creating a project.

- New starts blank or from a file. Duplicate creates a distinct draft. Edit a published template by cloning its latest version. Publish only after validating names, required fields, owners, dependency cycles and references. Offer an explicit version comparison.
- Instantiate in one transaction. Copy values and allocate fresh project-local IDs. Remap all parent, predecessor and artifact links. Store the source template ID and version. Later edits must never change an existing project.
- Delete an unused template after confirmation. If referenced by a project or another template, show the affected items and offer Archive. Archived versions stay readable for existing references. Exclude archived packs from creation. Flag archived dependencies for replacement before creating a new project. Restore is explicit.
- The editor supports add, remove, reorder, duplicate, optional stages, owner placeholders, required evidence, approval roles and relative dates. Deleting a referenced task must show broken links before commit.

## 6. PDF and Excel contract

Implement a shared flow for templates and projects. Select file → parse locally → choose sheet or pages → map → review corrections and conflicts → confirm → save version. A cancelled import leaves the live project unchanged.

| Input                           | Mapping                                                                                                                                | Output                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Text PDF brief, proposal or SOW | Client, project, objective, dates, currency, fee, scope, exclusions, milestones. Show matched text and page number next to each field. | Download original. Generate a reviewed PDF summary.      |
| Excel WBS                       | Task ID, parent ID, phase, task, effort hours, duration in working days, predecessor IDs, owner role, start, status                    | Editable XLSX with stable IDs and a print-ready plan PDF |
| RACI, estimates, requirements   | Separate sheets linked by task or requirement ID. Preserve unmapped columns for review.                                                | XLSX for editing and PDF for review                      |
| Template pack                   | Excel sheets for metadata, phases, tasks, fields, gates and roles. PDF outlines create draft fields only.                              | Round-trip XLSX and readable PDF                         |
| Status and change decisions     | Derived from saved records                                                                                                             | PDF summary and Excel comparison with baseline IDs       |

Use a browser-side text PDF parser and workbook library behind adapters. Load them only on demand. Show unmatched fields as “Needs review”. For image-only PDFs, offer manual entry or Excel. Do not invent OCR results. Never evaluate uploaded formulas or macros. Support Indian currency grouping and unambiguous dates. Reject invalid dates, negative hours, missing mandatory fields, duplicate keys, cycles and unknown references with exact source locations. Preview updates vs new rows. Match by stable IDs. Default to keeping existing values on conflict. Reimporting an unchanged file must not duplicate work. Escape spreadsheet formula-like text on export.

Create downloadable sample files in the app using the same export functions. Include a two-page brief PDF, clean workbook and a second workbook containing a missing owner, duplicate ID and cycle. Demonstrate real parsing by changing a value, importing and viewing its source. Keep originals in access-controlled storage under the agreed retention policy. Validate again on the server before persistence.

## 7. Change control and decision maths

Source can be a sprint review, client request, UAT or pilot. PM compares evidence with signed scope. In-scope defect → assign SDE, retest, return to the failed gate. No commercial uplift. Good-to-have → Phase 2 backlog with reason, no changes to current plan. Must-have → justification linked to end value, FDE estimate, finance impact, client agreement and authorised internal approval. If rejected, retain the baseline and require a decision on a blocked release.

Use the Compass CR-014 fixture above.

| Measure        |    Original | Absorb change | Client funds change |
| -------------- | ----------: | ------------: | ------------------: |
| Hours          |       1,200 |         1,440 |               1,440 |
| Cost           |        ₹21L |        ₹25.2L |              ₹25.2L |
| Contract value |        ₹30L |          ₹30L |                ₹36L |
| Gross profit   |         ₹9L |         ₹4.8L |              ₹10.8L |
| Gross margin   |         30% |           16% |                 30% |
| Finish         | 12 Mar 2027 |   26 Mar 2027 |         26 Mar 2027 |

Assume 4 Jan 2027 start, weekdays only, no holidays, 120 productive hours per week and ₹1,750 per hour. Seed three fully allocated engineers at 40 hours each. Budget the 240 extra hours as sequential critical work with all three available. With other allocations use actual capacity. An increase in hours does not automatically imply a release delay.

- Store money in integer paise. Cost = hours × cost rate. Gross margin = (contract value − forecast cost) / contract value. Return unavailable on zero revenue. Fee needed = max(0, forecast cost / (1 − target margin) − current contract value). Reject targets ≥100%. Round once at the currency boundary.
- Model a third choice, scope swap. Select unstarted tasks to remove, validate dependencies and subtract only avoided future effort. Do not erase sunk costs. Show when swapping equal hours still moves a milestone.
- Preview the affected work, funding source, weekly load, critical path, finish, fee and margin before approval. Recompute on input change. Require documented approval of revised dates even if margin stays unchanged.
- On approval, atomically append a new baseline, delta, funding decision, WBS items, milestone dates, Studio backlog links and audit record. Keep sold terms and v1 immutable. Prevent double approval using change ID and expected baseline version. Recalculate stale proposals. Preserve actual work and previous exports.

## 8. Product architecture and safeguards

### Identity, workspaces and access

Use Microsoft Entra ID for production sign-in. Validate identity and membership on the server and enforce tenant, workspace, project and action permissions on every query, download and write. Support invited client reviewers with access only to explicitly shared scope, milestones, documents and approvals. Never expose internal cost, margin, staff rates, notes or other customers through direct links or exports. Use separate client-safe report templates. Sign-out invalidates sessions. Protect mutation endpoints and revoke access promptly.

Keep the requested simulated Microsoft sign-in in the isolated design reference and local development only. Production must reject a mock identity configuration and never fall back silently. Keep identity IDs distinct from role names. Changing assignments cannot rewrite who approved earlier work.

### Data model and commands

| Domain     | Records and invariants                                                                                                                                                                 |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Engagement | Workspace, Client, OpportunityRef, Engagement, ContractVersion, Stage, Handover. One scoped opportunity key. Record sender, recipient, attachments, pending items and acceptance time. |
| Delivery   | Project, Baseline, Milestone, WorkItem, Dependency, Assignment, CapacityCalendar, Worklog. Use stable IDs. Baselines are append-only.                                                  |
| Studio     | Requirement, Design, Story, TestRun, Release, EvidenceLink, ExternalRef. One authoritative owner for each synced field. Preserve source timestamps.                                    |
| Commercial | RateCard, CostEntry, FundingDecision, InvoiceMilestone, Invoice, Payment, Scenario. Effective-dated rates and currency per contract.                                                   |
| Governance | Risk, Issue, Assumption, Decision, ChangeRequest, Approval, AuditEvent, OutcomeMeasurement. Evidence and reason required for overrides.                                                |
| Content    | TemplateVersion, DocumentVersion, Mapping, ImportJob, ExportJob. Only approved versions can change committed values.                                                                   |

Expose typed services and API contracts for the following operations. Route names are suggestions. Every write carries a request ID and expected aggregate version. Return validation errors at field level. A stale approval returns a conflict and the new comparison.

- POST /engagements/from-opportunity captures a deduplicated handover. POST /projects/from-template instantiates the version and owners.
- POST /imports stages a file. GET /imports/{id}/preview returns source locations and warnings. POST /imports/{id}/commit validates and saves confirmed rows.
- POST /projects/{id}/baselines records scope, schedule, cost, approvals and KPI targets. GET /projects/{id}/health includes the evidence behind each alert.
- POST /changes/{id}/scenarios calculates options without committing them. POST /changes/{id}/submit freezes the comparison for review. Approval is tied to this exact version. A later edit invalidates the old approval.
- POST /changes/{id}/approve records the authorised decision. Apply only after all required approvals. Use a database transaction and outbox. If the external Studio is down, mark sync pending, retry idempotently and expose reconciliation. Never claim external success before acknowledgement.
- POST /releases/{id}/evaluate returns all blockers. POST /releases/{id}/accept records the named approver and evidence. A new failure invalidates readiness.
- POST /projects/{id}/outcomes appends a measurement. POST /exports creates an authorised, versioned report. Check access again at download.

### Scheduling and intelligence

Use working calendars, holidays, time zones and role availability. Implement finish-to-start, start-to-start, finish-to-finish and start-to-finish dependencies with lags. Detect cycles. Calculate earliest and latest dates, float and critical path. Distinguish hard constraints from targets. Show conflicts instead of silently moving contractual commitments. Resource constraints can make the earliest feasible date later than the dependency-based date.

Calculate forecast cost from actuals plus remaining effort at applicable rates. Explain every warning with trigger, observed value, expected value, source time, owner, impact and next action. Do not suggest a scope swap when the candidate is committed elsewhere or blocks delivery. Do not optimise for margin by hiding team overload. Use rules for deterministic calculations. Optional AI can propose mappings and summarise evidence with references. Require review before any write. Keep customer data inside approved processing boundaries. The core workflow must work without an AI provider.

### Operations

Version migrations, integration contracts and templates. Run import validation, file checks and access checks before publication. Keep secrets out of client bundles. Record audit events for uploads, changes, approvals, access changes and releases. Monitor failed imports, stale sync, job retries, export failures and approval conflicts. Add backup restoration tests and a rollback procedure. Separate synthetic development fixtures from production data.

## 9. Implementation order

Build in working increments. Each increment includes persisted data, loading, empty, permission, failure and retry states, tests and operator notes. Continue through the full lifecycle.

| Order | Ship                                                                  | Completion evidence                                                                                |
| ----- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1     | Foundations, identity, membership, project list, design tokens        | Two organisations cannot read each other’s data. Refresh and deep links work.                      |
| 2     | Opportunity handover, proposal, assignment, contracts and templates   | An authorised PM starts a project. A second project stays independent when a template is archived. |
| 3     | PDF/Excel intake and document versions                                | An edited workbook round-trips. Invalid imports leave previous records untouched.                  |
| 4     | Discovery, RACI, WBS, Gantt, calendars and baselines                  | A predecessor slip affects only dependent work. Overbooking is visible.                            |
| 5     | Studio integration, tests, release gates and evidence                 | A failed test explains an exception. A repeat sync never creates duplicate tasks.                  |
| 6     | Change scenarios, decision workflow, profitability and billing        | CR-014 shows correct alternatives and applies once after approval.                                 |
| 7     | Pilot, release, support, value tracking and closure                   | Failed gates block release. Closure leaves an assigned KPI follow-up if necessary.                 |
| 8     | Portfolio exceptions, notifications, reporting, operational hardening | Cross-project risk is explainable. Access, resilience and restore tests pass.                      |

## 10. Release acceptance

1. Create an engagement without Compass data or a hardcoded customer ID. Run it through closure. Reopen on a second device and verify permissions and history.
2. Import 6,000 sample article results. Prove 5,810 + 142 + 48 = 6,000. Resolve one ambiguous article. Exactly 189 remain. Restore the earlier source version and retain both events.
3. Compare all CR-014 options. After an approved swap the baseline remains 1,200 h, ₹21L cost, ₹30L fee and 30% margin. Retain WP-09 in Phase 2. If the swap is infeasible, explain why. Reject duplicate or stale approval. Test rejection and an in-scope fix separately.
4. Verify client-safe pages and files by signing in as Max. Attempts to download internal finance exports or view another client must fail server-side.
5. Simulate unavailable Studio, expired login, a corrupt workbook, missing approval, conflicting edits and a failed export. Preserve the user’s work and offer a clear recovery step.
6. Test keyboard-only use, contrast, zoom, mobile routes and print output. Capture desktop and mobile screenshots of the project, Gantt, template editor, import review and scenario comparison.
7. Run lint, strict type checking, unit, integration, accessibility, end-to-end and production build checks. Deliver migrations, setup instructions, API contracts, OpenAPI spec, runbook, release notes and a list of external dependencies still awaiting real access. Never mark a sandbox check as a live integration test.

### Decisions to confirm with Heizen and Compass before go-live

Confirm the real article hierarchy, duplicate rules, units, publishing system, service owner, approval authority, contractual terms, KPI denominator, SSO tenant, data residency and actual Studio endpoints. Build configurable interfaces while these details are being agreed. Do not manufacture sign-off.
