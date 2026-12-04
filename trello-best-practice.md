# Trello Best Practices

*Boards, lists and cards for organising and tracking work with a team*

- **Launched:** Launched September 2011 at TechCrunch Disrupt by Fog Creek Software; acquisition by Atlassian announced January 2017 ([source](https://trello.com/about))
- **Adoption:** Trello's Premium page states '+100 million users worldwide' (undated marketing figure); the last dated figure found was 19 million registered users at the January 2017 acquisition announcement ([source](https://trello.com/en-US/premium))

## Introduction

Trello is Atlassian's board-based work tool: work is organised as cards on lists on boards, and boards live in Workspaces that carry membership, permissions, automation and paid features. A successful adoption has a small number of well-structured Workspaces, clear visibility and guest rules, a governed set of Power-Ups and automations, and a habit of closing out boards and offboarding people when work ends.

---

## Initiation

### Design Workspace And Board Structure

*Phase: Initiation*

Decide how work maps to Workspaces, boards and lists before inviting anyone.

- Use a board for a large project, team or workflow, as Trello's own guide describes it.
- Use lists as the stages of a workflow, with cards moving from start to finish, or as a place to keep ideas and reference information.
- Keep one Workspace per team or department so membership and admin rights stay easy to reason about.
- Name boards and lists consistently so people can find them with search.
- Write the conventions down on a pinned card or a short team page.

**Why it matters.** Trello lets you create any number of lists and boards, so structure comes from agreed conventions rather than from the tool. Agreeing them first avoids reorganising boards later.

**Related best practices:** Set Visibility And Admin Defaults Early; Map Your Workflow To Lists

**Sources**

- [Trello 101: How to Use Trello Boards and Cards](https://trello.com/guide/trello-101) — Trello (Vendor docs)

### Set Visibility And Admin Defaults Early

*Phase: Initiation*

Decide who can see and create what before boards multiply.

- Know the admin model: on free Workspaces all members are admins by default, while on Standard and Premium admin rights become admin-only.
- On Enterprise, use the Enterprise dashboard to set visibility, board creation and invitation restrictions across all Workspaces.
- Atlassian suggests letting Workspace admins decide visibility within simple guidelines, with Organization as the default and Private for sensitive work.
- Restrict public board creation and deletion to Nobody unless a documented exception exists.
- Nominate at least two admins per Workspace.

**Why it matters.** Trello's own admin guidance recommends keeping visibility rules simple and restricting public boards so collaboration stays open without exposing information.

**Related best practices:** Configure Board Permissions Deliberately; Govern Power-Ups With An Allowlist

**Sources**

- [Workspace admin capabilities](https://support.atlassian.com/trello/docs/workspace-admin-capabilities) — Atlassian (Atlassian docs)
- [Trello admin tips](https://www.atlassian.com/blog/trello/trello-admin-tips) — Atlassian (Atlassian blog)
- [Enterprise-wide permissions](https://support.atlassian.com/trello/docs/enterprise-wide-permissions) — Atlassian (Atlassian docs)
---

## Planning

### Configure Board Permissions Deliberately

*Phase: Planning*

Set board-level permissions to match how the team works, rather than accepting every default.

- Choose commenting: Disabled, Members (the default), Members and Observers, Workspace members or Any Trello user (public boards only).
- Choose whether all members or only admins can add and remove members; only board admins can remove users.
- Use Observers for read-only access where the Workspace has Premium.
- Turn on Workspace editing only if any Workspace member should be able to join without an invitation.
- Remember that Workspace admins of paid Workspaces also hold board admin rights.

**Why it matters.** Board admins control visibility, commenting and membership, so deciding these settings up front keeps access predictable as the board grows.

**Related best practices:** Set Visibility And Admin Defaults Early; Plan Guest Access And Collaborator Limits

**Sources**

- [Change permissions on a board](https://support.atlassian.com/trello/docs/changing-permissions-on-a-board) — Atlassian (Atlassian docs)
- [Configure board permissions](https://support.atlassian.com/trello/docs/configure-board-permissions/) — Atlassian (Atlassian docs)

### Plan Guest Access And Collaborator Limits

*Phase: Planning*

Decide how outsiders and extra collaborators are handled before invitations start.

- A guest is a board member who is not a member of the board's Workspace and sees only the boards they were invited to.
- Guests see every card on a board; you cannot hide specific cards from them.
- Single-board guests are not billable, but multi-board guests on Standard or Premium boards use a seat.
- Workspace admins can restrict invitations to Workspace members only, which blocks guest sharing.
- Free Workspaces are limited to 10 collaborators, and guests count toward that limit.

**Why it matters.** Guest rules affect both confidentiality and licensing, and the documentation shows both change depending on plan and number of boards.

**Related best practices:** Configure Board Permissions Deliberately; Audit Members, Guests And Seats Regularly

**Sources**

- [What is a Workspace guest?](https://support.atlassian.com/trello/docs/board-guests/) — Atlassian (Atlassian docs)
- [Manage Workspace members and boards](https://support.atlassian.com/trello/docs/manage-workspace-members-and-boards/) — Atlassian (Atlassian docs)

### Govern Power-Ups With An Allowlist

*Phase: Planning*

On Enterprise, decide which Power-Ups are approved before teams adopt them.

- Power-Up administration is off by default, so any Enterprise member can add any Power-Up to any board.
- Turn it on from the Power-Ups tab of the Enterprise dashboard; Power-Ups already in use stay allowed, others are blocked immediately.
- Allow or block Power-Ups one at a time, or in bulk with checkboxes and Change Permissions.
- While it is on, admins can see which Power-Ups are used and on how many boards.
- Review the list when teams request new Power-Ups.

**Why it matters.** Without administration, admins have neither control nor visibility of Power-Ups in use, which Atlassian's guidance treats as a security and data-sharing concern.

**Related best practices:** Set Visibility And Admin Defaults Early

**Sources**

- [Enterprise Power-Up administration](https://support.atlassian.com/trello/docs/enterprise-power-up-administration) — Atlassian (Atlassian docs)
- [Trello admin tips](https://www.atlassian.com/blog/trello/trello-admin-tips) — Atlassian (Atlassian blog)

### Build Reusable Board And Card Templates

*Phase: Planning*

Turn proven setups into templates so new work starts consistently.

- Board admins can use Make template from the board menu; add an About this template description, as it is the only panel visitors see.
- Template visibility can be Private, Workspace visible, Company visible (Enterprise) or Public; anyone who can view it can create a board from it.
- For cards, add description, Custom Fields and checklists, then choose what copies: title, description and Custom Fields copy by default, other items can be toggled.
- Keep an intake template at the top of the relevant list.

**Why it matters.** Templates copy the exact content of a working board or card, which removes repeated set-up and keeps checklists and fields consistent between teams.

**Related best practices:** Map Your Workflow To Lists

**Sources**

- [Turn your board into a template](https://support.atlassian.com/trello/docs/creating-template-boards/) — Atlassian (Atlassian docs)
- [Trello card templates](https://www.atlassian.com/blog/trello/trello-card-templates) — Atlassian (Atlassian blog)
---

## Execution

### Map Your Workflow To Lists

*Phase: Execution*

Make the board a visible picture of how work actually flows.

- Create one list per workflow stage and move cards between lists to show progress.
- Open a card to add detail such as description and due dates, and keep one card per unit of work.
- Paste a line-separated list into a new card field to create several cards at once.
- Use the board menu to manage permissions, search cards, Power-Ups, automations and the activity feed.
- Keep reference information in a separate list rather than mixing it with active work.

**Why it matters.** Trello's guide frames lists as workflow stages and cards as the units that move through them, so a clear mapping is what makes status readable at a glance.

**Related best practices:** Automate Repetitive Steps With Butler; Plan Schedules With Timeline And Calendar

**Sources**

- [Trello 101: How to Use Trello Boards and Cards](https://trello.com/guide/trello-101) — Trello (Vendor docs)

### Automate Repetitive Steps With Butler

*Phase: Execution*

Use built-in automation for routine card handling.

- Pick the type that fits: rule, card button, board button, scheduled or due date automation.
- Start from suggested automations or the list automation builder.
- Atlassian examples: mark the due date complete when a card moves to Done, sort a list by priority, assign members in turn when a card enters Up Next.
- Each automation supports up to 20 actions; add a second with the same trigger for more.
- Use tags and copy to build a library you can reuse on other boards.

**Why it matters.** Automation is available in all Workspaces and removes manual card housekeeping, but quotas differ by plan, so start small and check limits.

**Related best practices:** Review Automation Logs And Limits; Map Your Workflow To Lists

**Sources**

- [Automation overview](https://support.atlassian.com/trello/docs/butler-overview) — Atlassian (Atlassian docs)
- [Create and manage automations](https://support.atlassian.com/trello/docs/creating-and-managing-butler-commands/) — Atlassian (Atlassian docs)
- [Five easy Butler rules](https://www.atlassian.com/blog/trello/five-easy-butler-rules) — Atlassian (Atlassian blog)

### Plan Schedules With Timeline And Calendar

*Phase: Execution*

Give dated work a time-based view without leaving the board.

- Enable Timeline from the view switcher; it needs a Premium or Enterprise board and is not available on mobile.
- Add start and end dates on a card, or stretch a card across the timeline.
- Group cards by list, member, label or none to check workload.
- Switch granularity between day, week, month, quarter and year.
- Use Calendar view to see due dates and drag cards to change them.
- Remember only board members can see the board's views.

**Why it matters.** Timeline is described as showing how work fits together over time so plans can be adjusted to meet deadlines.

**Related best practices:** Map Your Workflow To Lists; Track Progress Across Boards With Views

**Sources**

- [Timeline view](https://support.atlassian.com/trello/docs/timeline-view/) — Atlassian (Atlassian docs)
- [Trello views](https://support.atlassian.com/trello/docs/trello-views) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Track Progress Across Boards With Views

*Phase: Monitoring & Controlling*

Use cross-board views to see status without opening every board.

- Create Workspace views in Table or Calendar format; they require a Premium or Enterprise Workspace.
- Choose which boards to include, then filter or group by label, list or member.
- Set each view to Private or Workspace visible so it matches its audience.
- Use the Dashboard view on a single board for statistics and graphs of its cards.
- Save frequent searches and use the page of all cards you are a member of for personal checks.

**Why it matters.** Workspace views collect cards from many boards in one place and save filter changes automatically, which suits regular status reviews.

**Related best practices:** Plan Schedules With Timeline And Calendar

**Sources**

- [Workspace views](https://support.atlassian.com/trello/docs/workspace-views) — Atlassian (Atlassian docs)
- [Trello views](https://support.atlassian.com/trello/docs/trello-views) — Atlassian (Atlassian docs)

### Review Automation Logs And Limits

*Phase: Monitoring & Controlling*

Check that automations still do what you intended.

- Open the log (lightbulb icon) on an automation to see when it triggered and whether it hit errors.
- Disable an automation per board while you investigate, then re-enable it.
- Test scheduled automations with Run now instead of waiting for the schedule.
- Check the quotas page before adding many scheduled or rule-based automations, since each trigger counts as a run.
- Be aware due date automations trigger at midnight in your device's time zone unless a time is set.

**Why it matters.** Paid Workspaces have higher quotas, and logs are the documented way to see whether automations fire correctly or fail.

**Related best practices:** Automate Repetitive Steps With Butler

**Sources**

- [Create and manage automations](https://support.atlassian.com/trello/docs/creating-and-managing-butler-commands/) — Atlassian (Atlassian docs)
- [Automation overview](https://support.atlassian.com/trello/docs/butler-overview) — Atlassian (Atlassian docs)

### Audit Members, Guests And Seats Regularly

*Phase: Monitoring & Controlling*

Review who has access on a fixed schedule.

- Check the Workspace members page for people who no longer need access.
- Review guests: they see every card on the boards they are invited to, and multi-board guests on paid Workspaces use a seat.
- Look at the Enterprise dashboard for licensed seats and admin status.
- Users who have not logged in for 90 days are considered inactive.
- Confirm board admins and Workspace admins are still the right people.

**Why it matters.** Access and licence use drift as people change roles, and the documentation ties both guests and inactive users to seat and visibility questions.

**Related best practices:** Plan Guest Access And Collaborator Limits; Offboard Members And Admins Cleanly

**Sources**

- [What is a Workspace guest?](https://support.atlassian.com/trello/docs/board-guests/) — Atlassian (Atlassian docs)
- [Trello admin tips](https://www.atlassian.com/blog/trello/trello-admin-tips) — Atlassian (Atlassian blog)
- [Configure board permissions](https://support.atlassian.com/trello/docs/configure-board-permissions/) — Atlassian (Atlassian docs)
---

## Closure

### Archive Cards And Close Finished Boards

*Phase: Closure*

Close out finished work in reversible steps before deleting anything.

- Archive completed cards from the card back; archived cards remain archived indefinitely and can be restored from Archived items.
- Delete only when sure: a card must be archived first, and deleted cards cannot be restored.
- Close a finished board from the board menu; it is hidden and cannot be edited but not deleted, and can be reopened.
- Only board admins and Premium Workspace admins can close a board.
- Deleting a Workspace closes its boards rather than deleting them, and cannot be undone.

**Why it matters.** Archiving and closing keep history available while removing clutter, and the documentation separates these from permanent deletion.

**Related best practices:** Offboard Members And Admins Cleanly; Run A Retrospective On A Board

**Sources**

- [Archive or delete a card](https://support.atlassian.com/trello/docs/archiving-and-deleting-cards) — Atlassian (Atlassian docs)
- [Close a board](https://support.atlassian.com/trello/docs/closing-a-board/) — Atlassian (Atlassian docs)
- [Delete a Workspace](https://support.atlassian.com/trello/docs/deleting-a-workspace) — Atlassian (Atlassian docs)

### Offboard Members And Admins Cleanly

*Phase: Closure*

Handle leavers deliberately so work and licences stay in order.

- Only Workspace admins can remove members; removing someone takes them off every board and card in the Workspace.
- On paid Workspaces, deactivating keeps a user assigned to their cards and boards without using a licence.
- Reassign or review their cards before removal if history matters.
- A person must be a Workspace member to be made admin, and a sole admin must promote someone else before leaving.
- For guests, remove them from every board they were added to.

**Why it matters.** Remove and deactivate have different effects on cards and licences, so choosing the right one avoids lost assignments and unused seats.

**Related best practices:** Audit Members, Guests And Seats Regularly

**Sources**

- [Remove a member from a Workspace](https://support.atlassian.com/trello/docs/removing-people-from-a-workspace) — Atlassian (Atlassian docs)
- [What is a deactivated user?](https://support.atlassian.com/trello/docs/what-is-a-deactivated-user) — Atlassian (Atlassian docs)
- [What is a Workspace guest?](https://support.atlassian.com/trello/docs/board-guests/) — Atlassian (Atlassian docs)

### Run A Retrospective On A Board

*Phase: Closure*

Capture what the team learned before archiving the project board.

- Start from a published retrospective template, such as the Sprint Retrospective template from the Trello engineering team.
- Have members add cards and vote so the most important issues surface.
- Assign owners to the resulting actions.
- Update your own board and card templates with what the team learned.
- Archive or close the project board once actions are captured.

**Why it matters.** A short, structured review turns the finished board into improvements for the next one, and a template makes it quick to repeat.

**Related best practices:** Archive Cards And Close Finished Boards

**Sources**

- [Sprint Retrospective Template](https://trello.com/templates/engineering/sprint-retrospective-template-trello-hkaQsLWx) — Trello (Vendor docs)
- [Turn your board into a template](https://support.atlassian.com/trello/docs/creating-template-boards/) — Atlassian (Atlassian docs)
---

## Sources

- [About Us: Trello History](https://trello.com/about) — Trello (Vendor docs)
- [Trello 101: How to Use Trello Boards and Cards](https://trello.com/guide/trello-101) — Trello (Vendor docs)
- [Workspace admin capabilities](https://support.atlassian.com/trello/docs/workspace-admin-capabilities) — Atlassian (Atlassian docs)
- [Atlassian to Acquire Trello to Expand Teamwork Platform](https://www.atlassian.com/company/news/press-releases/atlassian-to-acquire-trello-to-expand-teamwork-platform0) — Atlassian (Atlassian blog)
