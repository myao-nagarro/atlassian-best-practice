# Jira Software and Jira Core (Jira Work Management) Best Practices

## Introduction

Successful Jira implementations are driven by process governance, data quality, and user adoption rather than complex configurations. Whether using Jira Software for product delivery or Jira Work Management (formerly Jira Core) for business teams, the goal should be to keep the platform simple, scalable, and maintainable.

---

## 1. Design the Operating Model Before Creating Projects

Define:

- Organizational structure
- Team boundaries
- Ownership model
- Reporting requirements
- Security requirements

Questions to answer:

- Who owns the project?
- Who administers configurations?
- Who can create custom fields?
- Who approves workflow changes?

A governance model should be established before the first project is created.

---

## 2. Standardize Project Templates

Avoid every team creating projects independently.

Create standard templates for:

### Agile Delivery

- Scrum Project
- Kanban Project
- Program Team Project

### Business Teams

- HR Requests
- Finance Work Tracking
- Procurement
- Marketing Campaigns
- PMO Governance

Standardization reduces administration overhead and reporting complexity.

---

## 3. Keep Workflows Simple

### Recommended Workflow

```text
To Do
 ↓
In Progress
 ↓
In Review
 ↓
Done
```

For business teams:

```text
Open
 ↓
In Progress
 ↓
Completed
```

Avoid:

- Status explosion
- Team-specific workflows
- Multiple approval statuses unless required

Target: 4–8 statuses per workflow.

---

## 4. Use Issue Types Consistently

### Jira Software

- Epic
- Story
- Task
- Bug
- Sub-task

### Jira Work Management

- Initiative
- Project Task
- Approval
- Risk
- Action Item

Avoid creating issue types for every department.

Issue types should represent work categories, not teams.

---

## 5. Establish a Hierarchy Strategy

Example:

```text
Initiative
   │
   └── Epic
          │
          └── Story/Task
                    │
                    └── Sub-task
```

Benefits:

- Portfolio reporting
- Dependency visibility
- Roadmap planning
- Executive reporting

---

## 6. Minimize Custom Fields

Common fields:

- Priority
- Component
- Team
- Target Release
- Business Unit
- Risk Rating

Avoid:

- Duplicate fields
- Team-specific copies
- Unused reporting fields

Review custom fields quarterly.

---

## 7. Use Components and Labels Wisely

### Components

Use for:

- Applications
- Products
- Services
- Functional ownership

### Labels

Use for:

- Temporary categorization
- Ad-hoc grouping

Do not use labels as permanent taxonomy.

---

## 8. Build a Reporting Strategy Early

### Project Metrics

- Open work
- Completed work
- Due-date compliance
- Cycle time
- Lead time

### Delivery Metrics

- Velocity
- Sprint completion rate
- Defect trends
- Predictability

### Governance Metrics

- Workflow count
- Custom field count
- Project count
- Permission scheme usage

Design dashboards before executives request reports.

---

## 9. Standardize Boards

### Scrum Boards

Columns:

```text
To Do
In Progress
Review
Done
```

### Kanban Boards

Columns:

```text
Backlog
Selected
In Progress
Review
Done
```

Limit work-in-progress where appropriate.

---

## 10. Use Permission Schemes Strategically

Follow role-based access.

Example:

| Role | Permissions |
|--------|-------------|
| Jira Admin | Configuration |
| Project Admin | Project Management |
| Team Member | Work Management |
| Stakeholder | Read Only |
|
Avoid assigning permissions directly to individual users whenever possible.

---

## 11. Implement Automation Selectively

Good automation examples:

- Auto-assignment
- Status synchronization
- Due-date reminders
- Escalation alerts
- Parent-child updates
- Release notifications

Avoid automating unstable processes.

Automate repetitive administrative activities first.

---

## 12. Define Project Lifecycle Governance

Every project should have:

- Owner
- Business purpose
- Archive criteria
- Retention rules

Archive inactive projects regularly.

Recommended review frequency:

- Quarterly for active projects
- Annually for archive candidates

---

## 13. Establish Naming Standards

Projects:

```text
FIN - Finance
HR - Human Resources
ENG - Engineering
MKT - Marketing
```

Components:

```text
Customer Portal
Identity Service
Reporting Platform
```

Consistent naming improves searchability and reporting.

---

## 14. Manage Agile at Scale Carefully

When multiple delivery teams exist:

- Standardize workflows
- Standardize issue hierarchy
- Standardize sprint cadence where practical
- Introduce dependency management
- Use shared reporting structures

Avoid creating unique practices for every team.

---

## 15. Govern Integrations

Typical integrations:

- Confluence
- GitHub
- Bitbucket
- Azure DevOps
- Microsoft Teams
- Slack
- Power BI

Document:

- Integration owner
- Authentication model
- Data flow
- Failure handling

---

## Recommended Enterprise Architecture

```text
Users
  │
  ▼
Jira Software / Jira Work Management
  │
 ┌───────────────┬───────────────┬───────────────┐
 ▼               ▼               ▼
Automation    Confluence    Source Control
  │                              │
  ▼                              ▼
Notifications                CI/CD
  │
  ▼
Power BI / Atlassian Analytics
```

## Common Mistakes to Avoid

1. Creating a workflow per team.
2. Creating excessive custom fields.
3. Excessive issue types.
4. No project governance.
5. Direct user permissions.
6. Too many boards.
7. Uncontrolled project creation.
8. Poor naming conventions.
9. No archival strategy.
10. Reporting requirements defined too late.

## Key Success Factors

1. Governance before configuration.
2. Standardization before customization.
3. Simplicity before automation.
4. Reporting by design.
5. Consistent project templates.
6. Controlled administration model.
7. Regular platform health reviews.

Organizations that keep Jira simple generally achieve better user adoption, more reliable reporting, easier upgrades, and lower administration costs over time.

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

#### §1 Design the Operating Model Before Creating Projects

**Why it matters.** Clear ownership and governance before configuration is a recurring Atlassian theme for scaling Jira.

**Related best practices:** Use Permission Schemes Strategically; Govern Admin Access and Changes; Govern Integrations

**Sources**

- [Human side of scaling Jira Software: governance and custom fields for admins](https://www.atlassian.com/blog/jira/human-side-scaling-jira-software-governance-custom-fields-admins) — Atlassian (Atlassian docs)

#### §2 Standardize Project Templates

Review each template periodically and retire variants that no team uses.

**Why it matters.** Atlassian provides templates for software and business teams so that spaces start from a consistent baseline.

**Related best practices:** Design the Operating Model Before Creating Projects; Establish Naming Standards; Define Project Lifecycle Governance

**Sources**

- [Use Jira Cloud with other apps](https://support.atlassian.com/jira-software-cloud/docs/use-jira-cloud-with-other-applications/) — Atlassian (Atlassian docs)
- [Learn how Jira products work](https://support.atlassian.com/jira-software-cloud/docs/learn-how-jira-products-work/) — Atlassian (Atlassian docs)

#### §3 Keep Workflows Simple

**Why it matters.** Atlassian advises iterating workflows with their users and testing them before rollout.

**Related best practices:** Standardize Boards; Pilot Workflow Changes Safely; Define Done Together

**Sources**

- [Best practices for workflows in Jira](https://support.atlassian.com/jira-software-cloud/docs/best-practices-for-workflows-in-jira) — Atlassian (Atlassian docs)
- [What is a Jira Board?](https://www.atlassian.com/software/jira/guides/boards/overview) — Atlassian (Atlassian docs)

#### §4 Use Issue Types Consistently

**Why it matters.** Consistent issue types keep boards, filters and hierarchy predictable across spaces.

**Related best practices:** Establish a Hierarchy Strategy; Keep Workflows Simple; Minimize Custom Fields

**Sources**

- [Jira Admin Tips (ebook)](https://atlassian.com/dam/jcr:63b3766c-cfc2-48e6-8960-7836eb399083/Ebook-JiraAdminTips.pdf) — Atlassian (Atlassian docs)
- [Human side of scaling Jira Software: governance and custom fields for admins](https://www.atlassian.com/blog/jira/human-side-scaling-jira-software-governance-custom-fields-admins) — Atlassian (Atlassian docs)

#### §5 Establish a Hierarchy Strategy

**Why it matters.** Hierarchy enables roadmaps and cross-team planning in plans.

**Related best practices:** Manage Agile at Scale Carefully; Use Plans for Cross-Team Roadmaps; Use Issue Types Consistently

**Sources**

- [Explore Jira Cloud plans](https://support.atlassian.com/jira-cloud-administration/docs/explore-jira-cloud-plans/) — Atlassian (Atlassian docs)
- [Planning tools in plans](https://support.atlassian.com/jira-software-cloud/docs/planning-tools-in-advanced-roadmaps/) — Atlassian (Atlassian docs)

#### §6 Minimize Custom Fields

When filters reference fields, use the field ID so renaming a field does not break queries.

**Why it matters.** Atlassian notes that unmanaged custom fields add admin burden and can affect performance.

**Related best practices:** Define Project Lifecycle Governance; Write Resilient JQL Filters; Archive Stale Work for Performance

**Sources**

- [Human side of scaling Jira Software: governance and custom fields for admins](https://www.atlassian.com/blog/jira/human-side-scaling-jira-software-governance-custom-fields-admins) — Atlassian (Atlassian docs)
- [Best practices for issue archiving with Jira](https://www.atlassian.com/blog/jira-service-management/issue-archiving) — Atlassian (Atlassian docs)

#### §7 Use Components and Labels Wisely

**Why it matters.** Components and labels support filtering and ownership; stable filters depend on consistent values.

**Related best practices:** Establish Naming Standards; Write Resilient JQL Filters; Use Issue Types Consistently

**Sources**

- [Unlock Advanced Search with Jira Query Language (JQL)](https://www.atlassian.com/software/jira/guides/jql/overview) — Atlassian (Atlassian docs)
- [What is a saved search?](https://support.atlassian.com/jira-software-cloud/docs/what-is-a-saved-search/) — Atlassian (Atlassian docs)

#### §8 Build a Reporting Strategy Early

**Why it matters.** Saved filters feed dashboards and gadgets, so reporting depends on well-designed queries.

**Related best practices:** Write Resilient JQL Filters; Run Team Health Checks; Standardize Boards

**Sources**

- [Unlock Advanced Search with Jira Query Language (JQL)](https://www.atlassian.com/software/jira/guides/jql/overview) — Atlassian (Atlassian docs)
- [What is a saved search?](https://support.atlassian.com/jira-software-cloud/docs/what-is-a-saved-search/) — Atlassian (Atlassian docs)
- [Estimate a work item](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/) — Atlassian (Atlassian docs)

#### §9 Standardize Boards

**Why it matters.** Atlassian contrasts scrum boards (time-boxed) with kanban boards (flow and WIP limits).

**Related best practices:** Keep Workflows Simple; Set Sprint Goals, Protect Scope; Define Done Together

**Sources**

- [What is a Jira Board?](https://www.atlassian.com/software/jira/guides/boards/overview) — Atlassian (Atlassian docs)
- [What is Kanban in Project Management?](https://www.atlassian.com/agile/kanban) — Atlassian (Atlassian docs)
- [Comprehensive kanban tutorial with Jira](https://www.atlassian.com/agile/tutorials/how-to-do-kanban-with-jira) — Atlassian (Atlassian docs)

#### §10 Use Permission Schemes Strategically

**Why it matters.** Atlassian recommends group and role-based access and reserving global permissions for a few people.

**Related best practices:** Govern Admin Access and Changes; Design the Operating Model Before Creating Projects; Define Project Lifecycle Governance

**Sources**

- [Types of permissions in Jira](https://support.atlassian.com/jira-cloud-administration/docs/types-of-permissions-in-jira/) — Atlassian (Atlassian docs)
- [What are Jira Permissions?](https://www.atlassian.com/software/jira/guides/permissions/overview) — Atlassian (Atlassian docs)

#### §11 Implement Automation Selectively

**Why it matters.** Efficient triggers, narrow scope and early conditions keep rules reliable at scale.

**Related best practices:** Optimize Automation Rules for Scale; Keep Workflows Simple; Govern Integrations

**Sources**

- [Best practices for optimizing automation flows](https://support.atlassian.com/cloud-automation/docs/best-practices-for-optimizing-automation-rules/) — Atlassian (Atlassian docs)

#### §12 Define Project Lifecycle Governance

**Why it matters.** Archiving finished work and auditing configuration keep the instance maintainable.

**Related best practices:** Archive Stale Work for Performance; Minimize Custom Fields; Govern Admin Access and Changes

**Sources**

- [Best practices for issue archiving with Jira](https://www.atlassian.com/blog/jira-service-management/issue-archiving) — Atlassian (Atlassian docs)
- [Bulk archive work items in Jira Cloud with Automation](https://support.atlassian.com/jira/kb/bulk-archive-issues-in-jira-cloud/) — Atlassian (Atlassian docs)

#### §13 Establish Naming Standards

**Why it matters.** Consistent names and key formats make search, filters and development linking reliable.

**Related best practices:** Write Resilient JQL Filters; Link Work to Code Using Keys; Standardize Project Templates

**Sources**

- [Saved Filters - Best practice for preventing broken queries](https://support.atlassian.com/atlassian-cloud/kb/saved-filters-best-practice-for-preventing-broken-queries/) — Atlassian (Atlassian docs)
- [Reference work items in your development spaces](https://support.atlassian.com/jira-software-cloud/docs/reference-issues-in-your-development-work/) — Atlassian (Atlassian docs)

#### §14 Manage Agile at Scale Carefully

**Why it matters.** Plans, shared cadence and common structures coordinate teams without unique per-team setups.

**Related best practices:** Use Plans for Cross-Team Roadmaps; Plan Releases with Versions; Establish a Hierarchy Strategy

**Sources**

- [Plan and view work across multiple spaces in a plan](https://support.atlassian.com/jira-software-cloud/docs/plan-and-view-cross-project-work-with-advanced-roadmaps/) — Atlassian (Atlassian docs)
- [Explore Jira Cloud plans](https://support.atlassian.com/jira-cloud-administration/docs/explore-jira-cloud-plans/) — Atlassian (Atlassian docs)
- [What is Agile Project Management?](https://www.atlassian.com/agile/project-management) — Atlassian (Atlassian docs)

#### §15 Govern Integrations

**Why it matters.** Development tool integrations link commits, branches and pull requests to work items.

**Related best practices:** Link Work to Code Using Keys; Implement Automation Selectively; Design the Operating Model Before Creating Projects

**Sources**

- [Integrate your work items and development tools](https://support.atlassian.com/jira-software-cloud/docs/integrate-your-issues-and-development-tools/) — Atlassian (Atlassian docs)
- [Link GitHub development information to Jira work items](https://support.atlassian.com/jira-cloud-administration/docs/use-the-github-for-jira-app/) — Atlassian (Atlassian docs)
- [Integrate Bitbucket with Jira](https://support.atlassian.com/jira-cloud-administration/docs/integrate-bitbucket-with-jira/) — Atlassian (Atlassian docs)

### Additional best practices

#### Refine the Backlog Continuously

*Phase: Planning*

Treat the backlog as a living, ordered list rather than a dumping ground.

- Rank items by value so the top of the list is always ready for the next sprint
- Refine a little every sprint instead of one large session
- Keep upcoming items small enough to finish well inside a sprint
- Add acceptance criteria and an estimate before an item is pulled in
- Prune or close items that nobody will ever schedule

### Healthy backlog traits (DEEP)

```text
Detailed appropriately | Emergent | Estimated | Prioritized
```

Use filters such as "unestimated items near the top" to spot gaps quickly.

**Why it matters.** Atlassian describes refinement as ongoing review, ranking and editing so items are ready before planning; a ranked, estimated top of the backlog makes sprint planning short and predictable.

**Related best practices:** Establish a Hierarchy Strategy; Standardize Boards; Define Done Together

**Sources**

- [Use your scrum backlog](https://support.atlassian.com/jira-software-cloud/docs/use-your-scrum-backlog/) — Atlassian (Atlassian docs)
- [What is Backlog Refinement?](https://www.atlassian.com/agile/scrum/backlog-refinement) — Atlassian (Atlassian docs)
- [Estimate a work item](https://support.atlassian.com/jira-software-cloud/docs/estimate-an-issue/) — Atlassian (Atlassian docs)

#### Set Sprint Goals, Protect Scope

*Phase: Execution*

A sprint is a fixed time box with a single outcome the team commits to.

- Write a sprint goal before selecting work
- Pull items from a refined backlog only
- Keep one active sprint per board unless parallel sprints are really needed
- Return unfinished work to the backlog or next sprint instead of deleting it
- Avoid adding unplanned work mid-sprint without removing something

### Review at the end

- Compare completed work with the goal, not only with the item count
- Feed findings into the retrospective

**Why it matters.** Atlassian frames sprints around a goal and a stable commitment; the Scrum Guide makes the Sprint Goal the anchor that keeps scope flexible but focus fixed.

**Related best practices:** Standardize Boards; Manage Agile at Scale Carefully; Refine the Backlog Continuously

**Sources**

- [Sprints in Agile](https://www.atlassian.com/agile/tutorials/sprints) — Atlassian (Atlassian docs)
- [The Scrum Guide](https://scrumguides.org/scrum-guide.html) — Scrum.org / Scrum Guides (Standard)
- [Use your scrum backlog](https://support.atlassian.com/jira-software-cloud/docs/use-your-scrum-backlog/) — Atlassian (Atlassian docs)

#### Define Done Together

*Phase: Planning*

A shared Definition of Done makes the final workflow status mean the same thing for everyone.

- Agree the criteria with developers, testers, product owner and stakeholders
- Keep the list short, verifiable and visible on the board or in Confluence
- Map it to workflow conditions or validators only where it is stable
- Revisit it in retrospectives as the team matures

Example criteria:

```text
Code reviewed | Tests passing | Documented | Deployed to staging
```

Different issue types may carry different criteria, but avoid one definition per person.

**Why it matters.** Atlassian presents the Definition of Done as criteria the whole team agrees on and keeps as a living document; it prevents ambiguous Done columns and inconsistent reporting.

**Related best practices:** Keep Workflows Simple; Standardize Boards; Set Sprint Goals, Protect Scope

**Sources**

- [What is the Definition of Done (DoD) in Agile?](https://www.atlassian.com/agile/project-management/definition-of-done) — Atlassian (Atlassian docs)
- [The Scrum Guide](https://scrumguides.org/scrum-guide.html) — Scrum.org / Scrum Guides (Standard)
- [Best practices for workflows in Jira](https://support.atlassian.com/jira-software-cloud/docs/best-practices-for-workflows-in-jira) — Atlassian (Atlassian docs)

#### Write Resilient JQL Filters

*Phase: Execution*

Saved filters feed boards, dashboards and gadgets, so a broken filter breaks reporting.

- Reference projects, users and custom fields by ID rather than by name
- Use parentheses to make AND/OR precedence explicit
- Quote values with spaces or special characters
- Share filters with groups or spaces, not only privately
- Give filters an owner and a clear name

### Example

```text
cf[10042] = "Platform" AND project = 10001 AND statusCategory != Done
```

Review shared filters during platform health checks and remove duplicates.

**Why it matters.** Atlassian warns that renaming a project, user or field breaks name-based filters and recommends IDs; filters are a shared dependency of dashboards and boards.

**Related best practices:** Build a Reporting Strategy Early; Minimize Custom Fields; Establish Naming Standards

**Sources**

- [Saved Filters - Best practice for preventing broken queries](https://support.atlassian.com/atlassian-cloud/kb/saved-filters-best-practice-for-preventing-broken-queries/) — Atlassian (Atlassian docs)
- [What is advanced search in Jira Cloud?](https://support.atlassian.com/jira-software-cloud/docs/what-is-advanced-search-in-jira-cloud/) — Atlassian (Atlassian docs)
- [What is a saved search?](https://support.atlassian.com/jira-software-cloud/docs/what-is-a-saved-search/) — Atlassian (Atlassian docs)

#### Optimize Automation Rules for Scale

*Phase: Execution*

Well-designed rules are cheaper to run and easier to maintain.

- Plan the rule on paper before building it
- Prefer specific triggers (for example a field value change) over broad "work item updated" triggers
- Use conditions early to stop rules that do not apply
- Limit scope to the spaces that need the rule instead of global scope
- Do not use rules as batch processors for large volumes
- Name rules clearly and assign an owner

Monitor execution counts and limits, as broad triggers can hit throttling.

**Why it matters.** Atlassian advises specific triggers, early conditions and narrow scope because inefficient flows consume execution quota and risk throttling.

**Related best practices:** Implement Automation Selectively; Define Project Lifecycle Governance; Govern Admin Access and Changes

**Sources**

- [Best practices for optimizing automation flows](https://support.atlassian.com/cloud-automation/docs/best-practices-for-optimizing-automation-rules/) — Atlassian (Atlassian docs)
- [Jira Admin Tips (ebook)](https://atlassian.com/dam/jcr:63b3766c-cfc2-48e6-8960-7836eb399083/Ebook-JiraAdminTips.pdf) — Atlassian (Atlassian docs)

#### Pilot Workflow Changes Safely

*Phase: Execution*

Workflows are never perfect on the first attempt, so change them deliberately.

- Involve the people who use the workflow before designing it
- Test in a separate space, copy or sandbox before touching production
- Prefer native conditions and validators over app-dependent rules that stop working if the app is removed
- Order transition rules intentionally
- Communicate changes and release related edits together
- Review the workflow after a few sprints and refine

Record each change with its reason in the change log.

**Why it matters.** Atlassian recommends treating a workflow as something refined over time, involving users and testing outside the live team space before rollout.

**Related best practices:** Keep Workflows Simple; Design the Operating Model Before Creating Projects; Govern Admin Access and Changes

**Sources**

- [Best practices for workflows in Jira](https://support.atlassian.com/jira-software-cloud/docs/best-practices-for-workflows-in-jira) — Atlassian (Atlassian docs)
- [Human side of scaling Jira Software: governance and custom fields for admins](https://www.atlassian.com/blog/jira/human-side-scaling-jira-software-governance-custom-fields-admins) — Atlassian (Atlassian docs)

#### Link Work to Code Using Keys

*Phase: Execution*

Connect Jira to Bitbucket or GitHub so delivery status updates itself.

- Include the work item key (uppercase) in branch names, commits and pull request titles
- Connect repositories at the site level and link them to spaces
- Enable smart commits only where the team understands the commands
- Show development information on boards and cards
- Keep the default key format consistent across spaces

```text
feature/ENG-123-login-timeout
ENG-123 #comment fixed timeout #time 1h
```

Traceability reduces manual status updates and supports release notes.

**Why it matters.** Atlassian documents that keys in branches, commits and pull requests link development activity to work items, giving traceability without manual updates.

**Related best practices:** Govern Integrations; Implement Automation Selectively; Plan Releases with Versions

**Sources**

- [Integrate your work items and development tools](https://support.atlassian.com/jira-software-cloud/docs/integrate-your-issues-and-development-tools/) — Atlassian (Atlassian docs)
- [Reference work items in your development spaces](https://support.atlassian.com/jira-software-cloud/docs/reference-issues-in-your-development-work/) — Atlassian (Atlassian docs)
- [Process work items with smart commits](https://support.atlassian.com/jira-software-cloud/docs/process-issues-with-smart-commits/) — Atlassian (Atlassian docs)
- [Link GitHub development information to Jira work items](https://support.atlassian.com/jira-cloud-administration/docs/use-the-github-for-jira-app/) — Atlassian (Atlassian docs)

#### Plan Releases with Versions

*Phase: Planning*

Use releases (fix versions) to show what ships and when.

- Create versions with consistent names and dates
- Assign the fix version during refinement, not at the end
- Use cross-space releases when several teams deliver one outcome
- Keep release notes tied to the versions' items
- Release or archive versions once shipped

| Scope | Use |
|-------|-----|
| Single space | One team's delivery |
| Cross-space | Coordinated multi-team release |

**Why it matters.** Atlassian maps plan releases to fix versions and supports cross-space releases, which lets several teams track one release consistently.

**Related best practices:** Establish a Hierarchy Strategy; Manage Agile at Scale Carefully; Use Plans for Cross-Team Roadmaps

**Sources**

- [What are releases in your plan?](https://support.atlassian.com/jira-software-cloud/docs/what-are-releases-in-advanced-roadmaps/) — Atlassian (Atlassian docs)
- [Plan and view work across multiple spaces in a plan](https://support.atlassian.com/jira-software-cloud/docs/plan-and-view-cross-project-work-with-advanced-roadmaps/) — Atlassian (Atlassian docs)

#### Use Plans for Cross-Team Roadmaps

*Phase: Planning*

When several teams share an outcome, plan them together instead of in spreadsheets.

- Build a plan from shared filters or boards across spaces
- Map dependencies explicitly between teams
- Compare capacity (story points or hours) with scheduled work
- Use scenarios to try changes without touching live data
- Review the plan on a regular cadence with stakeholders

Note: plans require a Premium or Enterprise subscription.

**Why it matters.** Atlassian positions plans as cross-team planning of dates, capacity and dependencies on shared roadmaps, which supports the scaling advice in practice 14.

**Related best practices:** Manage Agile at Scale Carefully; Establish a Hierarchy Strategy; Plan Releases with Versions

**Sources**

- [Explore Jira Cloud plans](https://support.atlassian.com/jira-cloud-administration/docs/explore-jira-cloud-plans/) — Atlassian (Atlassian docs)
- [Plan and view work across multiple spaces in a plan](https://support.atlassian.com/jira-software-cloud/docs/plan-and-view-cross-project-work-with-advanced-roadmaps/) — Atlassian (Atlassian docs)
- [Planning tools in plans](https://support.atlassian.com/jira-software-cloud/docs/planning-tools-in-advanced-roadmaps/) — Atlassian (Atlassian docs)

#### Govern Admin Access and Changes

*Phase: Monitoring & Controlling*

Configuration power should be rare and traceable.

- Limit site and Jira administrators to a few trusted people
- Grant access through groups and roles and review membership periodically
- Check who can delete issues and change schemes
- Review the audit log regularly for configuration changes
- Use the permissions helper to troubleshoot before adding exceptions
- Document change control for schemes, workflows and fields

Available audit coverage depends on your plan.

**Why it matters.** Atlassian security guidance says to audit access periodically and grant admin privileges only to those who need them; audit logs make configuration changes accountable.

**Related best practices:** Design the Operating Model Before Creating Projects; Use Permission Schemes Strategically; Keep Workflows Simple

**Sources**

- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)
- [What are audit logs?](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-audit-logs/) — Atlassian (Atlassian docs)
- [Types of permissions in Jira](https://support.atlassian.com/jira-cloud-administration/docs/types-of-permissions-in-jira/) — Atlassian (Atlassian docs)
- [Human side of scaling Jira Software: governance and custom fields for admins](https://www.atlassian.com/blog/jira/human-side-scaling-jira-software-governance-custom-fields-admins) — Atlassian (Atlassian docs)

#### Run Team Health Checks

*Phase: Monitoring & Controlling*

Metrics in Jira show output; health checks show why it changes.

- Run a Health Monitor session periodically, especially when retrospectives feel stuck
- Rate attributes with a simple green, yellow or red scale
- Pick about three attributes to improve and assign owners
- Track improvement actions as work items on the board
- Compare results over time

Pair this with sprint reviews and velocity trends to discuss causes, not only numbers.

**Why it matters.** Atlassian Team Playbook uses a short health check to surface team problems and drive a small improvement plan that ticket-level retrospectives often miss.

**Related best practices:** Build a Reporting Strategy Early; Manage Agile at Scale Carefully; Set Sprint Goals, Protect Scope

**Sources**

- [Team Health Monitors for Building High-Performing Teams](https://www.atlassian.com/team-playbook/health-monitor) — Atlassian (Atlassian docs)
- [What is Agile Project Management?](https://www.atlassian.com/agile/project-management) — Atlassian (Atlassian docs)

#### Archive Stale Work for Performance

*Phase: Closure*

Archiving old work keeps searches quick and the instance tidy.

- Define criteria for archiving issues and spaces (age, status, ownership)
- Archive in batches using filters, automation or APIs within their limits
- Remember archived items leave the search index
- Review unused custom fields and broad contexts, which often hurt performance more than raw issue count
- Schedule the review alongside quarterly health checks

Confirm retention and compliance needs before archiving.

**Why it matters.** Atlassian reports that archiving reduces index size and speeds search, and sizing guidance notes that custom fields strongly influence performance.

**Related best practices:** Define Project Lifecycle Governance; Minimize Custom Fields; Write Resilient JQL Filters

**Sources**

- [Best practices for issue archiving with Jira](https://www.atlassian.com/blog/jira-service-management/issue-archiving) — Atlassian (Atlassian docs)
- [Bulk archive work items in Jira Cloud with Automation](https://support.atlassian.com/jira/kb/bulk-archive-issues-in-jira-cloud/) — Atlassian (Atlassian docs)
- [JQL fields](https://support.atlassian.com/jira-software-cloud/docs/jql-fields/) — Atlassian (Atlassian docs)

### Solution-level sources

- [Human side of scaling Jira Software: governance and custom fields for admins](https://www.atlassian.com/blog/jira/human-side-scaling-jira-software-governance-custom-fields-admins) — Atlassian (Atlassian docs)
- [Jira Admin Tips (ebook)](https://atlassian.com/dam/jcr:63b3766c-cfc2-48e6-8960-7836eb399083/Ebook-JiraAdminTips.pdf) — Atlassian (Atlassian docs)
- [Jira Cloud Knowledge Base](https://support.atlassian.com/jira/kb/) — Atlassian (Atlassian docs)

### Marketplace apps

The most installed Atlassian Marketplace apps for Jira (listing data from the [Atlassian Marketplace](https://marketplace.atlassian.com), fetched 2026-12-04). App names and logos belong to their vendors.

#### ScriptRunner for Jira

The Adaptavist Group · 33,918 installs

ScriptRunner is the top scripting, automation and customisation app: Automate workflows, build custom fields and integrations with Groovy scripts and enhanced JQL. Execute admin and workflow functions without having to write a complete add-on.

[Marketplace](https://marketplace.atlassian.com/apps/6820/scriptrunner-for-jira) · [Vendor website](https://www.theadaptavistgroup.com/) · [Documentation](https://docs.adaptavist.com/sr4jc/latest) · [Support](https://the-adaptavist-group-support.atlassian.net/servicedesk/customer/portals)

#### Timesheets by Tempo - Jira Time Tracking

Tempo Software · 25,698 installs

Tempo creates embedded solutions that enable organizations, including some of the world’s most prestigious brands, to track, plan, manage and understand time, their most constrained resource.

[Marketplace](https://marketplace.atlassian.com/apps/6572/timesheets-by-tempo-jira-time-tracking) · [Vendor website](https://www.tempo.io/) · [Documentation](https://tempo.io/documentation) · [Support](https://tempo-io.atlassian.net/servicedesk/customer/portal/6)

#### Xray - Test Management for Jira

Xblend · 25,043 installs

Complete your DevOps workflow with a Jira-native quality hub delivering visibility, traceability, and control across the SDLC, so teams can release the highest-quality software faster, with confidence.

[Marketplace](https://marketplace.atlassian.com/apps/1211769/xray-test-management-for-jira) · [Vendor website](https://www.getxray.app/) · [Documentation](https://docs.getxray.app/display/XRAYCLOUD/) · [Support](https://xraysupport.getxray.app)

#### Jira Misc Workflow Extensions (JMWE)

Appfire · 16,244 installs

All-in-one app for Jira workflow automation. Top-selling & top-rated. Easily configure Jira workflows with an unmatched collection of point-and-click post functions, conditions and validators, or do almost anything with simple yet powerful scripting.

[Marketplace](https://marketplace.atlassian.com/apps/292/jira-misc-workflow-extensions-jmwe) · [Vendor website](https://appfire.com/) · [Documentation](https://support.appfire.com/space/JMWEC/466288774/Get+Started) · [Support](http://appf.re/support)

#### Zephyr - Test Management and Automation for Jira

SmartBear · 14,320 installs

Manage, reuse, and automate tests across projects—all inside Jira. Align teams and catch defects quickly with AI-powered, no-code automation. Gain full visibility with seamless test execution, cross-project sharing, and built-in reporting.

[Marketplace](https://marketplace.atlassian.com/apps/1213259/zephyr-test-management-and-automation-for-jira) · [Vendor website](https://www.smartbear.com/) · [Documentation](https://support.smartbear.com/zephyr-scale-cloud/docs/) · [Support](https://support.smartbear.com)

#### Structure by Tempo - Jira Portfolio Management PPM

Tempo Software · 12,524 installs

Portfolio & project management solution to view your work across any Jira projects and teams, all in one place.

[Marketplace](https://marketplace.atlassian.com/apps/34717/structure-by-tempo-jira-portfolio-management-ppm) · [Vendor website](https://www.tempo.io/) · [Documentation](https://help.tempo.io/structure/latest/) · [Support](https://tempo-io.atlassian.net/servicedesk/customer/portal/6/group/1051)

#### JSU Automation Suite for Jira Workflows

Appfire · 11,793 installs

Automations, additional workflow conditions, validators and post functions. Bulk copy, a transition summary tab & map custom fields

[Marketplace](https://marketplace.atlassian.com/apps/5048/jsu-automation-suite-for-jira-workflows) · [Vendor website](https://appfire.com/) · [Documentation](https://support.appfire.com/space/JSUCLOUD/12518219/Get+started) · [Support](https://appf.re/support)

#### eazyBI for Jira Reports, Charts, and Dashboards

eazyBI · 10,589 installs

A powerful and flexible Business Intelligence app integrated seamlessly into Jira. From simple reports to advanced data analysis. Enterprise-ready, scalable, and secure – adapts to growing reporting needs for organizations of all sizes.

[Marketplace](https://marketplace.atlassian.com/apps/1211051/eazybi-for-jira-reports-charts-and-dashboards) · [Vendor website](https://eazybi.com/) · [Documentation](https://docs.eazybi.com/eazybi?eazybi-for-jira) · [Support](https://eazybi.com/contact)

<!-- research:end -->
