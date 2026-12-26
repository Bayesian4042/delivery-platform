# Delivery workspace | Next.js design system

## Install

Copy app/design-system into the existing App Router tree, under src/app if applicable. No external UI dependency is needed for this starter. It expects React, TypeScript and a Next.js root layout. Apply an Inter font variable named --font-inter using the host font loader. Keep the host body margin at zero. Start the host app and visit /design-system. Delivery_Preview.html is an offline React rendering of the same lab for quick review. It uses a system font fallback when Inter is unavailable.

The route mounts the Delivery component in delivery-kit.tsx and its scoped delivery.css. The desktop navigation opens seven project sections. On narrow screens use the horizontally scrollable section selector. The supplied reference uses local state and browser storage for a single proposal. It has no authority to sign contracts or send data. Keep this route in a development-only build. Remove it from production.

## Visual decisions

Use [Sprintrix](https://shadcn-nextjs-sprintrix-app-template.vercel.app/workspace/projects) for Slack light colour and Inter typography only. Default to a white canvas with a lavender sidebar and plum selection. Keep optional dark mode and simulated Microsoft sign-in. Do not use the corporate blue palette.

### Management experience

Use Projects as the landing page. Start with two columns of client summaries, one on phones. Give priority to the next decision and business impact. Only show a filled action for the highest-priority decision. A secondary table can support larger portfolios. Reserve timelines for Delivery Plan, and boards for Studio. Avoid an issue inbox, team trees, keyboard-first navigation or a global issue creation button. Use plain-language actions. Give change comparisons their own page with a visible return path.

### The decision screen

A manager should understand the consequence before reading a chart. Use one headline, supporting evidence and one primary verb. Put the next reversible action first. Keep commercial approval distinct from saving a draft. When a date depends on a condition, state the condition in the same view.

Use this content order for Compass.

1. Article Master Management, Compass Group, Karl Marx and approved baseline.
2. Recommendation to defer optional analytics, subject to client agreement and clearing the data gate.
3. Catalogue readiness and remaining exceptions, separated from the commercial request.
4. Comparison of scope, date, cost and margin. Select one proposal without applying it. Expand the calculation and source records in place.
5. Show who must approve, what will change and how to return to the original evidence.

### Interface tokens

| Token    | Light                   | Use                                  |
| -------- | ----------------------- | ------------------------------------ |
| Surface  | #FFFFFF                 | Workspace background                 |
| Sidebar  | #F3F1F6                 | Navigation                           |
| Ink      | #222027                 | Primary text                         |
| Muted    | #66616E                 | Secondary context                    |
| Border   | #E5E3E8                 | Separators                           |
| Primary  | oklch(0.37 0.14 323.23) | Active navigation and primary action |
| Decision | #F8F4FA                 | One highlighted decision             |
| Positive | #096B59                 | Validated or complete                |
| Caution  | #965100                 | Risk with text label                 |
| Critical | #B52644                 | Blocked release                      |
| Focus    | #A36BA8                 | Keyboard outline                     |

Keep delivery.css as the token source. Scope shadcn theme aliases to the workspace, including popover portals. Prefer semantic colour variables over literal colours in features. Use a 4px spacing scale with 8px control gaps, 16px content gutters and 24px between sections. Use 12/16 labels, 14/20 body, 18/26 headings and 22/32 figures. Use tabular numbers. Align numeric columns right. Format dates as 12 Mar 2027. Display Indian currency abbreviations with full accessible values.

## Product components to build

| Component        | Contract                                                                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WorkspaceShell   | 228px sidebar, 58px toolbar, breadcrumbs, account menu, one contextual primary action. Keyboard shortcut for search.                                      |
| ProjectSummary   | Header with client, phase and health. Show progress, owner, due date, decision, consequence and a direct action. Keep the existing filter when returning. |
| ProjectHeader    | Client, project, lead, baseline, six horizontal tabs. Keep the current project visible during drill-down.                                                 |
| TemplateEditor   | Left outline, central editor, right inspector. Use shadcn Sheet at narrower widths. Preview before publishing.                                            |
| ImportReview     | File and page or sheet on left. Field mapping and editable errors on right. Sticky summary with unresolved count and confirm action.                      |
| WorkPlan         | Expandable table with pinned identifiers and time-aligned Gantt. Baseline outlined, current solid, proposed dashed. Use a table alternative for dates.    |
| EvidenceSheet    | 440px side sheet. Show cause, linked evidence, owner and next action. Restore prior focus on close.                                                       |
| ImpactComparison | Sold, current and scenario values plus signed deltas. Show assumptions and a single decision action. Require a reason on reject.                          |
| DecisionLog      | Actor, timestamp, version, reason and links to before/after records. Use an AlertDialog for irreversible actions.                                         |

Use shadcn Button, Input, Table, Badge, Dialog, Sheet, DropdownMenu, Tabs and Tooltip where the host supplies them. Use Lucide icons at 16px with text labels. Keep one summary per project. Avoid decorative charts and giant KPI tiles. Default project health to No update when the evidence is missing.

## Quality checks

- Desktop 1440 and 1280. At 1024 reduce rail and move secondary columns into details. At 390 use a navigation drawer, one-column forms and horizontally scrollable data regions. The page itself should not scroll sideways.
- Preserve focus rings, keyboard navigation, Escape dismissal, reduced motion and touch targets of at least 44px in mobile product screens. Pair every status with words. Test Slack light and 200% zoom.
- Define skeleton, empty, filtered-empty, recoverable error, permission denied, saving and stale version states. Never show success before storage confirms. Do not use disabled placeholders as navigation.
- The project design reference was checked with strict TypeScript and a standalone browser bundle. Run the host Next.js build and accessibility suite after integration.
