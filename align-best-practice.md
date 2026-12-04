# Jira Align Best Practices

*Enterprise execution layer linking strategy to team work for scaled agile organizations*

- **Launched:** Atlassian closed its acquisition of AgileCraft in early April 2019 and announced the rebrand as Jira Align at Atlassian Summit 2019 ([source](https://www.sec.gov/Archives/edgar/data/1650372/000165037219000008/teamq32019shareholderlet.htm))
- **Adoption:** Atlassian publishes no Jira Align customer or user count; its product page lists named customers only ([source](https://www.atlassian.com/software/jira/align))

## Introduction

Jira Align is Atlassian's enterprise planning and delivery tool for scaled agile organizations. It links strategy, portfolio and program planning to the work teams track in Jira, and supports frameworks such as SAFe. A successful adoption has a stable Jira connection, clear roles, a regular PI planning rhythm, and program reporting that leaders use to decide what to commit to next.

---

## Initiation

### Plan Roles and Authorization Early

*Phase: Initiation*

Jira Align manages permissions inside the product, so decide who can do what before you invite users.

- Remember that SSO with a directory such as Active Directory covers authentication only.
- Create users and assign roles inside Jira Align; permissions cannot come from directory groups.
- Design a small set of roles around real jobs (portfolio, program, team lead) instead of one role per person.
- Note that the System, Super Admin and Team Member roles cannot be deleted; other unused roles can be removed.
- Deleting a role moves its users to the default role, so check assignments first.
- Require the Manage Roles permission only for the few people who administer roles.

**Why it matters.** Atlassian's support articles state that authorization and auditing live only in Jira Align, so role design is a manual admin task that is easier to settle before rollout.

**Related best practices:** Control Who Starts and Closes PIs

**Sources**

- [Can user/group/role management be offloaded to an external Active Directory?](https://support.atlassian.com/jira-align/kb/in-jira-align-can-the-user-group-role-management-be-offloaded-to-an-external-active-directory/) — Atlassian (Atlassian docs)
- [How to remove the out-of-the-box Jira Align user roles](https://support.atlassian.com/jira-align/kb/how-to-remove-the-out-of-the-box-jira-align-user-roles/) — Atlassian (Atlassian docs)

### Connect Jira With a Service Account

*Phase: Initiation*

The Jira connector carries all sync traffic, so give it its own least-privilege identity.

- Create a service account in Atlassian Administration and give it the Jira app with the User role.
- Add it to a dedicated group and manage its permissions through that group for easier audits and offboarding.
- Create an API token with an expiry date (maximum 365 days) and only the scopes the connector needs, and note the renewal date.
- Avoid site-admin or organization-admin roles for this account.
- In Jira Align, create the connector with the API service account token authentication type and the api.atlassian.com URL built from your Cloud ID.
- Create one connector per Jira site.

**Why it matters.** Atlassian documents this setup, notes that OAuth 1.0a is not supported for Jira Align, and recommends minimum permissions.

**Related best practices:** Map Jira Statuses to Align States

**Sources**

- [Configuring Jira connector credentials using a Jira Cloud API service account](https://support.atlassian.com/jira-align/kb/configuring-jira-connector-credentials-using-jira-cloud-api-service-account/) — Atlassian (Atlassian docs)

### Start OKRs Where You Are

*Phase: Initiation*

Objectives and key results give Jira Align a link between strategy and work, but you do not need every level in place first.

- Write objectives as qualitative statements and key results as quantitative measures.
- Limit the number of objectives and attach two or three key results to each.
- Pair key results so that pushing one cannot quietly damage quality.
- Prefer alignment and transparency over slow top-down cascading.
- Use the Program Increment as the usual timeline for program and team OKRs, with longer timeframes higher up.
- At portfolio level, tie strategic themes and investment objectives to OKRs on portfolio epics.

**Why it matters.** Atlassian's guidance says value starts at any level and that cascading from the top is slow and reduces team autonomy.

**Related best practices:** Prepare Virtual PI Planning Thoroughly

**Sources**

- [OKRs in a scaled agile transformation](https://www.atlassian.com/blog/jira-align/scaled-agile-okrs) — Atlassian (Atlassian blog)
---

## Planning

### Prepare Virtual PI Planning Thoroughly

*Phase: Planning*

Atlassian's own virtual PI planning experience shows that preparation decides whether the event works.

- Keep presentation blocks to 20 minutes or less, with several breaks each day.
- Stagger sessions across time zones and expect the event to run longer than two days.
- Publish pre-reads such as the executive briefing, product vision and architecture briefings in Confluence with comments enabled.
- Write a playbook with the agenda, working agreements, team lead contacts and communication channels.
- Rehearse facilitation and presenter hand-offs with experienced scrum masters.
- Use the planning tool as the shared record: strategy view, team backlog and sprint view, risk report, action items and program board.

**Why it matters.** The goal is a planned increment with clear team objectives, and Atlassian reports that screen-based events need shorter, better-structured sessions.

**Related best practices:** Review Risks With ROAM; Start OKRs Where You Are

**Sources**

- [Four best practices for a successful virtual PI planning event](https://www.atlassian.com/blog/jira-align/virtual-pi-planning) — Atlassian (Atlassian blog)

### Map Jira Statuses to Align States

*Phase: Planning*

Agree on how Jira workflow statuses translate before syncing at scale.

- Use Jira Align states when the Jira workflow has six or fewer statuses; the six states are system-defined.
- Use process steps when you need more than six or want names that match Jira statuses exactly.
- Remember that company-managed projects share mappings at the connector level.
- Remember that team-managed projects need mappings per project.
- Pull Jira statuses into Align through the Resync Configuration data pull before mapping.
- Review the audit log, which records every create, update and delete of a mapping.

**Why it matters.** The mapping article describes the options and scopes, and choosing them up front avoids rework once many projects are connected.

**Related best practices:** Connect Jira With a Service Account; Configure Task and Story Sync Deliberately

**Sources**

- [Mapping states, process steps, and statuses between Align and Jira via API](https://support.atlassian.com/jira-align/kb/mapping-states-process-steps-and-statuses-between-align-and-jira-via-api/) — Atlassian (Atlassian docs)

### Configure Task and Story Sync Deliberately

*Phase: Planning*

Sync direction and issue type IDs are the usual reasons work items fail to appear on one side.

- Map Jira Sub-Tasks to Jira Align Tasks, which is the usual and recommended setup.
- Set the Task issue type numeric ID and name correctly in Jira Setup.
- Never reuse the same numeric ID in both the Task issue type and a Custom Issue Types entry.
- Set Allow task sync and Allow story sync from Jira Align to Jira to Bidirectional when you want changes to flow back.
- Remember that new and updated tasks from Jira always sync to Jira Align.
- To sync Jira Tasks too, map them to Stories of Type Task under Custom Issue Types.

**Why it matters.** Atlassian lists these settings as the causes of tasks not synchronising, so setting them correctly during planning saves later troubleshooting.

**Related best practices:** Map Jira Statuses to Align States; Decide How Backlog Rank Syncs

**Sources**

- [Tasks are not synchronising between Jira Align and Jira when using the Jira Connector](https://support.atlassian.com/jira-align/kb/tasks-are-not-synchronising-between-jira-align-and-jira-when-using-the-jira-connector/) — Atlassian (Atlassian docs)

### Decide How Backlog Rank Syncs

*Phase: Planning*

Jira Align and Jira Software rank Feature (Jira Epic) backlogs independently, so pick one place for ranking decisions.

- Keep a single global Rank field in Jira, not assigned to specific projects.
- Enter the Rank field ID as a number only, without the customfield_ prefix.
- Set the rank sync option to Bidirectional in Jira Setup.
- Open the Feature backlog scoped to the Program with no PIs selected, then use Pull Rank to bring Jira's rank in or push Align's rank out.
- Grant the Rank Items in External tools permission to roles that pull ranks.

**Why it matters.** The rank sync is a manual, program-level action, so teams need an agreed owner of priority order.

**Related best practices:** Configure Task and Story Sync Deliberately

**Sources**

- [How to sync backlog rank for Features (Jira Epics) between Jira Align and Jira Software](https://support.atlassian.com/jira-align/kb/how-to-sync-backlog-rank-for-features-jira-epics-between-jira-align-and-jira-software/) — Atlassian (Atlassian docs)

### Log Dependencies As Team Agreements

*Phase: Planning*

Surface dependencies before the plan is committed, then record them where everyone can see them.

- Identify dependencies early with a work breakdown structure, network diagram or Gantt chart.
- Log each one as an agreement between the parties involved.
- Cover every combination: phase to phase, agile team to non-agile stage, program to project, and project to external entity.
- Review dependencies together across programs rather than one team at a time.
- Visualize them on the program board and filter by epic, feature or capability.

**Why it matters.** Atlassian's guidance for blended organizations treats dependencies as shared commitments, not private notes.

**Related best practices:** Use the Program Board As Radiator

**Sources**

- [Waterfall-ish playbook: One solution for blended orgs](https://www.atlassian.com/blog/jira-align/one-solution-for-agile-and-traditional-projects) — Atlassian (Atlassian blog)
- [4 tools for agile program management](https://www.atlassian.com/blog/jira-align/tools-for-agile-program-management) — Atlassian (Atlassian blog)
---

## Execution

### Review Risks With ROAM

*Phase: Execution*

Treat risks as tracked program artifacts, not side notes from the planning event.

- Have the release train engineer and scrum masters review each risk.
- Mark each one resolved, owned, accepted or mitigated (ROAM).
- Track status and owners in one place using the risk report.
- Capture actions during the event, assign owners, and review them across teams in real time.
- Keep reviewing risks and dependencies during the increment, not only at planning.

**Why it matters.** Atlassian describes a single shared view of risks and actions as what replaces the physical planning wall in virtual events.

**Related best practices:** Prepare Virtual PI Planning Thoroughly; Use the Program Board As Radiator

**Sources**

- [Four best practices for a successful virtual PI planning event](https://www.atlassian.com/blog/jira-align/virtual-pi-planning) — Atlassian (Atlassian blog)
- [4 tools for agile program management](https://www.atlassian.com/blog/jira-align/tools-for-agile-program-management) — Atlassian (Atlassian blog)

### Use the Program Board As Radiator

*Phase: Execution*

The program board is most useful as a live view during the increment, not only a planning artifact.

- Break features, dependencies and objectives out by sprint across the PI.
- Color-code progress so finished work, risks and problem areas stand out.
- Watch plan changes as they happen instead of waiting for periodic reviews.
- Drill down from a feature to its stories, risks and dependencies to clear blockers early.
- Use the Program Room to compare progress against PI commitments and check team velocity for uneven loading.

**Why it matters.** Atlassian positions the board and Program Room as the real-time information radiator for the current plan.

**Related best practices:** Log Dependencies As Team Agreements; Check Predictability Before Committing

**Sources**

- [4 tools for agile program management](https://www.atlassian.com/blog/jira-align/tools-for-agile-program-management) — Atlassian (Atlassian blog)
- [Jira Align for Program Management](https://www.atlassian.com/software/jira-align/program-manager) — Atlassian (Atlassian docs)

### Force Targeted Syncs With JQL

*Phase: Execution*

When data looks stale, run a scoped sync instead of waiting or resyncing everything.

- Open Jira Settings, then Jira Integration, and select the project to sync.
- Enter a JQL query in the Jira Search Query field, for example only Epics and Stories updated since a given date.
- Select boards and set the sprint option to Yes if you need sprint data.
- Click Run and refresh until the Run button returns.
- Expect a broad query on a large project to take several hours.

**Why it matters.** Atlassian documents this as the way to force a sync, and its runtime grows with query scope, so narrow queries are practical.

**Related best practices:** Configure Task and Story Sync Deliberately

**Sources**

- [How to force the sync of Jira data into Jira Align](https://support.atlassian.com/jira-align/kb/how-to-force-the-sync-of-jira-data-into-jira-align/) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Check Predictability Before Committing

*Phase: Monitoring & Controlling*

Use delivery history to size the next commitment instead of relying on optimism.

- Review historical data in program reporting before committing to future PI scope.
- Compare progress against PI commitments and check how current trends affect them.
- Track release progress with burnup and burndown charts.
- Link delivered work to objectives and measure progress toward them.
- Use forecasting and simulation to test decisions and risk impact before agreeing scope.

**Why it matters.** Atlassian describes these reports as the basis for forecasting predictability and informing PI commitments.

**Related best practices:** Use the Program Board As Radiator; Watch Stage Versus Task Progress Gaps

**Sources**

- [4 tools for agile program management](https://www.atlassian.com/blog/jira-align/tools-for-agile-program-management) — Atlassian (Atlassian blog)
- [Jira Align for Program Management](https://www.atlassian.com/software/jira-align/program-manager) — Atlassian (Atlassian docs)

### Watch Stage Versus Task Progress Gaps

*Phase: Monitoring & Controlling*

Roll-up progress can hide too much work in flight, so compare levels of the hierarchy.

- Break each strategy into themes, epics or projects, stages, features and stories.
- Compare each stage's completion with its underlying task progress.
- Treat a large gap as a prioritization warning that effort is spread across too many features.
- Finish current features before starting new stories.
- Measure quarterly completion as completed planned effort divided by total planned effort.
- Review budgets against allocated funding each quarter in the portfolio room.

**Why it matters.** Atlassian's guidance for mixed agile and traditional work uses this comparison to expose over-commitment early.

**Related best practices:** Check Predictability Before Committing

**Sources**

- [Waterfall-ish playbook: One solution for blended orgs](https://www.atlassian.com/blog/jira-align/one-solution-for-agile-and-traditional-projects) — Atlassian (Atlassian blog)
---

## Closure

### Control Who Starts and Closes PIs

*Phase: Closure*

Closing a Program Increment is a permissioned action, so decide who owns it.

- Start a PI from Planning status and close it from In Progress using the button in the Program Room.
- Grant the Save toggle under Program Increments in the Portfolio and Program sections of a role only to PI owners.
- Check the Add, Delete and Save toggles if the two sections seem to disagree.
- Archive a finished PI from its details page; archived PIs are hidden from the Program Room.
- Enable the Program Increment Cleanup Report toggle for Team Leads if they need it; it is off by default.

**Why it matters.** Atlassian's support articles show the button disappears without permission, which otherwise blocks close-out at the end of a PI.

**Related best practices:** Capture Inspect and Adapt Actions; Plan Roles and Authorization Early

**Sources**

- [How to Start or Close a Program Increment in the Program Room](https://support.atlassian.com/jira-align/kb/how-to-start-or-close-a-program-increment-in-the-program-room-jira-align/) — Atlassian (Atlassian docs)
- [How to view the Program Increment Cleanup Report for a user in the Team Leads role](https://support.atlassian.com/jira-align/kb/how-to-view-the-jira-align-program-increment-cleanup-report-for-a-user-in-the-team-leads-role/) — Atlassian (Atlassian docs)

### Capture Inspect and Adapt Actions

*Phase: Closure*

A retrospective only helps if its outcomes reach the next backlog.

- Collect candid team input on confidence in achieving specific objectives, and ask for improvement ideas.
- Rank sprint effectiveness in the retrospective summaries.
- Assign each follow-up action to an owner and drive it to resolution.
- Record outcomes and push resulting actions into the backlog.
- Use a shared definition of done as the baseline for checking quality and feature objectives.

**Why it matters.** Atlassian describes recording retrospectives and inspect and adapt sessions so that their results become actionable backlog items.

**Related best practices:** Control Who Starts and Closes PIs

**Sources**

- [4 tools for agile program management](https://www.atlassian.com/blog/jira-align/tools-for-agile-program-management) — Atlassian (Atlassian blog)

### Move Stories From Retired Programs

*Phase: Closure*

When a program is decommissioned, move its stories to Jira deliberately instead of leaving them behind.

- Map the Jira Align program to the destination Jira project under Manage Projects.
- Set Allow story sync from Jira Align to Jira to Yes.
- Use Multi-Select on the Story Grid to make a harmless bulk edit that triggers the sync.
- Alternatively export the Story Grid and use Jira's External System Import for a permanent move.
- Use the Jira Align API only if you can afford the authentication, mapping and error handling work.

**Why it matters.** Atlassian lists these as the three supported methods and recommends the connector for bulk sync.

**Related best practices:** Configure Task and Story Sync Deliberately

**Sources**

- [Jira Align: Bulk move unintegrated stories to Jira](https://support.atlassian.com/jira-align/kb/jira-align-bulk-move-unintegrated-stories-to-jira/) — Atlassian (Atlassian docs)
---

## Sources

- [Jira Align product overview](https://www.atlassian.com/software/jira/align) — Atlassian (Atlassian docs)
- [Jira Align support](https://support.atlassian.com/jira-align/) — Atlassian (Atlassian docs)
- [4 tools for agile program management](https://www.atlassian.com/blog/jira-align/tools-for-agile-program-management) — Atlassian (Atlassian blog)
- [Jira Align for Program Management](https://www.atlassian.com/software/jira-align/program-manager) — Atlassian (Atlassian docs)
