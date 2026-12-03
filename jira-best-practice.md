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
