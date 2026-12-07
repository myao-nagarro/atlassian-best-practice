# Confluence Best Practices

## Introduction

A successful Confluence implementation is built around knowledge management, content governance, and user adoption. Confluence should serve as the organization's single source of truth, not simply as a document repository.

---

## 1. Design an Information Architecture First

Before creating spaces, define:

- Business domains
- Team structure
- Ownership model
- Knowledge lifecycle
- Search requirements

Recommended hierarchy:

```text
Organization
├── Corporate
├── IT
├── HR
├── Finance
├── Sales
├── Engineering
└── Operations
```

Avoid creating spaces without a clear purpose.

---

## 2. Define Space Governance

Every space should have:

- Space Owner
- Business Owner
- Content Maintainers
- Archive Policy

Document responsibilities clearly.

Recommended review cycle:

- Quarterly for active spaces
- Annually for archive review

---

## 3. Standardize Space Types

### Team Space

Purpose:

- Team documentation
- Meeting notes
- Procedures

### Project Space

Purpose:

- Project documentation
- Decisions
- Status reporting

### Knowledge Base Space

Purpose:

- Support articles
- User guides
- FAQs

### Corporate Space

Purpose:

- Policies
- Processes
- Governance

---

## 4. Create Templates Early

Standardize content using templates.

Examples:

- Meeting Notes
- Project Charter
- Decision Record
- Post-Incident Review
- Runbook
- Knowledge Article
- Architecture Document

Benefits:

- Consistent documentation
- Easier training
- Better reporting

---

## 5. Establish Page Naming Standards

Examples:

```text
[PROJECT] Project Charter
[KB] VPN Troubleshooting
[ADR] Authentication Design
```

Benefits:

- Better search results
- Easier navigation
- Improved reporting

---

## 6. Build a Knowledge Management Process

Define ownership for:

- Creation
- Approval
- Review
- Archiving

Suggested lifecycle:

```text
Draft
 ↓
Review
 ↓
Approved
 ↓
Published
 ↓
Archived
```

Knowledge without ownership quickly becomes outdated.

---

## 7. Use Labels Strategically

Labels should support discovery.

Examples:

- onboarding
- security
- jira
- confluence
- infrastructure

Avoid:

- Duplicates
- Similar spellings
- Personal labels

Create a controlled taxonomy.

---

## 8. Organize Content for Searchability

Structure pages by topic rather than team preference.

Good:

```text
Identity Management
├── User Provisioning
├── SSO Configuration
└── Troubleshooting
```

Poor:

```text
John's Notes
Miscellaneous
Random Documentation
```

Users should be able to find content through navigation and search.

---

## 9. Maintain Documentation Quality

Good documentation should:

- Have a clear owner
- Be up to date
- Include screenshots where appropriate
- Include business context
- Include technical details when needed

Review critical content regularly.

---

## 10. Manage Permissions Carefully

Use groups rather than individuals.

Recommended model:

| Role | Access |
|--------|--------|
| Viewer | Read |
| Contributor | Create/Edit |
| Space Admin | Space Administration |
| Confluence Admin | Platform Administration |

Avoid excessive page-level restrictions.

---

## 11. Integrate with Jira

Common use cases:

- Requirements documentation
- Release documentation
- Runbooks
- Change documentation
- Incident postmortems

Best practice:

Store detailed documentation in Confluence and track work in Jira.

---

## 12. Create Decision Records

Record important decisions.

Template:

```text
Decision
Context
Options Considered
Selected Option
Consequences
Owner
Date
```

This reduces knowledge loss.

---

## 13. Establish Content Lifecycle Management

Every page should eventually be:

- Updated
- Replaced
- Archived
- Deleted

Suggested retention review:

- 12 months for project content
- 24 months for operational content
- Longer for governance material

---

## 14. Build an Enterprise Knowledge Base

Recommended categories:

```text
How-To Guides
Policies
Standards
Architecture
Operations
Troubleshooting
Training
FAQs
```

Make knowledge reusable across teams.

---

## 15. Measure Adoption and Quality

Track:

### Usage Metrics

- Active users
- Page views
- Search activity
- Content creation

### Quality Metrics

- Stale content
- Reviewed pages
- Archived content
- Knowledge gaps

Regular reporting improves governance.

---

## Recommended Enterprise Architecture

```text
Users
  │
  ▼
Confluence
  │
 ┌──────────────┬──────────────┬──────────────┐
 ▼              ▼              ▼
Knowledge    Projects      Governance
Base         Content       Content
  │
  ▼
Jira Integration
  │
  ▼
Reporting / Analytics
```

## Common Mistakes to Avoid

1. Creating spaces without ownership.
2. No information architecture.
3. Excessive page restrictions.
4. No content review process.
5. Duplicate documentation.
6. Too many labels.
7. Unstructured project spaces.
8. Poor naming conventions.
9. No archive strategy.
10. Treating Confluence as a file dump.

## Key Success Factors

1. Clear ownership.
2. Consistent templates.
3. Strong governance.
4. Defined lifecycle management.
5. Searchable information architecture.
6. Jira integration strategy.
7. Regular content reviews.

Organizations that treat Confluence as a managed knowledge platform rather than a documentation repository achieve better collaboration, faster onboarding, improved knowledge retention, and higher user adoption.

---

---

---

---

---

---

---

<!-- research:begin -->

## Research addendum

Additional guidance gathered from Atlassian documentation and the framework sources below (ITIL, ISO, PMI and others). Each item lists its first-hand sources. Existing sections above are unchanged.

### Additions to the numbered practices above

#### §1 Design an Information Architecture First

- Folders are plain containers (no content of their own) created from the content tree; use a parent page when context is needed.
- Space admins can turn folders on or off per space, not site-wide.

**Why it matters.** Atlassian advises planning the site and space structure before content grows, so people can find and trust what they need.

**Related best practices:** Standardize Space Types; Organize Content for Searchability; Build an Enterprise Knowledge Base; Choose the Right Content Type; Design a Useful Space Overview

**Sources**

- [Set up Your Confluence site and spaces](https://www.atlassian.com/software/confluence/resources/guides/get-started/set-up) — Atlassian (Atlassian docs)
- [Organize and customize your Confluence space](https://www.atlassian.com/software/confluence/resources/guides/get-started/organize-customize) — Atlassian (Atlassian docs)
- [Confluence use cases](https://www.atlassian.com/software/confluence/resources/guides/best-practices/use-cases) — Atlassian (Atlassian docs)
- [Use folders to organize your work](https://support.atlassian.com/confluence-cloud/docs/use-folders-to-organize-your-work/) — Atlassian (Atlassian docs)
- [Organize your space](https://support.atlassian.com/confluence-cloud/docs/organize-your-space/) — Atlassian (Atlassian docs)

#### §2 Define Space Governance

### Premium shortcut

- Admins can pre-define permission setups so new spaces start with the right access from day one.
- Give the Manager role to team leads and keep Admin for space owners and IT.

- The audit log tracks space creation, deletion, archiving and permission changes (not edits); keep one year by default and export CSV for longer.

**Why it matters.** Spaces without clear owners drift into clutter; Atlassian guidance tells teams to assign responsibility and review spaces on a rhythm.

**Related best practices:** Establish Content Lifecycle Management; Adopt Role-Based Space Access; Run Bulk Content Clean-Ups; Review the Audit Log Routinely

**Sources**

- [Clutter-Free Confluence](https://www.atlassian.com/team-playbook/plays/clutter-free-confluence) — Atlassian (Atlassian docs)
- [Manage permissions](https://www.atlassian.com/software/confluence/resources/guides/get-started/manage-permissions) — Atlassian (Atlassian docs)
- [Quickly create new spaces with the right permissions](https://www.atlassian.com/software/confluence/resources/guides/premium-admin/create-new-spaces) — Atlassian (Atlassian docs)
- [View the audit log](https://support.atlassian.com/confluence-cloud/docs/view-the-audit-log/) — Atlassian (Atlassian docs)

#### §3 Standardize Space Types

- Space overviews are auto-created per space; admins can set a custom overview template for new spaces, with separate templates for general and personal spaces.

**Why it matters.** Matching space type to purpose keeps spaces focused and easier to navigate, as the Atlassian space guidance describes.

**Related best practices:** Design an Information Architecture First; Create Templates Early; Build an Enterprise Knowledge Base; Design a Useful Space Overview

**Sources**

- [Organize and customize your Confluence space](https://www.atlassian.com/software/confluence/resources/guides/get-started/organize-customize) — Atlassian (Atlassian docs)
- [Set up Your Confluence site and spaces](https://www.atlassian.com/software/confluence/resources/guides/get-started/set-up) — Atlassian (Atlassian docs)
- [Confluence use cases](https://www.atlassian.com/software/confluence/resources/guides/best-practices/use-cases) — Atlassian (Atlassian docs)
- [Create a custom space overview template](https://support.atlassian.com/confluence-cloud/docs/customize-default-space-content/) — Atlassian (Atlassian docs)
- [Customize your space's overview](https://support.atlassian.com/confluence-cloud/docs/set-up-your-space-homepage/) — Atlassian (Atlassian docs)

#### §4 Create Templates Early

- Site-wide templates are created by Confluence admins; space templates are visible only inside their own space.
- Templates can include fill-in variables that prompt the author.

- Embedding a database or the database macro is not enabled in Confluence templates.
- Site admins can set custom overview templates for new spaces.

**Why it matters.** Templates give teams a ready structure so every page starts consistent, and shared templates reduce reinvention across spaces.

**Related best practices:** Govern Shared Templates Centrally; Establish Page Naming Standards; Create Decision Records; Design a Useful Space Overview

**Sources**

- [Create a template](https://support.atlassian.com/confluence-cloud/docs/create-a-template/) — Atlassian (Atlassian docs)
- [Manage Confluence content templates](https://support.atlassian.com/confluence-cloud/docs/administer-global-templates/) — Atlassian (Atlassian docs)
- [Create a custom space overview template](https://support.atlassian.com/confluence-cloud/docs/customize-default-space-content/) — Atlassian (Atlassian docs)
- [Get started with Confluence databases](https://support.atlassian.com/confluence-cloud/docs/get-started-with-confluence-databases/) — Atlassian (Atlassian docs)

#### §5 Establish Page Naming Standards

**Why it matters.** Consistent titles make results scannable in quick search and let you filter with title-only search.

**Related best practices:** Use Labels Strategically; Organize Content for Searchability; Create Templates Early

**Sources**

- [Search for content](https://support.atlassian.com/confluence-cloud/docs/search-for-pages-and-posts/) — Atlassian (Atlassian docs)
- [Knowledge management for teams](https://www.atlassian.com/software/confluence/resources/guides/best-practices/knowledge-management) — Atlassian (Atlassian docs)

#### §6 Build a Knowledge Management Process

- Watching sends daily digests for edits by default; mentions and new pages are immediate. Use watch settings so owners track critical pages.

**Why it matters.** Knowledge management is treated as a lifecycle with owners, not a one-off effort, in both Atlassian guidance and ISO 30401.

**Related best practices:** Establish Content Lifecycle Management; Use Statuses and Approvals for Trust; Maintain Documentation Quality; Tune Watching and Notifications

**Sources**

- [Knowledge management for teams](https://www.atlassian.com/software/confluence/resources/guides/best-practices/knowledge-management) — Atlassian (Atlassian docs)
- [ISO 30401:2018, Knowledge management systems - Requirements](https://www.iso.org/obp/ui/#!iso:std:68683:en) — ISO (ISO)
- [Watch pages, live docs, spaces, whiteboards, blogs, and slides](https://support.atlassian.com/confluence-cloud/docs/watch-pages-spaces-and-blogs/) — Atlassian (Atlassian docs)

#### §7 Use Labels Strategically

- Labels are lowercase and cannot contain spaces; use hyphens.
- Multiple labels in advanced search combine with OR only.

- Labels are non-exclusive, so one page can appear under several categories; the Content by Label macro generates a label-based contents list.

**Why it matters.** Labels power search filters, content reports and automation, but only when applied consistently.

**Related best practices:** Organize Content for Searchability; Roll Up Status with Page Properties; Establish Page Naming Standards; Tailor Sidebar Features and Shortcuts

**Sources**

- [Use labels to organize content and attachments](https://support.atlassian.com/confluence-cloud/docs/use-labels-to-organize-your-content/) — Atlassian (Atlassian docs)
- [Insert the filter by label macro](https://support.atlassian.com/confluence-cloud/docs/insert-the-filter-by-label-macro/) — Atlassian (Atlassian docs)
- [Organize your space](https://support.atlassian.com/confluence-cloud/docs/organize-your-space/) — Atlassian (Atlassian docs)

#### §8 Organize Content for Searchability

- Site analytics' Searches tab shows searches, unique searchers and click-through rate; trending searches and most-clicked results point to gaps.

**Why it matters.** Atlassian search covers titles, labels and filters, and Rovo search honors permissions, so structure directly drives findability.

**Related best practices:** Establish Page Naming Standards; Use Labels Strategically; Make Knowledge Findable in AI Search; Review Search Insights Monthly

**Sources**

- [Search for content](https://support.atlassian.com/confluence-cloud/docs/search-for-pages-and-posts/) — Atlassian (Atlassian docs)
- [Search](https://support.atlassian.com/rovo/docs/search/) — Atlassian (Atlassian docs)
- [Set up an org-wide knowledge base](https://www.atlassian.com/software/confluence/resources/guides/best-practices/knowledge-base) — Atlassian (Atlassian docs)
- [View insights on your site](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-your-site/) — Atlassian (Atlassian docs)

#### §9 Maintain Documentation Quality

- Choose pages for versioned content and live docs for fast collaborative notes; live docs have no drafts and changes show instantly.

**Why it matters.** Atlassian plays recommend habits that keep pages current, and ISO 30401 expects knowledge to be maintained as an asset.

**Related best practices:** Build a Knowledge Management Process; Use Statuses and Approvals for Trust; Establish Content Lifecycle Management; Choose the Right Content Type

**Sources**

- [Clutter-Free Confluence](https://www.atlassian.com/team-playbook/plays/clutter-free-confluence) — Atlassian (Atlassian docs)
- [Knowledge management for teams](https://www.atlassian.com/software/confluence/resources/guides/best-practices/knowledge-management) — Atlassian (Atlassian docs)
- [ISO 30401:2018, Knowledge management systems - Requirements](https://www.iso.org/obp/ui/#!iso:std:68683:en) — ISO (ISO)
- [Create and collaborate in real time with live docs](https://support.atlassian.com/confluence-cloud/docs/create-and-collaborate-in-real-time-with-live-docs/) — Atlassian (Atlassian docs)
- [Create, update, and manage written content](https://support.atlassian.com/confluence-cloud/docs/create-edit-and-publish-a-page/) — Atlassian (Atlassian docs)

#### §10 Manage Permissions Carefully

- Page restrictions and space access are evaluated separately; a user can be in the space yet blocked from a page.
- Check inherited restrictions before archiving or moving pages.

- Data classification labels content but is separate from restrictions; combine both. Space admins set defaults; page labels cannot go below them.

**Why it matters.** Roles and group-based grants keep access predictable; per-page exceptions are hard to audit.

**Related best practices:** Define Space Governance; Adopt Role-Based Space Access; Audit Effective Access Regularly; Define Data Classification Levels; Set Space-Level Classification Defaults

**Sources**

- [What are Confluence's roles?](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) — Atlassian (Atlassian docs)
- [Change who can find content and what they can do with it](https://support.atlassian.com/confluence-cloud/docs/add-or-remove-page-restrictions/) — Atlassian (Atlassian docs)
- [Manage permissions](https://www.atlassian.com/software/confluence/resources/guides/get-started/manage-permissions) — Atlassian (Atlassian docs)
- [What is data classification?](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) — Atlassian (Atlassian docs)
- [Set a default classification level for content](https://support.atlassian.com/confluence-cloud/docs/set-a-default-classification-level-for-content/) — Atlassian (Atlassian docs)

#### §11 Integrate with Jira

- The Jira issues macro offers basic, JQL and count view; pasting a Jira filter URL converts it to a JQL query. Smart link hover can change issue status.

**Why it matters.** Atlassian positions Confluence for documentation and Jira for tracking work, linked in both directions.

**Related best practices:** Create Decision Records; Roll Up Status with Page Properties; Automate Space and Page Routines; Use Jira Macros and Smart Links

**Sources**

- [Using Confluence and Jira together](https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/confluence-jira) — Atlassian (Atlassian docs)
- [Use Jira Cloud with Confluence](https://support.atlassian.com/jira-software-cloud/docs/use-jira-cloud-with-confluence/) — Atlassian (Atlassian docs)
- [Successful project collaboration](https://www.atlassian.com/software/confluence/resources/guides/best-practices/project-collaboration) — Atlassian (Atlassian docs)
- [Display Jira work items in a list](https://support.atlassian.com/confluence-cloud/docs/insert-the-jira-issues-macro/) — Atlassian (Atlassian docs)
- [Use Smart Links to collaborate across apps](https://support.atlassian.com/platform-experiences/docs/use-smart-links-to-collaborate-across-products/) — Atlassian (Atlassian docs)

#### §12 Create Decision Records

**Why it matters.** Recording options and outcomes preserves context; Atlassian offers decision templates and formal approvals for important calls.

**Related best practices:** Use Statuses and Approvals for Trust; Create Templates Early; Build a Knowledge Management Process

**Sources**

- [Decision matrix template](https://www.atlassian.com/software/confluence/templates/decision-matrix) — Atlassian (Atlassian docs)
- [Request and manage approvals in Confluence](https://support.atlassian.com/confluence-cloud/docs/request-and-manage-approvals-in-confluence/) — Atlassian (Atlassian docs)

#### §13 Establish Content Lifecycle Management

- Archive is per space; links to archived items keep working with an Archived lozenge.
- Archived items are read-only and can be restored by anyone able to archive them.

- Trashed spaces are admin-only and purged after 60 days; archive a space instead if you may need it again.
- Deleted pages can be restored by space admins until purged.

**Why it matters.** Archiving hides content from search and analytics without deleting it, enabling a safe retire-first lifecycle.

**Related best practices:** Run Bulk Content Clean-Ups; Build a Knowledge Management Process; Maintain Documentation Quality; Define Space Governance; Retire Spaces: Archive Before Trash

**Sources**

- [Archive content items](https://support.atlassian.com/confluence-cloud/docs/archive-pages/) — Atlassian (Atlassian docs)
- [Clean up a space with the content manager](https://support.atlassian.com/confluence-cloud/docs/manage-your-content-tree/) — Atlassian (Atlassian docs)
- [Clutter-Free Confluence](https://www.atlassian.com/team-playbook/plays/clutter-free-confluence) — Atlassian (Atlassian docs)
- [Delete a space](https://support.atlassian.com/confluence-cloud/docs/delete-a-space/) — Atlassian (Atlassian docs)
- [Delete, restore, or purge a content item](https://support.atlassian.com/confluence-cloud/docs/delete-restore-or-purge-a-page/) — Atlassian (Atlassian docs)
- [Archive a space](https://support.atlassian.com/confluence-cloud/docs/archive-a-space/) — Atlassian (Atlassian docs)

#### §14 Build an Enterprise Knowledge Base

**Why it matters.** A shared knowledge base turns scattered team pages into reusable answers, per Atlassian guidance and ISO 30401.

**Related best practices:** Standardize Space Types; Build a Knowledge Management Process; Make Knowledge Findable in AI Search

**Sources**

- [Set up an org-wide knowledge base](https://www.atlassian.com/software/confluence/resources/guides/best-practices/knowledge-base) — Atlassian (Atlassian docs)
- [Knowledge management for teams](https://www.atlassian.com/software/confluence/resources/guides/best-practices/knowledge-management) — Atlassian (Atlassian docs)
- [ISO 30401:2018, Knowledge management systems - Requirements](https://www.iso.org/obp/ui/#!iso:std:68683:en) — ISO (ISO)

#### §15 Measure Adoption and Quality

- Engagement counts a view of 20 seconds or more; space analytics export to CSV.
- Full page-level insights need Premium or Enterprise.

- Site analytics tabs: Overview, Spaces, Activity, Users, Searches. Spaces and Users export to CSV; analytics show only content the viewer can access.

**Why it matters.** Analytics expose popular, stale and unseen content so governance decisions rest on data, not opinion.

**Related best practices:** Run Bulk Content Clean-Ups; Maintain Documentation Quality; Define Space Governance; Review Search Insights Monthly; Set Adoption Targets Before Launch

**Sources**

- [Content insights and analytics](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-pages/) — Atlassian (Atlassian docs)
- [View insights on spaces](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-spaces/) — Atlassian (Atlassian docs)
- [View insights on your site](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-your-site/) — Atlassian (Atlassian docs)

### Additional best practices

#### Use Statuses and Approvals for Trust

*Phase: Execution*

Make a page's reliability visible at a glance instead of relying on memory.

- Enable content statuses per space and agree a short, shared set (for example Draft, In review, Ready).
- Use formal approvals for policies, procedures and legal or finance pages.
- Name required approvers and a due date so reviews do not stall.
- Space admins can require approval before publishing.

### Good to know

| Feature | Plan |
|--------|--------|
| Statuses | Space-enabled |
| Approvals | Premium / Enterprise, pages only |

Decisions and activity stay on the page for later audit.

**Why it matters.** Readers can tell approved guidance from drafts, and approval history gives a record for business-critical content.

**Related best practices:** Build a Knowledge Management Process; Maintain Documentation Quality; Create Decision Records

**Sources**

- [Add a status to your content](https://support.atlassian.com/confluence-cloud/docs/add-a-status-to-your-page-or-blog/) — Atlassian (Atlassian docs)
- [Request and manage approvals in Confluence](https://support.atlassian.com/confluence-cloud/docs/request-and-manage-approvals-in-confluence/) — Atlassian (Atlassian docs)

#### Automate Space and Page Routines

*Phase: Execution*

Let flows handle repetitive housekeeping so structure stays consistent.

- Start from automation templates, then adjust steps and turn the flow on.
- Space admins build flows for one space; Confluence admins build site-wide ones.
- Typical uses: create a standard page tree for new spaces, add labels, post new content to a chat channel, create recurring meeting notes in one location.
- Name the flow actor deliberately and review flows when owners change.

Keep each flow narrow, and document what it does in the space home.

**Why it matters.** Automation reduces manual effort and keeps new spaces and pages aligned to your standards.

**Related best practices:** Define Space Governance; Create Templates Early; Integrate with Jira; Use Labels Strategically

**Sources**

- [Confluence automation](https://support.atlassian.com/confluence-cloud/docs/what-is-confluence-automation/) — Atlassian (Atlassian docs)
- [Actions in Confluence automation](https://support.atlassian.com/cloud-automation/docs/actions-in-confluence-automation/) — Atlassian (Atlassian docs)

#### Adopt Role-Based Space Access

*Phase: Planning*

Assign access through defined roles rather than ad hoc permission combinations.

- Use the four default roles: Admin, Manager, Collaborator, Viewer.
- Add custom roles only where a real need exists, using the finer-grained permissions.
- Assign roles to groups or broad classes such as all Confluence users.
- Give Admin to space owners and IT, Manager to team and project leads.
- After enabling roles, review who received newly split permissions.

Document the role matrix beside your space governance rules.

**Why it matters.** Roles make access predictable and scalable, and reduce the one-off permission combinations that are hard to review.

**Related best practices:** Define Space Governance; Manage Permissions Carefully; Audit Effective Access Regularly

**Sources**

- [What are Confluence's roles?](https://support.atlassian.com/confluence-cloud/docs/what-are-confluences-roles/) — Atlassian (Atlassian docs)
- [Manage permissions](https://www.atlassian.com/software/confluence/resources/guides/get-started/manage-permissions) — Atlassian (Atlassian docs)

#### Audit Effective Access Regularly

*Phase: Monitoring & Controlling*

Verify who can really see content, not only what was configured.

- Use the inspect permissions tool to test a person's view, edit or comment rights across content, space and product levels.
- Review restricted pages from space settings to find hidden exceptions.
- Export permissions data to see the most-used combinations and full access lists per space.
- Check inherited restrictions before moving or archiving pages.

Schedule the review alongside your space review cycle.

**Why it matters.** Space access and page restrictions are evaluated independently, so only a deliberate check shows true effective access.

**Related best practices:** Define Space Governance; Manage Permissions Carefully; Adopt Role-Based Space Access

**Sources**

- [Inspect a user's permissions](https://support.atlassian.com/confluence-cloud/docs/inspect-a-users-permissions/) — Atlassian (Atlassian docs)
- [Export permissions data to understand access across your site](https://support.atlassian.com/confluence-cloud/docs/export-permissions-data-to-understand-access-across-your-site/) — Atlassian (Atlassian docs)
- [Change who can find content and what they can do with it](https://support.atlassian.com/confluence-cloud/docs/add-or-remove-page-restrictions/) — Atlassian (Atlassian docs)

#### Run Bulk Content Clean-Ups

*Phase: Closure*

Make clean-up a routine sweep, not an emergency.

- Filter in the content manager by last active, owner status, labels, contributors and type.
- Act in bulk: archive, delete, change owner, change status or run automation.
- Reassign pages whose owners have been deactivated before archiving.
- Add an archive note explaining why and where to look instead.

### Limits

- Archive up to 500 items, delete up to 100 per action.
- Content manager requires Premium or Enterprise.

**Why it matters.** Archived content leaves search and analytics, keeping results relevant while staying restorable.

**Related best practices:** Establish Content Lifecycle Management; Measure Adoption and Quality; Define Space Governance

**Sources**

- [Clean up a space with the content manager](https://support.atlassian.com/confluence-cloud/docs/manage-your-content-tree/) — Atlassian (Atlassian docs)
- [Archive content items](https://support.atlassian.com/confluence-cloud/docs/archive-pages/) — Atlassian (Atlassian docs)
- [Clutter-Free Confluence](https://www.atlassian.com/team-playbook/plays/clutter-free-confluence) — Atlassian (Atlassian docs)

#### Roll Up Status with Page Properties

*Phase: Monitoring & Controlling*

Build lightweight reports straight from your pages.

- Put key fields in a properties table on each page, with a header row or column.
- Label the pages consistently, then display a summary with the properties report macro on a hub page.
- Filter by label and field values to show, for example, all active projects.
- Pair with Jira macros so status and delivery data sit together.

Use one table layout per template so the report stays readable.

**Why it matters.** Consistent properties and labels turn many pages into one overview without manual copying.

**Related best practices:** Create Templates Early; Use Labels Strategically; Integrate with Jira

**Sources**

- [Insert the content properties report macro](https://support.atlassian.com/confluence-cloud/docs/insert-the-page-properties-report-macro/) — Atlassian (Atlassian docs)
- [Use labels to organize content and attachments](https://support.atlassian.com/confluence-cloud/docs/use-labels-to-organize-your-content/) — Atlassian (Atlassian docs)

#### Govern Shared Templates Centrally

*Phase: Planning*

Decide which templates are site standards and which stay local.

- Confluence admins publish global templates for the whole site.
- Space admins keep space templates for local needs; these are not visible elsewhere.
- Include variables to prompt authors for key fields.
- Review the template list regularly and retire unused entries.
- Record owners and update rules on a template index page.

Promote a space template to global status when several teams copy it.

**Why it matters.** Central templates keep documents consistent across teams; local ones allow flexibility without clutter.

**Related best practices:** Create Templates Early; Establish Page Naming Standards; Create Decision Records

**Sources**

- [Manage Confluence content templates](https://support.atlassian.com/confluence-cloud/docs/administer-global-templates/) — Atlassian (Atlassian docs)
- [Create a template](https://support.atlassian.com/confluence-cloud/docs/create-a-template/) — Atlassian (Atlassian docs)

#### Rehearse Content Migration

*Phase: Execution*

Treat moving content into Confluence Cloud as a staged project.

- Work through the pre-migration checklist: user plan, user limits, duplicate emails, trusted domains.
- Run a trial migration on a test or staging site first.
- Pre-migrate users, groups and attachments to shorten cut-over.
- Rename groups that clash with Cloud-reserved names.
- Migrate only users referenced in moved spaces and audit Marketplace apps.
- Back up the destination site, since imports can overwrite it.

**Why it matters.** Trial runs and checklists surface issues early and cut downtime on the real migration day.

**Related best practices:** Design an Information Architecture First; Define Space Governance; Manage Permissions Carefully

**Sources**

- [Confluence pre-migration checklist](https://support.atlassian.com/migration/docs/confluence-pre-migration-checklist/) — Atlassian (Atlassian docs)
- [Test your migration to cloud](https://support.atlassian.com/migration/docs/test-your-server-to-cloud-migration/) — Atlassian (Atlassian docs)
- [Confluence Cloud Migration Assistant](https://support.atlassian.com/migration/docs/confluence-cloud-migration-assistant-to-migrate/) — Atlassian (Atlassian docs)

#### Make Knowledge Findable in AI Search

*Phase: Execution*

Prepare content so search and chat assistants return good answers.

- Use clear titles, labels and topic-based hierarchy so results are meaningful.
- Remember Rovo search respects permissions, so overly restricted pages remain invisible.
- Connect chat tools so people can ask questions and turn threads into pages after confirmation.
- Retire outdated pages; archived items drop from quick search.

Test with real questions from your support or onboarding teams.

**Why it matters.** AI and chat search rely on well-organized, permissioned content, so good structure pays off beyond Confluence itself.

**Related best practices:** Establish Page Naming Standards; Use Labels Strategically; Organize Content for Searchability; Build an Enterprise Knowledge Base

**Sources**

- [Search](https://support.atlassian.com/rovo/docs/search/) — Atlassian (Atlassian docs)
- [Using Confluence with chat: Slack and Microsoft Teams](https://www.atlassian.com/software/confluence/resources/guides/extend-functionality/slack-microsoft-teams) — Atlassian (Atlassian docs)
- [Search for content](https://support.atlassian.com/confluence-cloud/docs/search-for-pages-and-posts/) — Atlassian (Atlassian docs)

#### Define Data Classification Levels

*Phase: Initiation*

Agree how sensitive information is labelled before content piles up.

- Org admins create the levels once in Atlassian Administration; they apply across Confluence, Jira and Jira Service Management.
- Base the scheme on sensitivity, data type or regulation, and start from the template of common levels.
- Set an organization default, normally the least sensitive level.
- Write one-line handling guidance for each level; authors see it in the badge under the title.
- Cloud use requires Atlassian Guard Premium, so confirm licensing early.

Publish the scheme on a governance page so authors know which level to choose.

**Why it matters.** Classification is a labelling layer that feeds data security policies, so the levels and defaults must be agreed before authors start labelling.

**Related best practices:** Define Space Governance; Manage Permissions Carefully; Set Space-Level Classification Defaults

**Sources**

- [What is data classification?](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) — Atlassian (Atlassian docs)
- [Manage classification levels](https://support.atlassian.com/security-and-access-policies/docs/manage-classification-levels) — Atlassian (Atlassian docs)
- [Classify content](https://support.atlassian.com/confluence-cloud/docs/classify-a-page-or-blogpost) — Atlassian (Atlassian docs)

#### Set Space-Level Classification Defaults

*Phase: Planning*

Decide per space how sensitive its content is expected to be.

- Space admins set the default in Space settings under Data protection, then Data classification.
- The default covers new and existing content in the space.
- Individual pages can be classified higher; they cannot go below the space or organization default.
- A page-level label does not pass down to child pages.
- Admins can choose whether a space may sit below the organization default.

Record the chosen level in each space's planning notes and review it when the space purpose changes.

**Why it matters.** Space defaults make sure content is labelled consistently from creation, and the hierarchy prevents accidental downgrades.

**Related best practices:** Adopt Role-Based Space Access; Define Data Classification Levels; Define Space Governance

**Sources**

- [Set a default classification level for content](https://support.atlassian.com/confluence-cloud/docs/set-a-default-classification-level-for-content/) — Atlassian (Atlassian docs)
- [What is data classification?](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) — Atlassian (Atlassian docs)

#### Plan Rollout and Training Together

*Phase: Initiation*

Treat adoption as a project with people and process tracks.

- Share the rollout plan and the reasoning behind decisions with the people being invited.
- Pilot with one or two motivated teams, then widen in waves.
- Offer layered learning: Atlassian University courses, demo sessions, short videos and the community adoption guide.
- Name champions per team who answer questions and model good habits.
- Provide an FAQ and a support route, and answer misinformation quickly.

Re-run short refreshers whenever new features such as whiteboards or databases are enabled.

**Why it matters.** Atlassian's rollout material pairs communication and training with the technical setup, since adoption rarely follows tool availability alone.

**Related best practices:** Design an Information Architecture First; Set Adoption Targets Before Launch; Measure Adoption and Quality

**Sources**

- [Confluence Resource Center](https://www.atlassian.com/software/confluence/resources) — Atlassian (Atlassian docs)
- [Confluence Adoption Guide](https://community.atlassian.com/learning/adoption/confluence) — Atlassian (Atlassian docs)

#### Set Adoption Targets Before Launch

*Phase: Initiation*

Decide what success looks like while it is still cheap to measure.

- Pick a few indicators available in site analytics: views, people viewing, content created and updated, searches and click-through rate.
- Capture a baseline, then set targets per wave or team.
- Agree who reviews the numbers and how often.
- Note that analytics only show spaces and content the viewer can access, and that access to analytics is itself permission-controlled.
- Add a qualitative check, such as a short survey after the pilot.

Revisit targets after the first quarter.

**Why it matters.** Site analytics expose usage and search effectiveness, so setting baselines at launch lets you show whether adoption is actually improving.

**Related best practices:** Measure Adoption and Quality; Plan Rollout and Training Together; Review Search Insights Monthly

**Sources**

- [View insights on your site](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-your-site/) — Atlassian (Atlassian docs)
- [View insights on spaces](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-spaces/) — Atlassian (Atlassian docs)

#### Design a Useful Space Overview

*Phase: Planning*

Make the space landing page answer who, what and where within seconds.

- Open with the space purpose, a header image and contacts or channels.
- Link goals, roadmaps or OKRs; use excerpt include to show highlights.
- List key pages with smart links or a content report filtered by label.
- Add a space-scoped search box and a recently updated feed.
- Surface current Jira work with the Jira issues macro.
- Start from a team homepage template, or have an admin set a custom overview template for new spaces.

Remember that changing the overview changes which children appear in the sidebar; nest pages again via Reorder.

**Why it matters.** A planned overview acts as the space's front door and reduces searching, especially for newcomers.

**Related best practices:** Standardize Space Types; Tailor Sidebar Features and Shortcuts; Automate Space and Page Routines

**Sources**

- [Customize your space's overview](https://support.atlassian.com/confluence-cloud/docs/set-up-your-space-homepage/) — Atlassian (Atlassian docs)
- [Create a custom space overview template](https://support.atlassian.com/confluence-cloud/docs/customize-default-space-content/) — Atlassian (Atlassian docs)
- [Change the landing page](https://support.atlassian.com/confluence-cloud/docs/configure-the-site-homepage/) — Atlassian (Atlassian docs)

#### Tailor Sidebar Features and Shortcuts

*Phase: Planning*

Shape navigation to match how the team works.

- Space admins choose which items show in the sidebar under Space settings, General, Features.
- Add shortcuts to pages people need daily, to related spaces or to external sites, and reorder them.
- Hide features the team will not use, such as blogs or apps.
- Agree guidelines for folders and labels and write them on the overview.
- Labels are non-exclusive, so one page can sit under several categories; the Content by Label macro builds a topic index.

Review the sidebar after reorganizations.

**Why it matters.** Atlassian guidance ties findability to a deliberate sidebar and agreed labelling rules, not just page hierarchy.

**Related best practices:** Design an Information Architecture First; Organize Content for Searchability; Design a Useful Space Overview

**Sources**

- [Organize your space](https://support.atlassian.com/confluence-cloud/docs/organize-your-space/) — Atlassian (Atlassian docs)
- [Use folders to organize your work](https://support.atlassian.com/confluence-cloud/docs/use-folders-to-organize-your-work/) — Atlassian (Atlassian docs)

#### Choose the Right Content Type

*Phase: Planning*

Match the container to how the content will be used.

- Pages: versioned, drafted, published content such as policies and documentation.
- Live docs: real-time co-editing with no drafts, suited to meeting notes and working sessions; avoid for sensitive material.
- Blog posts: dated news shown newest first.
- Whiteboards: visual workshops. Databases: structured records.
- Folders: plain containers with no content of their own; use a parent page when context is needed.
- Space admins can switch some types on or off per space.

Publish a one-page guide so authors do not guess.

**Why it matters.** Different content types have different features, such as drafts, history and instant editing, so choosing deliberately avoids rework and sprawl.

**Related best practices:** Standardize Space Types; Create Templates Early; Model Structured Data in Databases; Turn Whiteboard Sessions into Work

**Sources**

- [Organize your space](https://support.atlassian.com/confluence-cloud/docs/organize-your-space/) — Atlassian (Atlassian docs)
- [Create and collaborate in real time with live docs](https://support.atlassian.com/confluence-cloud/docs/create-and-collaborate-in-real-time-with-live-docs/) — Atlassian (Atlassian docs)
- [Create, update, and manage written content](https://support.atlassian.com/confluence-cloud/docs/create-edit-and-publish-a-page/) — Atlassian (Atlassian docs)
- [Use folders to organize your work](https://support.atlassian.com/confluence-cloud/docs/use-folders-to-organize-your-work/) — Atlassian (Atlassian docs)

#### Use Jira Macros and Smart Links

*Phase: Execution*

Keep documents and delivery data in step without copying.

- Paste a Jira URL and let it convert to a smart link; hover shows details and lets you change status.
- Use the Jira issues macro in basic or JQL mode, or count view for a single total.
- Pasting a Jira filter or search URL converts it to a JQL query.
- Choose columns deliberately and keep lists short to stay readable.
- Link from Jira back to the documentation page so both sides are traversable.

Prefer one JQL query per hub page over many separate lists.

**Why it matters.** Live Jira data in pages avoids stale status tables and keeps Confluence for context while Jira tracks the work.

**Related best practices:** Integrate with Jira; Roll Up Status with Page Properties

**Sources**

- [Display Jira work items in a list](https://support.atlassian.com/confluence-cloud/docs/insert-the-jira-issues-macro/) — Atlassian (Atlassian docs)
- [Use Smart Links to collaborate across apps](https://support.atlassian.com/platform-experiences/docs/use-smart-links-to-collaborate-across-products/) — Atlassian (Atlassian docs)
- [Use Jira and Confluence together](https://support.atlassian.com/confluence-cloud/docs/use-jira-and-confluence-together/) — Atlassian (Atlassian docs)

#### Turn Whiteboard Sessions into Work

*Phase: Execution*

Use whiteboards for divergent thinking, then capture outcomes elsewhere.

- Start from a template for retros, brainstorms or planning.
- Place each board in a sensible spot in the space so it is not lost.
- Convert sticky notes and shapes into Jira work items, or import existing issues by search or JQL.
- Embed a board link in Confluence or Jira, or copy text into a page.
- Share with the group and let people see who is editing live.
- Check known limits first, such as collaborator and element caps, and lack of screen reader support.

Close each session with an owner for follow-up actions.

**Why it matters.** Whiteboards help teams ideate quickly, and Atlassian stresses organizing them and linking them to real work.

**Related best practices:** Integrate with Jira; Choose the Right Content Type

**Sources**

- [Master the whiteboard](https://www.atlassian.com/software/confluence/resources/guides/best-practices/whiteboards-best-practices) — Atlassian (Atlassian docs)
- [Collaborate with your team using whiteboards](https://support.atlassian.com/confluence-cloud/docs/collaborate-with-your-team-using-whiteboards/) — Atlassian (Atlassian docs)

#### Model Structured Data in Databases

*Phase: Execution*

Use databases for records that need fields, filters and several views.

- Create from the Create button, the sidebar plus, or the database command; Rovo can draft a starting structure.
- Choose field types deliberately and name fields clearly.
- Define views (table, card, board) with filters and sorts; embeds inherit the view in use when the link was copied.
- Embed or link the database wherever smart links work.
- Deleting a field removes its data from every entry, so confirm first.
- Large databases can load slowly; split by topic or time.

Access follows normal space permissions.

**Why it matters.** Databases give structure to lists such as inventories or trackers, but design choices affect performance and data safety.

**Related best practices:** Roll Up Status with Page Properties; Choose the Right Content Type; Keep Pages Light and Fast

**Sources**

- [Get started with Confluence databases](https://support.atlassian.com/confluence-cloud/docs/get-started-with-confluence-databases/) — Atlassian (Atlassian docs)
- [Create a database](https://support.atlassian.com/confluence-cloud/docs/create-a-database/) — Atlassian (Atlassian docs)

#### Tune Watching and Notifications

*Phase: Execution*

Keep people informed without overloading inboxes.

- Anyone with view access can watch a page, live doc, blog, slides or whole space.
- Autowatch follows content you create or edit; switch it off if mail grows noisy.
- Mentions and new pages arrive immediately; edits default to a daily digest, with per-update emails optional.
- Watching a whiteboard only notifies on mentions and replies.
- Use the Watches page in your profile to prune old subscriptions.
- Macro-only changes do not trigger alerts, so mention people for key updates.

Add watch guidance to your onboarding checklist.

**Why it matters.** Predictable notification settings help owners see changes to critical pages while limiting noise that causes people to ignore mail.

**Related best practices:** Use Statuses and Approvals for Trust; Plan Rollout and Training Together; Maintain Documentation Quality

**Sources**

- [Watch pages, live docs, spaces, whiteboards, blogs, and slides](https://support.atlassian.com/confluence-cloud/docs/watch-pages-spaces-and-blogs/) — Atlassian (Atlassian docs)

#### Keep Pages Light and Fast

*Phase: Execution*

Prevent slow-loading pages before readers complain.

- Atlassian's slow-page guidance names macros that pull data, include other pages, or appear in large numbers as common causes.
- Split very long pages into a parent with child pages.
- Limit large tables and heavy link lists.
- Cap list-style macros (for example Jira issues) with filters and a sensible row count.
- Size databases sensibly, since big ones load slowly.
- Test heavy hub pages on a normal connection.

This KB article targets Data Center, so treat its thresholds as guidance for Cloud.

**Why it matters.** Page rendering time depends on content design, and the same drivers (data macros, size) apply to Cloud even where limits differ.

**Related best practices:** Use Jira Macros and Smart Links; Model Structured Data in Databases; Maintain Documentation Quality

**Sources**

- [Some pages in Confluence are slow to load](https://support.atlassian.com/confluence/kb/some-pages-in-confluence-are-slow-to-load/) — Atlassian (Atlassian docs)
- [Get started with Confluence databases](https://support.atlassian.com/confluence-cloud/docs/get-started-with-confluence-databases/) — Atlassian (Atlassian docs)

#### Review Search Insights Monthly

*Phase: Monitoring & Controlling*

Use search data to find what people cannot find.

- Open site analytics, Searches tab, and check searches, unique searchers and click-through rate.
- Review trending searches on the Overview tab.
- For a low-click term, inspect the most-clicked content and spaces for it.
- Fix gaps: create the missing page, retitle, add labels, or add a shortcut.
- Treat counts as approximations when row details differ slightly from tables.
- Export Spaces and Users tabs to CSV for trend tracking.

Log each fix so improvements are measurable next month.

**Why it matters.** Search analytics show what people look for and whether they click results, which directs content and labelling fixes.

**Related best practices:** Organize Content for Searchability; Make Knowledge Findable in AI Search; Measure Adoption and Quality

**Sources**

- [View insights on your site](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-your-site/) — Atlassian (Atlassian docs)
- [View insights on spaces](https://support.atlassian.com/confluence-cloud/docs/view-insights-on-spaces/) — Atlassian (Atlassian docs)

#### Review the Audit Log Routinely

*Phase: Monitoring & Controlling*

Catch risky administrative changes early.

- Confluence admins can view the log (not on the Free plan).
- It records space creation, archiving and deletion, imports and exports, user and group changes, permission and restriction changes, public link settings, template changes and trash emptying.
- It does not log content edits; use version history for those.
- Default retention is one year (one to twelve months); export to CSV to keep longer.
- Filter by keyword and dates to investigate.

Schedule a monthly look at permission and space-deletion events.

**Why it matters.** The log gives evidence for who changed access or removed spaces, complementing permission inspection tools.

**Related best practices:** Audit Effective Access Regularly; Manage Permissions Carefully; Retire Spaces: Archive Before Trash

**Sources**

- [View the audit log](https://support.atlassian.com/confluence-cloud/docs/view-the-audit-log/) — Atlassian (Atlassian docs)

#### Retire Spaces: Archive Before Trash

*Phase: Closure*

Choose the reversible option first when decommissioning a space.

- Archiving hides the space from normal navigation; a space admin can restore it anytime.
- Trashing means only a Confluence admin can restore or permanently delete it.
- Review Trashed spaces under Data management; trashed spaces are permanently deleted after 60 days.
- Permanent deletion cannot be undone and can take hours.
- The space key stays reserved until deletion completes.

Confirm owner approval and a dependency check (links, Jira references) before trashing.

**Why it matters.** Atlassian recommends archiving if you may need the space again, because trashed spaces are admin-only and eventually purged.

**Related best practices:** Establish Content Lifecycle Management; Run Bulk Content Clean-Ups; Export Before You Decommission

**Sources**

- [Delete a space](https://support.atlassian.com/confluence-cloud/docs/delete-a-space/) — Atlassian (Atlassian docs)
- [Archive a space](https://support.atlassian.com/confluence-cloud/docs/archive-a-space/) — Atlassian (Atlassian docs)

#### Export Before You Decommission

*Phase: Closure*

Keep a portable copy of anything that must outlive the space.

- Export from Space settings, General, Export space.
- Pick the format by purpose: CSV for another Cloud site, XML for Data Center, HTML for a static site, PDF for reading.
- Note limits, for example HTML omits blog posts and page comments.
- Store exports where records policy requires and record the location on the retirement checklist.
- Test one export opens before deleting anything.

Pair this with the archive-first routine.

**Why it matters.** Cloud has no routine backup restore for deleted spaces, so a verified export is the safety copy for compliance and recovery.

**Related best practices:** Retire Spaces: Archive Before Trash; Rehearse Content Migration; Establish Content Lifecycle Management

**Sources**

- [Export a space's content as Word, PDF, or data files](https://support.atlassian.com/confluence-cloud/docs/export-content-to-word-pdf-html-and-xml/) — Atlassian (Atlassian docs)
- [Delete a space](https://support.atlassian.com/confluence-cloud/docs/delete-a-space/) — Atlassian (Atlassian docs)

### Solution-level sources

- [Confluence Best Practices](https://www.atlassian.com/software/confluence/resources/guides/get-started/best-practices) — Atlassian (Atlassian docs)
- [Clutter-Free Confluence](https://www.atlassian.com/team-playbook/plays/clutter-free-confluence) — Atlassian (Atlassian docs)
- [ISO 30401:2018, Knowledge management systems - Requirements](https://www.iso.org/obp/ui/#!iso:std:68683:en) — ISO (ISO)

### Marketplace apps

The most installed Atlassian Marketplace apps for Confluence (listing data from the [Atlassian Marketplace](https://marketplace.atlassian.com), fetched 2026-12-04). App names and logos belong to their vendors.

#### draw.io Diagrams | UML, BPMN, AWS, ERD, & Flowcharts

Seibert - draw.io · 59,385 installs

Create secure, user-friendly diagrams with the top-rated diagramming solution since 2013 and one of the first major apps on Forge.

[Marketplace](https://marketplace.atlassian.com/apps/1210933/draw-io-diagrams-uml-bpmn-aws-erd-flowcharts) · [Vendor website](https://drawio-app.com/) · [Documentation](https://drawio-app.com/tutorials/) · [Support](https://drawio.atlassian.net/servicedesk/customer/portal/14)

#### Gliffy Diagrams for Confluence

Gliffy · 15,389 installs

Gliffy is the secure, intuitive technical diagramming tool fully integrated in Confluence. We're an Atlassian Platinum Top Vendor with over 18 million users—more than any other diagramming app in the Marketplace. Find out why with a free trial.

[Marketplace](https://marketplace.atlassian.com/apps/254/gliffy-diagrams-for-confluence) · [Vendor website](https://www.gliffy.com/) · [Documentation](https://www.gliffy.com/user-manual/?productId=1) · [Support](http://support.gliffy.com/anonymous_requests/new)

#### Table Filter, Charts & Spreadsheets for Confluence

Stiltsoft Europe OÜ · 14,889 installs

#1 Marketplace app for data management and reporting. Transform static Confluence pages into always-on interactive reports with advanced table filters, pivot calculations, Excel-like spreadsheets, custom charts, and more

[Marketplace](https://marketplace.atlassian.com/apps/27447/table-filter-charts-spreadsheets-for-confluence) · [Vendor website](https://stiltsoft.com/) · [Documentation](https://docs.stiltsoft.com/tfac/cloud/welcome-to-table-filter-charts-spreadsheets-for-confluence-42239760.html) · [Support](https://stiltsoft.atlassian.net/servicedesk/customer/portal/14)

#### Scroll PDF Exporter for Confluence

K15t · 8,579 installs

Generate professional PDFs from your Confluence content with full control over styling. Export single pages or entire page trees seamlessly. Export versions, variants, translations, & other third-party app content.

[Marketplace](https://marketplace.atlassian.com/apps/7019/scroll-pdf-exporter-for-confluence) · [Vendor website](https://www.k15t.com/) · [Documentation](https://help.k15t.com/scroll-pdf-exporter/?contextKey=getstarted&version=latest&variant=cloud) · [Support](https://support.k15t.com/servicedesk/customer/portal/3)

#### Just Add+ Embed Markdown, Diagrams, & Code in Confluence Git

Modus  Create · 7,841 installs

Render Markdown to HTML in Confluence. Insert inline markdown text or a URL in the macro to display the content on your page.

[Marketplace](https://marketplace.atlassian.com/apps/1211438/just-add-embed-markdown-diagrams-code-in-confluence-git) · [Vendor website](https://moduscreate.com/) · [Documentation](https://atlasauthority.atlassian.net/wiki/spaces/MARKDOWNCLOUD/) · [Support](https://atlasauthority.atlassian.net/servicedesk/customer/portal/1)

#### Comala Document Management

Appfire · 5,873 installs

Transform Confluence into a comprehensive document management solution. Comala Document Management lets you personalize and automate workflows to manage Confluence content throughout its lifecycle.

[Marketplace](https://marketplace.atlassian.com/apps/142/comala-document-management) · [Vendor website](https://appfire.com/) · [Documentation](https://support.appfire.com/space/CDMC/2192838067/Get+started) · [Support](https://appf.re/support)

#### Numbered Headings

Appfire · 5,064 installs

Number your headings automatically, so you can focus on your work. Choose between several formatting options or make your own.

[Marketplace](https://marketplace.atlassian.com/apps/16063/numbered-headings) · [Vendor website](https://appfire.com/) · [Documentation](https://apps.appf.re/nh/doc/cloud) · [Support](http://appf.re/support)

#### ScriptRunner for Confluence

The Adaptavist Group · 4,766 installs

Automate, customise and bulk-manage Confluence. Create triggered actions, clean-up content and help users self-serve.

[Marketplace](https://marketplace.atlassian.com/apps/1215215/scriptrunner-for-confluence) · [Vendor website](https://www.theadaptavistgroup.com/) · [Documentation](https://docs.adaptavist.com/sr4cc/latest) · [Support](https://the-adaptavist-group-support.atlassian.net/servicedesk/customer/portals)

<!-- research:end -->
