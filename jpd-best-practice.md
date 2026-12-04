# Jira Product Discovery Best Practices

*Capture ideas, attach evidence, prioritize and roadmap, then link to Jira delivery*

- **Launched:** Open beta announced 2022; generally available June 2023 (GA announcement posted 8 June 2023) ([source](https://community.atlassian.com/t5/Jira-articles/Jira-Product-Discovery-is-now-generally-available-for-all/ba-p/2384206))
- **Adoption:** No general-availability customer count published; Atlassian cited thousands of customers (e.g. Canva, Cisco) during the beta (Unleash 2023) ([source](https://www.atlassian.com/blog/development/atlassian-unleash-2023-agile-devops-jira-product-highlights))

## Introduction

Jira Product Discovery is Atlassian's tool for product teams to capture ideas, attach evidence to them, prioritize with scoring fields and views, and link ideas to Jira work items for delivery. A successful adoption gives product, engineering and stakeholders one shared backlog of ideas, a consistent scoring approach, and delivery progress visible from the idea itself.

---

## Initiation

### Start From the Discovery Template

*Phase: Initiation*

Atlassian's quick start guide begins with creating a space from the product discovery template rather than building one from scratch.

- Create the space from the Projects menu and choose the Product discovery template.
- Pick a clear space name and scope, such as one product area or one team.
- Add a handful of real ideas first, then adjust fields and views to fit them.
- Follow the guide's order: roles, ideas, fields, insights, prioritization, roadmap, then connecting to Jira.
- Treat the first weeks as a pilot and refine before inviting a wider audience.

**Why it matters.** The template and the guided order give a working baseline, so configuration decisions are made against real ideas instead of guesses.

**Related best practices:** Assign Roles and Access Deliberately

**Sources**

- [8 steps to get started with Jira Product Discovery](https://www.atlassian.com/software/jira/product-discovery/guides/getting-started/quick-start) — Atlassian (Atlassian docs)

### Assign Roles and Access Deliberately

*Phase: Initiation*

Space roles decide who needs a license and who can change fields, workflows and views, so set them before ideas pile up.

- Keep administrators and creators to the people who run discovery; both must be licensed users.
- Use contributors for stakeholders: they are unlicensed and can add comments, insights, votes and reactions.
- Allow contributors to create ideas only if you want that, via Space settings > Features > Create ideas.
- Choose the space access level on purpose: open gives everyone on the site the creator role, limited gives the contributor role, private restricts to added people.
- Use custom roles for extra permissions such as publishing views.

**Why it matters.** Only admins can edit fields, workflows and types, and access defaults differ sharply between open, limited and private spaces.

**Related best practices:** Publish Views With Care

**Sources**

- [Manage space roles](https://support.atlassian.com/jira-product-discovery/docs/manage-space-roles/) — Atlassian (Atlassian docs)

### Define Idea Types Before Scaling

*Phase: Initiation*

Ideas are the basic unit of a space, and custom types let you separate different kinds of discovery work.

- Define types that match how your team talks, such as user problem, opportunity, bet or solution.
- Add types under Space settings > Types and workflows; this needs the Administer space permission.
- Give each type the fields that matter to it, such as goals, team or impact.
- Each type can have its own workflow of statuses and transitions.
- Connection fields between types are a Premium feature and carry no built-in hierarchy; build the visual hierarchy with filters and grouping.

**Why it matters.** Atlassian describes types and their fields as the structure of a space, and changing them later affects every view built on them.

**Related best practices:** Build a Scoring Model From Fields

**Sources**

- [Configure your type of ideas and their hierarchies](https://support.atlassian.com/jira-product-discovery/docs/create-and-configure-idea-types/) — Atlassian (Atlassian docs)
---

## Planning

### Build a Scoring Model From Fields

*Phase: Planning*

There are no dedicated impact or effort field types; you assemble scoring from standard fields and formulas.

- Use Rating (1 to 5) or Slider (1 to 100) for impact, effort, confidence and risk.
- Use a Number field for values such as reach in a RICE score.
- Combine them in a Formula field, using Weighted Score, Roll-up or a custom expression.
- Give Select and Multi-select options weights where a choice should carry a numeric value.
- Document the meaning of each scale in the field description so scorers stay consistent.

**Why it matters.** Scores are only comparable when everyone interprets the same fields the same way, and formulas keep the calculation visible and repeatable.

**Related best practices:** Compare Ideas in the Matrix View

**Sources**

- [Jira Product Discovery fields reference](https://support.atlassian.com/jira-product-discovery/docs/jira-product-discovery-fields-reference/) — Atlassian (Atlassian docs)

### Use Global Fields Across Spaces

*Phase: Planning*

When several spaces should score or categorize ideas the same way, a Jira admin can define a shared global field.

- Create global fields from the Global fields page under Jira apps, then add them to chosen spaces.
- Name, description and options stay identical in every space that uses the field.
- Space admins can migrate existing values, but only between fields of the same type; formula fields cannot be migrated.
- Vote fields cannot be global custom fields.
- Contact affected space admins before deleting one: deletion removes the stored data in every space.

**Why it matters.** A single definition keeps properties consistent across spaces and lets you update a field from one place.

**Related best practices:** Build a Scoring Model From Fields

**Sources**

- [Create and manage global fields](https://support.atlassian.com/jira-product-discovery/docs/create-and-manage-global-fields/) — Atlassian (Atlassian docs)

### Design a Simple Idea Workflow

*Phase: Planning*

A discovery workflow maps an idea from first capture to implementation using statuses, transitions and rules.

- Edit it under Space settings > Workflow; you need creator permissions.
- Keep statuses few and meaningful, then drag them into order in the diagram.
- Transitions also become drop zones when cards move on the board view.
- Use rules to restrict a transition or trigger an action; limits are 200 transitions per workflow and 10 rules per transition.
- Save changes with Update workflow.

**Why it matters.** Statuses drive board columns and filtering, so a small, agreed set keeps views readable and reviews short.

**Related best practices:** Define Idea Types Before Scaling

**Sources**

- [Manage your discovery space workflows](https://support.atlassian.com/jira-product-discovery/docs/manage-your-discovery-space-workflows/) — Atlassian (Atlassian docs)
---

## Execution

### Standardize Ideas With Description Templates

*Phase: Execution*

Description templates make ideas consistent so they can be compared and reviewed quickly.

- Open an idea and select Templates under the description field.
- Start from the predefined templates, such as hypothesis testing and problem definition.
- Create your own with +Create a template, giving it a title, content and short description.
- Use one template per idea type or stage so authors know what to fill in.
- Atlassian links Team Playbook plays for each template as inspiration.

**Why it matters.** Consistent descriptions reduce back-and-forth when ideas are reviewed and merged.

**Related best practices:** Collect Insights as Evidence

**Sources**

- [Use templates for your idea description](https://support.atlassian.com/jira-product-discovery/docs/use-templates-for-your-idea-description/) — Atlassian (Atlassian docs)

### Collect Insights as Evidence

*Phase: Execution*

Insights are pieces of user evidence that explain why an idea deserves priority.

- Add insights from an idea's insights panel, the Chrome extension, or Slack and Teams.
- Add a description, and a link to a Zendesk or Jira Service Management ticket or a Salesforce opportunity where relevant.
- Rate each insight so its significance can be aggregated into a field.
- Use labels to categorize, for example feedback from VIP customers.
- Capture Confluence interview notes with the Chrome extension by selecting text and adding it to an idea.

**Why it matters.** Ratings and linked data let prioritization rest on evidence rather than on who argued loudest.

**Related best practices:** Build a Scoring Model From Fields

**Sources**

- [What are insights?](https://support.atlassian.com/jira-product-discovery/docs/what-are-insights/) — Atlassian (Atlassian docs)
- [Use Confluence with Jira Product Discovery](https://support.atlassian.com/jira-product-discovery/docs/use-confluence-with-jira-product-discovery/) — Atlassian (Atlassian docs)

### Compare Ideas in the Matrix View

*Phase: Execution*

The matrix view plots ideas against pairs of scores so trade-offs are visible at a glance.

- Plot a pair such as effort level against business impact.
- Look for ideas that score well on both axes.
- Use it to narrow a large backlog to ideas that meet your criteria.
- Keep a list view beside it for sorting, filtering and detail.
- Use board and timeline views for roadmap conversations.

**Why it matters.** Atlassian positions the matrix as a faster way to compare ideas than reading scores one idea at a time.

**Related best practices:** Build a Scoring Model From Fields

**Sources**

- [Work with the matrix view](https://support.atlassian.com/jira-product-discovery/docs/work-with-the-matrix-view/) — Atlassian (Atlassian docs)

### Link Ideas to Jira Delivery Work

*Phase: Execution*

The Delivery tab connects an idea to Jira work items so discovery and delivery stay in sync.

- Open the idea, choose the Delivery tab, then Create work item or Link a Jira work item.
- Optionally embed the idea's description and fields into the new work item.
- You need to be a creator or admin in Jira Product Discovery, with matching Jira permissions.
- Linked items drive the Delivery progress bar, based on item counts or story points per status.
- Cross-site Cloud links work; connecting Data Center is a Premium feature.

**Why it matters.** Progress shown on the idea removes manual status reporting between product and engineering.

**Related best practices:** Track Delivery Progress on Ideas

**Sources**

- [Link an idea to a Jira work item](https://support.atlassian.com/jira-product-discovery/docs/link-an-idea-to-a-jira-issue/) — Atlassian (Atlassian docs)

### Publish Views With Care

*Phase: Execution*

Published views let stakeholders without a license or space access see a view through a link.

- A site admin must first enable published views under Jira apps > Jira Product Discovery > Access; it is off by default.
- Space admins can publish; give other creators the Publish a view permission through a custom role.
- Use Share > Publish to choose which fields and description to show, and check with Preview.
- Unpublish from the same menu; a green globe marks published views.
- Views sorted, filtered or grouped by fields such as votes, insights or custom formulas cannot be published.

**Why it matters.** Sharing is off by default and can reach the internet, so it needs an explicit admin decision and a deliberate choice of visible fields.

**Related best practices:** Assign Roles and Access Deliberately

**Sources**

- [Publish views](https://support.atlassian.com/jira-product-discovery/docs/share-project-views/) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Track Delivery Progress on Ideas

*Phase: Monitoring & Controlling*

Delivery fields show how far linked Jira work has progressed, directly in your discovery views.

- Add the Delivery status and Delivery progress system fields to list or board views.
- Choose between counting work items per status or using story points per status.
- Configure autofill dates so idea dates come from linked work items or Atlassian projects.
- Use the timeline view to review dates against what is actually moving.
- Review these fields in a regular product and engineering sync.

**Why it matters.** The progress fields are calculated from linked work items, so they stay current without separate reporting.

**Related best practices:** Link Ideas to Jira Delivery Work

**Sources**

- [Jira Product Discovery fields reference](https://support.atlassian.com/jira-product-discovery/docs/jira-product-discovery-fields-reference/) — Atlassian (Atlassian docs)
- [Manage your delivery tab](https://support.atlassian.com/jira-product-discovery/docs/manage-your-delivery-tab/) — Atlassian (Atlassian docs)

### Curate Roadmaps for Each Audience

*Phase: Monitoring & Controlling*

A roadmap brings ideas from one or more spaces into a single view for tracking initiatives.

- Create separate roadmap views for different audiences rather than one view for all.
- Filter ideas at roadmap level to exclude what a given audience should not see.
- Set roadmap permissions to control who can edit and who can view.
- Embed a JPD view in a Confluence page by pasting its URL.
- Review and refresh shared views on a fixed cadence.

**Why it matters.** Atlassian's roadmap documentation covers views and permissions specifically so one set of ideas can serve several audiences.

**Related best practices:** Publish Views With Care

**Sources**

- [Create and manage roadmaps](https://support.atlassian.com/jira-product-discovery/docs/create-and-manage-roadmaps/) — Atlassian (Atlassian docs)
- [Use Confluence with Jira Product Discovery](https://support.atlassian.com/jira-product-discovery/docs/use-confluence-with-jira-product-discovery/) — Atlassian (Atlassian docs)
---

## Closure

### Merge Duplicate Ideas Regularly

*Phase: Closure*

Merging combines similar or duplicate ideas into one target idea so evidence is not split.

- In the list view, select the ideas and choose Merge, or use the Merge option in an idea's side panel.
- Choose the target idea, the content to merge, and which description and values to keep.
- Merged ideas can be restored from the target idea's merged from section if a merge was wrong.
- Schedule a periodic backlog grooming pass for duplicates.

**Why it matters.** A single idea with consolidated evidence gives a truer picture of demand than several thin duplicates.

**Related best practices:** Archive Finished Ideas, Close the Loop

**Sources**

- [Merge ideas](https://support.atlassian.com/jira-product-discovery/docs/merge-ideas/) — Atlassian (Atlassian docs)

### Archive Finished Ideas, Close the Loop

*Phase: Closure*

Archiving removes ideas from the active backlog without deleting them, keeping views focused.

- Select ideas in a view and click Archive on the floating bar.
- Restore later via the space name menu > View archived ideas.
- Before archiving, record the outcome in a comment so contributors who followed the idea can see it.
- Update or unpublish shared views that still show the idea.
- Run a retrospective on shipped ideas using the Solution retrospective resources Atlassian links from the template page.

**Why it matters.** Archiving is reversible, so it is a safe way to keep the backlog current while preserving history.

**Related best practices:** Merge Duplicate Ideas Regularly

**Sources**

- [Archive and restore ideas](https://support.atlassian.com/jira-product-discovery/docs/archive-and-restore-ideas/) — Atlassian (Atlassian docs)
- [Use templates for your idea description](https://support.atlassian.com/jira-product-discovery/docs/use-templates-for-your-idea-description/) — Atlassian (Atlassian docs)
---

## Sources

- [What is Jira Product Discovery?](https://support.atlassian.com/jira-product-discovery/docs/what-is-jira-product-discovery/) — Atlassian (Atlassian docs)
- [8 steps to get started with Jira Product Discovery](https://www.atlassian.com/software/jira/product-discovery/guides/getting-started/quick-start) — Atlassian (Atlassian docs)
- [Jira Product Discovery documentation resources](https://support.atlassian.com/jira-product-discovery/resources/) — Atlassian (Atlassian docs)
