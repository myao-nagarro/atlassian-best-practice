# Statuspage Best Practices

*Incident communication tool that keeps users informed in real time during service incidents*

- **Launched:** 2013 (founded; acquired by Atlassian July 2016) ([source](https://www.atlassian.com/blog/statuspage/atlassian-acquires-statuspage))
- **Adoption:** Atlassian states 'Trusted by thousands of companies' (product page, 2026); no exact figure published ([source](https://www.atlassian.com/software/statuspage))

## Introduction

Statuspage is Atlassian's tool for telling customers and staff about outages and planned maintenance through a hosted status page, subscriber notifications and an API. It does not monitor services itself. A successful adoption gives you a page that reflects your real components, a rehearsed incident workflow with templates, and a clear owner for every update.

---

## Initiation

### Choose The Right Page Type

*Phase: Initiation*

Decide who needs to see status before you build anything, because the page type controls who can view the page and subscribe.

- Use a public page for anyone with an internet connection, such as external customers.
- Use a private page when only people who can log in should see status, for example employees.
- Use an audience-specific page to limit viewing and subscriptions to pre-specified users and groups, such as single-tenant customers or clusters.
- Remember that audience-specific pages need a unique username and password per user.
- Check plan requirements for the page type before committing.

**Why it matters.** Page type is a structural choice that determines authentication and subscription behaviour, so settling it early avoids rebuilding the page later.

**Related best practices:** Secure Private And Audience Pages

**Sources**

- [What is Statuspage?](https://support.atlassian.com/statuspage/docs/what-is-statuspage/) — Atlassian (Atlassian docs)
- [What are audience-specific pages?](https://support.atlassian.com/statuspage/docs/what-are-audience-specific-pages/) — Atlassian (Atlassian docs)

### Introduce Statuspage To Your Team

*Phase: Initiation*

Incident response involves many roles, from DevOps to Customer Support, so announce the tool before the first incident.

- Send an introduction email using Atlassian's template, adding why and how you are adopting it.
- Position Statuspage as the single source of truth for incident communication.
- Ask all staff to visit the page, click Subscribe and confirm the subscription.
- Tell the incident response team to accept their invite and read the Getting Started guide.
- Give people a reply address for access problems.

**Why it matters.** Atlassian frames the tool as a way to let teams focus on fixing problems instead of coordinating across many channels, which only works if everyone knows it exists.

**Related best practices:** Work Through The Launch Checklist

**Sources**

- [Introduce Statuspage to your team](https://support.atlassian.com/statuspage/docs/introduce-statuspage-to-your-team/) — Atlassian (Atlassian docs)

### Work Through The Launch Checklist

*Phase: Initiation*

Atlassian says most customers can launch a basic page in under 30 minutes, but the checklist covers more than components.

- Create components with clear names and descriptions.
- Brand the page and set up a custom domain.
- Delete test incidents created during evaluation so customers are not confused by events that never happened.
- Assign a page owner, give the right people management access and write an incident response plan.
- Set up subscribers, then announce the page by email, in your app, footer or help center.

**Why it matters.** The checklist ensures the page is credible and staffed on day one rather than discovered to be incomplete during a real outage.

**Related best practices:** Model Components Users Depend On; Prepare Incident Templates In Advance

**Sources**

- [Launch your status page](https://support.atlassian.com/statuspage/docs/launch-your-status-page/) — Atlassian (Atlassian docs)
---

## Planning

### Model Components Users Depend On

*Phase: Planning*

Components are the parts of your service that users rely on, so design them around the user's view rather than your internal architecture.

- Ask which product areas users depend on most, and include features with past outages or performance problems.
- Use component groups for a second level of hierarchy.
- Add short descriptions to complex components; they show on hover.
- Pick from the five statuses: Operational, Partial outage, Degraded performance, Major outage, Under maintenance.
- Consider third-party components, which update when the provider's page changes and can be overridden.

**Why it matters.** Incidents and subscriptions are tied to components, so a clear component list determines how precise your updates and notifications can be.

**Related best practices:** Control Who Gets Notified

**Sources**

- [Show service status with components](https://support.atlassian.com/statuspage/docs/show-service-status-with-components/) — Atlassian (Atlassian docs)

### Prepare Incident Templates In Advance

*Phase: Planning*

Writing wording during an outage costs time, so prepare templates for the incidents you expect.

- Create templates under Incidents > Templates; each has a name and a message.
- Base them on incidents you see often, such as a recurring email provider outage.
- Apply a template from Create incident using Apply template, then adjust the details.
- Write the first message to acknowledge the problem, summarize known impact and promise further updates.
- Review templates after real incidents and refine them.

**Why it matters.** Atlassian recommends templates so common scenarios are fast to publish and communication stays consistent.

**Related best practices:** Communicate Early, Often And Precisely

**Sources**

- [Create an incident template](https://support.atlassian.com/statuspage/docs/create-an-incident-template/) — Atlassian (Atlassian docs)
- [Incident communication tips](https://support.atlassian.com/statuspage/docs/incident-communication-tips/) — Atlassian (Atlassian docs)

### Assign Role-Based Page Permissions

*Phase: Planning*

Give people only the Statuspage permissions their job needs, where your plan supports role-based access control.

- Confirm the page is on a Business, Corporate, Enterprise or Audience Specific plan.
- Use the three per-page roles: Manage incidents, Manage maintenances and Configure page.
- Remember that a user with page access but no roles is read-only.
- Assign roles through avatar > Users > Edit permissions.
- Note that users invited via admin.atlassian.com receive all page and role permissions by default.

**Why it matters.** Separating who can post incidents from who can change page configuration reduces the chance of accidental changes during an incident.

**Related best practices:** Work Through The Launch Checklist

**Sources**

- [Set up role based access control](https://support.atlassian.com/statuspage/docs/set-up-role-based-access-control/) — Atlassian (Atlassian docs)

### Use A Hybrid Automation Approach

*Phase: Planning*

Statuspage is a communication tool, not a monitoring tool, and Atlassian states it never recommends fully automating the page.

- Keep incident messaging manual so a person adds context.
- Automate selectively, for example component updates from monitors or publishing after an alert is acknowledged.
- Choose supported integrations: Opsgenie, PagerDuty, VictorOps and xMatters can create incidents and update components.
- Prefer an integration or the Manage API over email automation, which is less reliable.
- Use third-party components for providers you depend on.

**Why it matters.** Full automation can cause false positives and negatives, missing context and repeated flapping notifications.

**Related best practices:** Protect And Audit API Keys

**Sources**

- [Know when to automate your status page](https://support.atlassian.com/statuspage/docs/know-when-to-automate-your-status-page/) — Atlassian (Atlassian docs)

### Secure Private And Audience Pages

*Phase: Planning*

If the page is not public, decide how viewers authenticate before inviting them.

- Use SAML single sign-on for private pages, which Atlassian documents as a way to require login through your identity provider.
- Consider IP allowlisting as an alternative; it is available for private pages on the Growth plan and higher.
- Note that allowlisted viewers cannot use the API to get page information from other IP addresses.
- Enter allowed IPs comma-separated; subnet slash notation is supported.
- Remember audience-specific pages require unique credentials per user.

**Why it matters.** Private status pages often describe internal or customer-specific impact, so access method is a security decision, not only a convenience.

**Related best practices:** Choose The Right Page Type

**Sources**

- [Set up IP allowlisting authentication](https://support.atlassian.com/statuspage/docs/set-up-ip-allowlisting-authentication/) — Atlassian (Atlassian docs)
- [Require SAML for private pages](https://support.atlassian.com/statuspage/docs/require-saml-for-private-pages/) — Atlassian (Atlassian docs)
---

## Execution

### Communicate Early, Often And Precisely

*Phase: Execution*

Atlassian's incident communication tips set the tone for every update you publish.

- Acknowledge the problem quickly, summarize known impact and promise further updates.
- Address security or data-loss concerns if you can.
- Post updates roughly every 30 minutes, or at the pace the situation needs, until resolved.
- Use plain, honest language about what happened and who is affected.
- Keep email, social and status page messages aligned, and own the problem even if another provider caused it.

**Why it matters.** Regular, consistent updates keep customers informed and reduce uncertainty while the cause is still being investigated.

**Related best practices:** Follow The Four Incident Statuses; Prepare Incident Templates In Advance

**Sources**

- [Incident communication tips](https://support.atlassian.com/statuspage/docs/incident-communication-tips/) — Atlassian (Atlassian docs)

### Follow The Four Incident Statuses

*Phase: Execution*

Create an incident when you need to communicate downtime, and move it through the defined statuses as the situation changes.

- Name the incident after the overall issue, for example DB connectivity issues.
- Use Investigating when symptoms are seen and the cause is unknown.
- Use Identified once the root cause is found and a fix is in progress, then Monitoring once a fix is applied.
- Mark Resolved when the root cause is eliminated.
- Select affected components so component status and incident updates stay in sync.

**Why it matters.** Consistent status meanings tell subscribers how far along the response is, and linked components keep the page accurate.

**Related best practices:** Control Who Gets Notified; Communicate Early, Often And Precisely

**Sources**

- [Create an incident](https://support.atlassian.com/statuspage/docs/create-an-incident/) — Atlassian (Atlassian docs)

### Control Who Gets Notified

*Phase: Execution*

Know which events trigger which channel so you do not over-notify or silently skip someone.

- Remember that only incidents notify subscribers; a component status change on its own does not email anyone.
- Email is sent for every incident, maintenance and postmortem event.
- SMS is limited: realtime incident created or resolved, and scheduled events created, in progress or resolved.
- Webhook and Slack subscribers are triggered by every event, including component changes.
- Use the notify choice on each incident or maintenance, which takes precedence over the table.

**Why it matters.** The documented trigger table shows channels behave differently, so deliberate choices prevent surprises for subscribers.

**Related best practices:** Model Components Users Depend On

**Sources**

- [Notification event triggers](https://support.atlassian.com/statuspage/docs/notification-event-triggers/) — Atlassian (Atlassian docs)
- [Add and manage end user subscriptions](https://support.atlassian.com/statuspage/docs/add-and-manage-end-user-subscriptions/) — Atlassian (Atlassian docs)

### Schedule Maintenance With Automation

*Phase: Execution*

Use scheduled maintenance to warn customers about planned downtime instead of posting ad hoc incidents.

- Set the start time, duration (which can span days) and affected components.
- Notify subscribers when the maintenance is created if you want early warning; email and SMS subscribers get a reminder 60 minutes before start.
- Let the status move automatically to in progress and completed, with optional notifications.
- Optionally set components to Under maintenance at the start and back to Operational at the end.
- Remember completed maintenances cannot be reopened.

**Why it matters.** Automatic transitions and reminders keep the page accurate without someone updating it at the exact start and end times.

**Related best practices:** Control Who Gets Notified

**Sources**

- [Schedule maintenance](https://support.atlassian.com/statuspage/docs/schedule-maintenance/) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Publish System Metrics Reliably

*Phase: Monitoring & Controlling*

System metrics show real performance data such as uptime or response time alongside incidents.

- Send data via the Metrics API or add metrics from Pingdom, New Relic or Datadog.
- Submit at least one data point every 5 minutes.
- Expect points to snap to 30-second intervals; if several land close together, only the last is stored.
- Backfill missing data up to 28 days in the past.
- On audience-specific pages, control which users and groups see each metric.

**Why it matters.** Atlassian presents metric transparency as a way to build customer trust and reduce inbound support requests, but gaps appear if data arrives late.

**Related best practices:** Review Subscriber Health Regularly

**Sources**

- [What are system metrics?](https://support.atlassian.com/statuspage/docs/what-are-system-metrics/) — Atlassian (Atlassian docs)

### Review Subscriber Health Regularly

*Phase: Monitoring & Controlling*

A status page only helps if notifications reach the right people, so check the subscriber base periodically.

- Review quarantined subscribers, whose emails failed with a permanent delivery error.
- Check SMS supported countries before relying on text messages.
- Export subscribers in JSON or CSV for audit or backup.
- Use page analytics and subscriber counts to see how the page is performing.
- Enable component subscriptions (Business plan or higher) so people only get the incidents they care about.

**Why it matters.** Delivery failures and unmanaged subscriptions quietly reduce the value of incident notifications.

**Related best practices:** Control Who Gets Notified

**Sources**

- [Add and manage end user subscriptions](https://support.atlassian.com/statuspage/docs/add-and-manage-end-user-subscriptions/) — Atlassian (Atlassian docs)
- [Create an incident](https://support.atlassian.com/statuspage/docs/create-an-incident/) — Atlassian (Atlassian docs)

### Protect And Audit API Keys

*Phase: Monitoring & Controlling*

Integrations use the Manage API, whose keys carry full read and write power, so treat them as secrets.

- Keep keys server-side and out of client code; a leaked key can make any API call on the page.
- Remember there is no read-only key and no account-wide key.
- Use a server-side proxy for private or trial pages, since CORS is not allowed there.
- Plan for the Manage API limit of 60 requests per minute.
- Note that keys remain active after the creating user loses access, so review them when staff leave.

**Why it matters.** Keys outlive the people who created them and cannot be scoped, so periodic review is the only control available.

**Related best practices:** Use A Hybrid Automation Approach

**Sources**

- [What are the different APIs under Statuspage?](https://support.atlassian.com/statuspage/docs/what-are-the-different-apis-under-statuspage/) — Atlassian (Atlassian docs)
---

## Closure

### Publish Postmortems After Major Incidents

*Phase: Closure*

Close out significant incidents with a postmortem so customers see what went wrong and what changes.

- Write it from the Incidents tab using Write postmortem; it is only available after the incident is resolved.
- Include an apology, a demonstration that you understand what happened, and your remediation plan.
- Decide based on product importance and severity; postmortems are especially worthwhile for major outages.
- Use the autosaved draft to review before clicking Publish.
- Use GitHub Flavored Markdown and custom CSS if you want to adjust styling.

**Why it matters.** Atlassian recommends these three elements to rebuild trust and show that lessons lead to concrete fixes.

**Related best practices:** Follow The Four Incident Statuses

**Sources**

- [Create a postmortem](https://support.atlassian.com/statuspage/docs/create-a-postmortem/) — Atlassian (Atlassian docs)

### Retire Pages And Clean Up Safely

*Phase: Closure*

When a page is no longer needed, remove it deliberately because deletion is permanent.

- Cancel the page's subscription first.
- Delete from Your page > Delete page and confirm; deletion completes within 60 days and the page is suspended meanwhile.
- Expect product admins to be emailed at the request and again 24 hours and 1 hour before processing.
- Cancel the request within the 60 days if it was a mistake.
- Use backfill when keeping a page, since backfilled past incidents do not notify subscribers.

**Why it matters.** The documentation calls page deletion irrecoverable, so the suspension window and notices are the safety net.

**Related best practices:** Work Through The Launch Checklist

**Sources**

- [Delete a page or organization](https://support.atlassian.com/statuspage/docs/delete-a-page-or-organization/) — Atlassian (Atlassian docs)
- [Backfill an incident](https://support.atlassian.com/statuspage/docs/backfill-an-incident/) — Atlassian (Atlassian docs)
---

## Sources

- [What is Statuspage?](https://support.atlassian.com/statuspage/docs/what-is-statuspage/) — Atlassian (Atlassian docs)
- [Read the Statuspage user guide](https://support.atlassian.com/statuspage/docs/read-the-statuspage-user-guide/) — Atlassian (Atlassian docs)
- [Create, manage, and communicate incidents](https://support.atlassian.com/statuspage/docs/create-manage-and-communicate-incidents/) — Atlassian (Atlassian docs)
- [Statuspage product overview](https://www.atlassian.com/software/statuspage) — Atlassian (Atlassian docs)
