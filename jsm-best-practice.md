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

#### §1 Start with Service Design, Not Request Types

**Why it matters.** Atlassian frames JSM around ITIL practices and a connected set of processes, so a service hierarchy comes before portal configuration. Starting from services gives incident, change and request data a common anchor.

**Related best practices:** Design the Operating Model First; Standardize Request Types; Model Services and CIs in Assets; Align Practices with ITIL and ISO

**Sources**

- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)
- [ITIL 4 Management Practices 2023](https://www.peoplecert.org/news-and-announcements/2023/itil-4-management-practices-2023) — PeopleCert (ITIL)
- [Atlassian's guide to ITSM best practices](https://www.atlassian.com/whitepapers/complete-guide-itsm) — Atlassian (Atlassian docs)

#### §2 Design the Operating Model First

**Why it matters.** Atlassian guidance repeatedly assumes defined teams, escalation owners and on-call coverage. Unclear responsibilities cannot be fixed by workflow design.

**Related best practices:** Implement Governance from Day One; Define Explicit Escalation Paths; Plan On-Call Coverage Deliberately

**Sources**

- [Best practices for managing escalations](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-escalations/) — Atlassian (Atlassian docs)
- [Best practices for managing on-call schedules](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-on-call-schedules/) — Atlassian (Atlassian docs)
- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)

#### §3 Separate Processes from Workflows

**Why it matters.** Atlassian recommends starting from default ITIL-aligned workflows and adapting them gradually. Variation is better handled with request types, labels and automation than with extra workflows.

**Related best practices:** Automate Aggressively; Standardize Request Types; Match Change Rigor to Risk

**Sources**

- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)
- [Best practices for problem management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practises-for-problem-management/) — Atlassian (Atlassian docs)
- [Best practices for change management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-change-management/) — Atlassian (Atlassian docs)

#### §4 Model Services and CIs in Assets

**Why it matters.** Assets schemas should be built around the objects you actually manage, with clear permissions and controlled imports. Starting small keeps the schema maintainable.

**Related best practices:** Start with Service Design, Not Request Types; Implement Governance from Day One; Control Assets Data Sources and Access

**Sources**

- [Building an object schema for IT Asset Management (ITAM)](https://support.atlassian.com/assets/docs/building-an-object-schema-for-it-assets-management-itam/) — Atlassian (Atlassian docs)
- [Import your data into Assets](https://support.atlassian.com/assets/docs/import-your-data-into-assets/) — Atlassian (Atlassian docs)
- [Allow other schemas to reference objects from a schema](https://support.atlassian.com/assets/docs/allow-other-schemas-to-reference-objects-from-a-schema/) — Atlassian (Atlassian docs)

#### §5 Standardize Request Types

**Why it matters.** Request types and tailored forms collect the needed details at intake and reduce back-and-forth. Atlassian also advises using request types to drive queues and routing.

**Related best practices:** Start with Service Design, Not Request Types; Keep Customer Portal Simple; Use Queues, Not Custom Dashboards

**Sources**

- [Best practices for serving external customers](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-serving-external-customers/) — Atlassian (Atlassian docs)
- [Best practices for managing queues at scale](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-queues-at-scale/) — Atlassian (Atlassian docs)
- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)

#### §6 Implement SLAs Carefully

**Why it matters.** SLAs and escalation rules work together: Atlassian suggests SLAs or automation that notify the escalation owner. Fewer, clearer SLAs make breach handling simple to act on.

**Related best practices:** Use Queues, Not Custom Dashboards; Define Explicit Escalation Paths; Implement Reporting Early

**Sources**

- [Best practices for managing escalations](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-escalations/) — Atlassian (Atlassian docs)
- [Best practices for managing queues at scale](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-queues-at-scale/) — Atlassian (Atlassian docs)
- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)

#### §7 Use Queues, Not Custom Dashboards

### Scale tips
- Limit queues to recent items (for example the last 14 days).
- Use request types, components or labels set by automation instead of keyword queues.
- Group queues by priority when several teams share a project.

**Why it matters.** Atlassian advises several simple, personalized queues over one complex queue, with limited result sets and priority groups when teams share a project. This directly supports agent productivity.

**Related best practices:** Standardize Request Types; Implement SLAs Carefully; Tune Automation for Performance

**Sources**

- [Best practices for managing queues at scale](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-queues-at-scale/) — Atlassian (Atlassian docs)
- [Use queues to triage requests for your agents](https://support.atlassian.com/jira-service-management-cloud/docs/triage-customer-requests-for-your-agents-with-queues/) — Atlassian (Atlassian docs)
- [Prioritize your queues using groups](https://support.atlassian.com/jira-service-management-cloud/docs/prioritize-your-queues-by-using-groups/) — Atlassian (Atlassian docs)

#### §8 Automate Aggressively

**Why it matters.** Atlassian documents automation for priority assignment, standard change approval and escalation, but also warns about rule load. Automate stable processes and monitor rule performance.

**Related best practices:** Separate Processes from Workflows; Tune Automation for Performance; Match Change Rigor to Risk

**Sources**

- [Best practices for automatically prioritizing requests](https://support.atlassian.com/jira-service-management-cloud/docs/automatically-prioritize-incident-requests/) — Atlassian (Atlassian docs)
- [How to Optimize Automation in Jira Cloud for Improved Efficiency](https://support.atlassian.com/jira/kb/how-to-optimize-automation-in-jira-cloud-for-improved-efficiency/) — Atlassian (Atlassian docs)
- [Best practices for change management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-change-management/) — Atlassian (Atlassian docs)

#### §9 Keep Customer Portal Simple

**Why it matters.** Atlassian stresses self-service with a customer service space, focused request types and a knowledge base. A simple portal reduces effort for requesters and agents.

**Related best practices:** Standardize Request Types; Curate Knowledge for Self-Service and AI; Tune Customer Notifications

**Sources**

- [Best practices for serving external customers](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-serving-external-customers/) — Atlassian (Atlassian docs)
- [About the virtual service agent](https://support.atlassian.com/jira-service-management-cloud/docs/about-the-virtual-agent/) — Atlassian (Atlassian docs)
- [Best practices for configuring your customer notifications](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-configuring-your-customer-notifications/) — Atlassian (Atlassian docs)

#### §10 Implement Governance from Day One

**Why it matters.** Governance covers who may change workflows, schemas and automations. Atlassian documentation ties schema permissions, project roles and access control to named owners.

**Related best practices:** Design the Operating Model First; Use Separate Projects Strategically; Control Assets Data Sources and Access; Secure Customer Access and Intake

**Sources**

- [How to Manage Access to Jira Service Management Projects and Requests](https://support.atlassian.com/jira/kb/manage-access-jira-service-management-projects-requests/) — Atlassian (Atlassian docs)
- [Building an object schema for IT Asset Management (ITAM)](https://support.atlassian.com/assets/docs/building-an-object-schema-for-it-assets-management-itam/) — Atlassian (Atlassian docs)
- [Atlassian's guide to ITSM best practices](https://www.atlassian.com/whitepapers/complete-guide-itsm) — Atlassian (Atlassian docs)

#### §11 Use Separate Projects Strategically

**Why it matters.** Atlassian advises a separate customer-facing space for external customers and careful access control. Segregation should follow contractual or security needs, not departmental structure.

**Related best practices:** Implement Governance from Day One; Secure Customer Access and Intake; Design the Operating Model First

**Sources**

- [Best practices for serving external customers](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-serving-external-customers/) — Atlassian (Atlassian docs)
- [How to Manage Access to Jira Service Management Projects and Requests](https://support.atlassian.com/jira/kb/manage-access-jira-service-management-projects-requests/) — Atlassian (Atlassian docs)
- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)

#### §12 Implement Reporting Early

### Feed reviews with data
- Use incident trends to decide which changes need more scrutiny.
- Track problem records to show whether improvements are delivered.

**Why it matters.** Atlassian ties queues, SLAs, incident and change data back into improvement, for example using incident data to tune change risk. Reporting should serve those decisions.

**Related best practices:** Implement SLAs Carefully; Run Blameless Post-Incident Reviews; Match Change Rigor to Risk

**Sources**

- [10 IT Change Management Best Practices](https://www.atlassian.com/itsm/change-management/best-practices) — Atlassian (Atlassian docs)
- [Best practices for problem management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practises-for-problem-management/) — Atlassian (Atlassian docs)
- [How to use modern incident management](https://support.atlassian.com/jira-service-management-cloud/docs/learn-how-to-use-modern-incident-management/) — Atlassian (Atlassian docs)

### Additional best practices

#### Align Practices with ITIL and ISO

*Phase: Initiation*

Atlassian positions JSM as an ITIL-based platform and presents its workflows as a starting point, not a fixed rulebook. Decide up front which framework your organization reports against.

- Map each JSM capability (requests, incidents, problems, changes, assets, knowledge) to an ITIL 4 practice.
- Name an owner per practice and record who approves deviations.
- If certification is planned, use ISO/IEC 20000-1 requirements for planning, operation and improvement as the audit baseline.
- Treat tool defaults as a draft and adapt them to your risk and maturity.

| Framework | Use in JSM |
|---|---|
| ITIL 4 | Practice vocabulary and process design |
| ISO/IEC 20000-1 | Service management system requirements |

**Why it matters.** Atlassian bases JSM on ITIL and expects adaptation. ISO/IEC 20000-1 sets the requirements an organization must meet to run and improve a service management system.

**Related best practices:** Start with Service Design, Not Request Types; Design the Operating Model First; Implement Governance from Day One

**Sources**

- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)
- [ITIL 4 Management Practices 2023](https://www.peoplecert.org/news-and-announcements/2023/itil-4-management-practices-2023) — PeopleCert (ITIL)
- [ISO/IEC 20000-1:2018 - Information technology — Service management — Part 1: Service management system requirements](https://www.iso.org/standard/70636.html) — ISO (ISO)

#### Define Major Incident Criteria Early

*Phase: Planning*

Atlassian describes major incidents as disruptions to core business operations that need an urgent, often all-hands response. Each organization sets its own threshold before the first outage.

- Define the trigger, for example a critical service down or a set number of users affected.
- Assign roles: incident manager, communications lead and responders.
- Prepare communication templates and a status channel for stakeholders.
- Link related customer requests to the major incident so updates reach everyone.
- Rehearse with drills.

Check your plan tier: advanced incident features such as major incidents and post-incident reviews are available on higher plans.

**Why it matters.** Atlassian says each organization defines its own major incident threshold and recommends templates and rehearsal. Agreed criteria prevent debate during an outage.

**Related best practices:** Design the Operating Model First; Implement SLAs Carefully; Plan On-Call Coverage Deliberately

**Sources**

- [What are major incidents?](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-major-incidents/) — Atlassian (Atlassian docs)
- [Incidents](https://support.atlassian.com/jira-service-management-cloud/docs/incidents/) — Atlassian (Atlassian docs)
- [How to use modern incident management](https://support.atlassian.com/jira-service-management-cloud/docs/learn-how-to-use-modern-incident-management/) — Atlassian (Atlassian docs)

#### Run Blameless Post-Incident Reviews

*Phase: Closure*

A review turns an incident into lasting improvement. Atlassian recommends blameless analysis and tracking follow-up through problem records.

- Hold a review for every major incident, soon after resolution.
- Consider all contributing factors, not only the immediate cause.
- Record the timeline, impact and decisions made.
- Create follow-up actions with owners and due dates.
- Link actions to a problem record so progress and delivery of improvements can be measured.
- Store lessons in the knowledge base for future responders.

**Why it matters.** Atlassian notes a problem record lets teams track a review and measure whether service improvements are delivered. Blameless analysis surfaces systemic causes.

**Related best practices:** Implement Reporting Early; Manage Problems and Known Errors; Define Major Incident Criteria Early

**Sources**

- [Best practices for problem management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practises-for-problem-management/) — Atlassian (Atlassian docs)
- [How to use modern incident management](https://support.atlassian.com/jira-service-management-cloud/docs/learn-how-to-use-modern-incident-management/) — Atlassian (Atlassian docs)
- [What are major incidents?](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-major-incidents/) — Atlassian (Atlassian docs)

#### Manage Problems and Known Errors

*Phase: Execution*

Problem management reduces recurrence by finding root causes rather than repeatedly closing the same incidents. Start from the default process and adapt it.

- Prioritize problems affecting mission-critical services.
- Follow the stages: detect, investigate, record a known error with a workaround, then resolve and close.
- Link incidents to the problem so impact is visible.
- Publish workarounds to agents, for example in a restricted knowledge space.
- Keep root cause analysis broad and blameless.

**Why it matters.** Atlassian defines a known error as a problem with a documented root cause and workaround, and recommends focusing first on critical services. Linked incidents show true impact.

**Related best practices:** Separate Processes from Workflows; Run Blameless Post-Incident Reviews; Curate Knowledge for Self-Service and AI

**Sources**

- [Best practices for problem management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practises-for-problem-management/) — Atlassian (Atlassian docs)
- [Incident Management and AIOps Guide](https://www.atlassian.com/collections/service/guides/incident-management-aiops) — Atlassian (Atlassian docs)
- [Incidents](https://support.atlassian.com/jira-service-management-cloud/docs/incidents/) — Atlassian (Atlassian docs)

#### Match Change Rigor to Risk

*Phase: Planning*

Not every change deserves the same scrutiny. Atlassian advises understanding your risk tolerance and using incident data to decide where to focus.

- Separate standard, normal and emergency changes.
- Auto-approve proven standard changes with automation.
- Use CAB or approver steps only for higher-risk normal changes.
- Set time limits for reviews and send reviewer reminders.
- Use the change calendar to avoid conflicts between scheduled changes.
- Review trends and expand pre-approvals as confidence grows.

Some change capabilities depend on plan tier.

**Why it matters.** Atlassian recommends matching rigor to risk, using data and pre-approvals to speed low-risk changes without raising failure rates.

**Related best practices:** Automate Aggressively; Separate Processes from Workflows; Implement Reporting Early

**Sources**

- [Best practices for change management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-change-management/) — Atlassian (Atlassian docs)
- [10 IT Change Management Best Practices](https://www.atlassian.com/itsm/change-management/best-practices) — Atlassian (Atlassian docs)
- [ITIL 4 Practice Certifications](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1) — PeopleCert (ITIL)

#### Define Explicit Escalation Paths

*Phase: Planning*

Escalation should be a designed route, not an ad hoc message. Atlassian describes several mechanisms; pick one and apply it consistently.

- Use an escalation field or label feeding a dedicated queue.
- Add an Escalated status, or tier-specific statuses such as Escalated to Tier 2.
- Notify the escalation owner through SLAs or automation.
- Link work items for development teams rather than reassigning the request.
- Document tier ownership in the RACI.

**Why it matters.** Atlassian lists field, status, SLA and automation options for escalation. Choosing one pattern keeps queues, reporting and ownership consistent.

**Related best practices:** Design the Operating Model First; Implement SLAs Carefully; Use Queues, Not Custom Dashboards

**Sources**

- [Best practices for managing escalations](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-escalations/) — Atlassian (Atlassian docs)
- [Best practices for managing queues at scale](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-queues-at-scale/) — Atlassian (Atlassian docs)
- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)

#### Plan On-Call Coverage Deliberately

*Phase: Planning*

Reliable incident response depends on knowing who is reachable. Atlassian offers guidance on structuring on-call teams and schedules.

- Create a separate team for each operational unit.
- Organize schedules by time zone or region for follow-the-sun coverage.
- Use a "No one" participant for periods without required coverage.
- Use overrides for temporary replacements instead of editing the base rotation.
- Connect escalation of serious incidents to the on-call tool so responders are alerted.

**Why it matters.** Atlassian recommends team-per-unit schedules, regional rotations and overrides. This keeps coverage accurate and reduces missed alerts.

**Related best practices:** Design the Operating Model First; Define Major Incident Criteria Early; Define Explicit Escalation Paths

**Sources**

- [Best practices for managing on-call schedules](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-on-call-schedules/) — Atlassian (Atlassian docs)
- [Escalate an incident to Opsgenie](https://support.atlassian.com/jira-service-management-cloud/docs/escalate-an-incident/) — Atlassian (Atlassian docs)
- [How to use modern incident management](https://support.atlassian.com/jira-service-management-cloud/docs/learn-how-to-use-modern-incident-management/) — Atlassian (Atlassian docs)

#### Tune Customer Notifications

*Phase: Execution*

Notifications are part of the customer experience and can create noise or compliance risk if left at defaults.

- Customize templates with clear public-comment wording and a privacy footer.
- Remember customers are notified only when the request has a request type and they are reporter, participant, organization member or approver.
- Enable safe notification settings where sensitive data must not appear in email.
- Review the notification log and suppressed addresses when delivery fails.
- Keep internal and customer messages distinct.

**Why it matters.** Atlassian documents who receives which notification and how to adapt templates and compliance settings. Deliberate configuration avoids confusion and data leakage.

**Related best practices:** Keep Customer Portal Simple; Secure Customer Access and Intake; Standardize Request Types

**Sources**

- [Best practices for configuring your customer notifications](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-configuring-your-customer-notifications/) — Atlassian (Atlassian docs)
- [What notifications do my customers and team receive?](https://support.atlassian.com/jira-service-management-cloud/docs/what-notifications-do-my-customers-and-service-desk-team-receive/) — Atlassian (Atlassian docs)
- [Best practices for serving external customers](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-serving-external-customers/) — Atlassian (Atlassian docs)

#### Secure Customer Access and Intake

*Phase: Execution*

Opening a portal to customers needs deliberate access settings. Atlassian guidance covers who can raise, view and share requests.

- Require accounts on your site rather than open sign-up where practical.
- Use a dedicated intake email domain, filtering automatic sender names.
- Include the reporter and the customer portal access group in issue security levels, or customers cannot see their requests.
- Limit who can add participants, and use organizations for sharing.
- Review customer permissions per project.

**Why it matters.** Atlassian advises restricting sign-up, filtering intake email and aligning security levels with customer groups. This prevents spam and accidental exposure.

**Related best practices:** Use Separate Projects Strategically; Implement Governance from Day One; Tune Customer Notifications

**Sources**

- [How to Manage Access to Jira Service Management Projects and Requests](https://support.atlassian.com/jira/kb/manage-access-jira-service-management-projects-requests/) — Atlassian (Atlassian docs)
- [Best practices for serving external customers](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-serving-external-customers/) — Atlassian (Atlassian docs)
- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)

#### Curate Knowledge for Self-Service and AI

*Phase: Execution*

Knowledge deflects requests only when it is findable and current. Atlassian notes the virtual service agent depends on knowledge base accuracy.

- Link a Confluence space and keep it visible to all logged-in users.
- Write articles in plain text; AI answers do not read images and handle tables poorly.
- Create articles from resolved requests and review them regularly.
- Define intents for frequent problems such as VPN or software access.
- Offer an easy path to a human agent.

**Why it matters.** Atlassian states AI answers rely on knowledge base quality and format. Current, well-structured articles improve deflection.

**Related best practices:** Keep Customer Portal Simple; Manage Problems and Known Errors; Standardize Request Types

**Sources**

- [About the virtual service agent](https://support.atlassian.com/jira-service-management-cloud/docs/about-the-virtual-agent/) — Atlassian (Atlassian docs)
- [Create knowledge for request resolver](https://support.atlassian.com/jira-service-management-cloud/docs/create-knowledge-for-request-resolver/) — Atlassian (Atlassian docs)

#### Control Assets Data Sources and Access

*Phase: Execution*

A trusted asset repository needs controlled inputs and permissions. Atlassian documents imports, schema permissions and cross-schema references.

- Choose an authoritative source per object type and import from it (CSV, JSON, discovery tools) on a schedule.
- Set permissions per schema; restrict schema management to a small group.
- Allow cross-schema references only where needed.
- Build ITAM schemas around lifecycle: status, owner, location and assignment.
- Cleanse data before merging sources.

**Why it matters.** Atlassian provides per-schema permissions and several import paths. Defining sources and access early keeps data trusted.

**Related best practices:** Model Services and CIs in Assets; Implement Governance from Day One; Start with Service Design, Not Request Types

**Sources**

- [Building an object schema for IT Asset Management (ITAM)](https://support.atlassian.com/assets/docs/building-an-object-schema-for-it-assets-management-itam/) — Atlassian (Atlassian docs)
- [Import your data into Assets](https://support.atlassian.com/assets/docs/import-your-data-into-assets/) — Atlassian (Atlassian docs)
- [Allow other schemas to reference objects from a schema](https://support.atlassian.com/assets/docs/allow-other-schemas-to-reference-objects-from-a-schema/) — Atlassian (Atlassian docs)

#### Tune Automation for Performance

*Phase: Monitoring & Controlling*

Aggressive automation needs oversight. Atlassian advises keeping rule load manageable as volume grows.

- Review the automation audit log regularly for slow or failing rules.
- Stagger scheduled rules with CRON expressions to avoid peak load.
- Combine or trim overlapping rules.
- Use workflow post functions when the action belongs to a transition.
- Name rules and assign an owner for each.

**Why it matters.** Atlassian suggests staggering rules, auditing logs and using post functions to improve efficiency. Monitoring prevents automation from degrading the site.

**Related best practices:** Automate Aggressively; Implement Governance from Day One; Use Queues, Not Custom Dashboards

**Sources**

- [How to Optimize Automation in Jira Cloud for Improved Efficiency](https://support.atlassian.com/jira/kb/how-to-optimize-automation-in-jira-cloud-for-improved-efficiency/) — Atlassian (Atlassian docs)
- [Best practices for automatically prioritizing requests](https://support.atlassian.com/jira-service-management-cloud/docs/automatically-prioritize-incident-requests/) — Atlassian (Atlassian docs)
- [Best practices for change management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-change-management/) — Atlassian (Atlassian docs)

### Solution-level sources

- [Best practices for IT teams using Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-jira-service-management/) — Atlassian (Atlassian docs)
- [Jira Service Management Cloud documentation](https://support.atlassian.com/jira-service-management-cloud/resources/) — Atlassian (Atlassian docs)
- [ITIL 4 Management Practices 2023](https://www.peoplecert.org/news-and-announcements/2023/itil-4-management-practices-2023) — PeopleCert (ITIL)
- [ISO/IEC 20000-1:2018 - Information technology — Service management — Part 1: Service management system requirements](https://www.iso.org/standard/70636.html) — ISO (ISO)

### Marketplace apps

The most installed Atlassian Marketplace apps for Jira Service Management (listing data from the [Atlassian Marketplace](https://marketplace.atlassian.com), fetched 2026-12-04). App names and logos belong to their vendors.

#### Microsoft 365 for Jira & JSM (Teams & Outlook Integration)

yasoon - Microsoft 365 for Jira · 5,270 installs

Connect Microsoft Teams and Outlook with Jira and Jira Service Management — bringing chats, emails, and meetings directly into your work items and requests. A seamless integration that keeps communication connected to the work.

[Marketplace](https://marketplace.atlassian.com/apps/1213138/microsoft-365-for-jira-jsm-teams-outlook-integration) · [Vendor website](https://www.yasoon.com/) · [Documentation](https://support.yasoon.com/M365FJ/) · [Support](https://yasoon.atlassian.net/servicedesk/customer/portal/3)

#### Extension for Jira Service Management

Deviniti · 5,231 installs

Extension for Jira Service Management improves the Customer Portal with dynamic forms, bundled fields, and extra request details. It reduces clutter, ensures accurate data collection, and helps agents resolve issues faster.

[Marketplace](https://marketplace.atlassian.com/apps/1212161/extension-for-jira-service-management) · [Vendor website](https://deviniti.com/) · [Documentation](https://deviniti.com/support/addon/cloud/extension/latest/about) · [Support](https://deviniti.com/support/)

#### Statuspage for Jira Service Management

Atlassian · 3,917 installs

Downtime can result in your support team getting flooded by repetitive support tickets asking why your website or app is down. Prevent these unnecessary support tickets by surfacing relevant status information before your customers create a ticket.

[Marketplace](https://marketplace.atlassian.com/apps/1216079/statuspage-for-jira-service-management) · [Vendor website](https://www.atlassian.com/) · [Documentation](https://support.atlassian.com/statuspage/docs/set-up-a-jira-service-management-integration/) · [Support](https://support.atlassian.com/statuspage/)

#### My Requests Extension for Jira Service Management

Deviniti · 1,502 installs

My Requests Extension for Jira Service Management gives you control over the Requests page with configurable fields, saved filters, user scopes, export options, and "View as" functionality. It enhances visibility, usability, and access for end users.

[Marketplace](https://marketplace.atlassian.com/apps/1219647/my-requests-extension-for-jira-service-management) · [Vendor website](https://deviniti.com/) · [Documentation](https://deviniti.com/support/addon/cloud/my-requests/latest/about) · [Support](https://deviniti.com/support/)

#### Advanced Portal Reports for Jira Service Management

Nemetschek Bulgaria · 1,394 installs

Advanced Portal Reports brings request visibility, reporting, and prioritization directly into the Jira Service Management portal, without extra Jira licenses or agent overhead.

[Marketplace](https://marketplace.atlassian.com/apps/1219230/advanced-portal-reports-for-jira-service-management) · [Vendor website](https://tools4teams.nemetschek.bg/marketplace-apps/advanced-portal-report) · [Documentation](https://tools4teams.atlassian.net/wiki/spaces/APRFJSM/overview?homepageId=1507721357) · [Support](https://tools4teams.atlassian.net/servicedesk/customer/portal/1)

#### Chat for Jira Service Management

Appfire · 1,130 installs

Faster request resolution and higher customer satisfaction through live chat widgets on your Jira Service Management customer portal or on any website. Full integration with request queues and issue views. No external 3rd party software required.

[Marketplace](https://marketplace.atlassian.com/apps/1218891/chat-for-jira-service-management) · [Vendor website](https://appfire.com/) · [Documentation](https://support.appfire.com/space/CHAT/57212929/Get+started) · [Support](https://appf.re/support)

#### Actions for Jira Service Management

Deviniti · 1,039 installs

Add self-service actions to the Customer Portal. Enforce required fields at transitions, capture decisions on tickets, allow drafts and safe post-submit edits, show Request Progress, and keep sensitive fields scoped—no scripts or automation needed.

[Marketplace](https://marketplace.atlassian.com/apps/1213697/actions-for-jira-service-management) · [Vendor website](https://deviniti.com/) · [Documentation](https://deviniti.com/support/addon/cloud/actions/latest/about/) · [Support](https://deviniti.atlassian.net/servicedesk/customer/portal/1/group/-1)

#### Theme Extension for Jira Service Management

Deviniti · 803 installs

Theme Extension offers extra color themes and design options for Jira Service Management. It enables matching the Customer Portal's look to the company's brand image. Adjustable templates help build an accessible Help Center without technical skills.

[Marketplace](https://marketplace.atlassian.com/apps/1220300/theme-extension-for-jira-service-management) · [Vendor website](https://deviniti.com/) · [Documentation](https://deviniti.com/support/addon/cloud/theme-extension/latest/about/) · [Support](https://deviniti.com/support/)

<!-- research:end -->
