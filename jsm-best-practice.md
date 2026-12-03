# Jira Service Management (JSM) Implementation Best Practices

For a Jira Service Management (JSM) Cloud implementation, the biggest differentiator between successful and failed projects is usually service design and governance, not the tool configuration itself.

## 1. Start with Service Design, Not Request Types

Many implementations begin by creating portals and request types immediately.

### Define

| Level | Example |
|---------|---------|
| Service Provider | IT Services |
| Service | End User Support |
| Service Offering | Standard Workplace Support |
| Request | Laptop Issue |

This follows ITIL 4 service hierarchy principles.

**Outcome:** Better reporting, ownership, and scalability.

---

## 2. Design the Operating Model First

Before configuring JSM, define:

### Teams

- Service Desk
- Infrastructure
- Application Support
- Security
- HR
- Facilities

### Responsibilities

Use a RACI matrix.

| Process | Service Desk | Infra | Security |
|----------|-------------|----------|----------|
| Incident | R | A | C |
| Problem | C | A | C |
| Change | C | R | A |

Avoid using Jira workflows to solve unclear organizational responsibilities.

---

## 3. Separate Processes from Workflows

A common mistake is creating a workflow for every variation.

### Good

```text
New
↓
In Progress
↓
Waiting
↓
Resolved
↓
Closed
```

### Bad

Separate workflows:

- Incident
- VIP Incident
- Network Incident
- Security Incident
- Customer Incident

Use:

- Request Types
- Components
- Assets
- Automation

Keep workflows simple.

---

## 4. Model Services and CIs in Assets

For medium-to-large JSM environments:

### Core Objects

```text
Business Service
 ├─ Application
 │   ├─ Server
 │   ├─ Database
 │   └─ Integration
 └─ Support Team
```

### Minimum Asset Classes

- Business Service
- Application
- Server
- Database
- Location
- Employee
- Vendor

Avoid creating hundreds of object types initially.

Start with **20–30 object types maximum**.

---

## 5. Standardize Request Types

Create service catalogs before implementation.

### Employee IT Service Catalog

#### Access

- New System Access
- Modify Access
- Remove Access

#### Hardware

- New Laptop
- Replace Laptop
- Mobile Device

#### Software

- Software Installation
- License Request

#### Support

- Incident
- Service Request

A common target is **30–80 request types per service desk** instead of several hundred.

---

## 6. Implement SLAs Carefully

Most organizations create too many SLAs.

Start with:

### Incident

- First Response
- Resolution Time

### Service Request

- Fulfillment Time

### Major Incident

- Acknowledgement Time
- Resolution Time

| Priority | First Response |
|------------|---------------|
| P1 | 15 min |
| P2 | 1 hr |
| P3 | 4 hr |
| P4 | 1 business day |

Keep SLA reporting understandable for management.

---

## 7. Use Queues, Not Custom Dashboards

Agents live in queues.

### Tier 1 Queue

```JQL
status = New
```

### My Team Queue

```JQL
assignee in membersOf("support-team")
```

### Breaching Queue

```JQL
"SLA" = breached()
```

Well-designed queues improve productivity more than complex dashboards.

---

## 8. Automate Aggressively

Typical automation candidates:

### Incident

- Auto assignment
- Escalation
- Priority calculation

### Service Requests

- Approval handling
- User provisioning
- Notifications

### Change

- CAB notifications
- Implementation reminders

Target: **60–80% of repetitive administrative work automated.**

---

## 9. Keep Customer Portal Simple

Rule:

> If users need training to use the portal, it is too complicated.

Best practice:

### Portal Home

- Hardware
- Software
- Access
- Business Applications
- Facilities
- HR Services
- Report an Issue

Use 5–10 categories maximum.

---

## 10. Implement Governance from Day One

| Area | Owner |
|--------|--------|
| Request Types | Service Owner |
| Workflows | Platform Team |
| Assets Schema | CMDB Owner |
| Automations | Jira Admin Team |
| Forms | Service Owner |

Without governance, JSM environments typically become difficult to maintain after 12–24 months.

---

## 11. Use Separate Projects Strategically

### One Shared Project

Use when:

- Shared support team
- Same process
- Same SLAs

### Separate Projects

Use when:

- Different contract terms
- Different SLAs
- Different approval chains
- Data segregation requirements

Do not create a project per customer unless there is a clear security or contractual requirement.

---

## 12. Implement Reporting Early

### Operational KPIs

- Open tickets
- SLA compliance
- MTTR
- First contact resolution
- Reopen rate

### Management KPIs

- Tickets by service
- Tickets by customer
- Service availability
- Change success rate

### Governance KPIs

- Workflow count
- Custom fields
- Request type count
- Automation usage

---

## Recommended Enterprise Architecture

```text
JSM Portal
     │
     ▼
Catalog Request
     │
     ▼
JSM Project
     │
 ┌───┼───┐
 ▼   ▼   ▼
Assets
Automation
Knowledge Base
     │
     ▼
Confluence
     │
     ▼
Power BI / Atlassian Analytics
```

## Common Mistakes to Avoid

1. Creating a workflow for every team.
2. Creating hundreds of custom fields.
3. Using projects as departments.
4. Building CMDB relationships before service ownership exists.
5. Creating too many SLAs.
6. Automating broken processes.
7. Implementing without service catalog design.
8. Allowing unrestricted admin access.
9. No governance board.
10. No reporting strategy.

## Key Priorities for a Multi-Department Service Provider

1. Service catalog design.
2. Assets data model.
3. Customer segregation model.
4. SLA model.
5. Automation framework.
6. Governance and reporting.

These six decisions will have more impact on long-term success than any workflow or portal configuration.
