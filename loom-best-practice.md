# Loom Best Practices

*Video messaging to communicate complex work with simple visual recordings*

- **Launched:** Launched June 2016 (company founded around 2015); Atlassian acquisition announced 12 October 2023 ([source](https://www.atlassian.com/blog/loom/loom-atlassian))
- **Adoption:** 25+ million registered users and 200,000+ paid customers, as stated in Atlassian's acquisition announcement (October 2023); no newer figure found ([source](https://www.atlassian.com/blog/loom/loom-atlassian))

## Introduction

Loom is Atlassian's asynchronous video messaging product: people record their screen and camera, share a link, and viewers react, comment and read transcripts. A successful adoption has clear admin ownership, deliberate privacy and retention defaults, identity controls tied to your directory, and video used inside the Jira, Confluence and Slack workflows where teams already work.

---

## Initiation

### Assess Security and Compliance Fit

*Phase: Initiation*

Before rolling Loom out, confirm it fits your organization's compliance and data location requirements.

- Download the Loom SOC 2 report from the Atlassian Trust portal and have security review it.
- Note that Loom's help center states it is not HIPAA compliant, so keep regulated content out of scope.
- Check where raw video, audio and transcript content is stored if you have data residency needs.
- Remember that the pinned region is set when a workspace is provisioned and cannot be changed later.
- Record any exclusions in your acceptable-use guidance.

**Why it matters.** Residency is fixed at provisioning and some content types are out of scope, so these checks are cheapest before any videos exist.

**Related best practices:** Set Default Video Privacy Deliberately

**Sources**

- [Security and privacy common questions](https://support.atlassian.com/loom/docs/security-and-privacy-common-questions/) — Atlassian (Atlassian docs)
- [Understand Loom data residency](https://support.atlassian.com/loom/docs/understand-loom-data-residency/) — Atlassian (Atlassian docs)
- [Download the Loom SOC 2 report](https://support.atlassian.com/loom/docs/download-the-loom-soc-2-report/) — Atlassian (Atlassian docs)

### Plan Plans, Roles and Admins

*Phase: Initiation*

Match plan and roles to the controls you need, and decide who administers the workspace.

- Compare plans against role limits and the features you need, such as retention, downloads control and SSO.
- Many controls are limited to Enterprise or Premium (Business+AI) and to Atlassian-managed workspaces.
- Name at least two admins so one departure does not leave the workspace unmanaged.
- If the workspace is integrated with Atlassian, expect user and billing management in Atlassian Administration.
- Remember only admins can invite members, change roles and add integrations.

**Why it matters.** Each workspace needs at least one admin, and Loom advises two; plan tier decides which governance features exist at all.

**Related best practices:** Hand Over Admin Rights Early

**Sources**

- [Understand workspaces, roles and permissions](https://support.atlassian.com/loom/docs/understand-workspaces-roles-and-permissions/) — Atlassian (Atlassian docs)
- [Loom customer integration with Atlassian FAQ](https://support.atlassian.com/loom/docs/loom-customer-integration-with-atlassian-faq/) — Atlassian (Atlassian docs)
---

## Planning

### Set Default Video Privacy Deliberately

*Phase: Planning*

Loom videos have three privacy levels, and the workspace default decides what new videos start with.

- Know the levels: Public, Open to workspace, and Restricted.
- On Business and Enterprise, admins set the workspace default under Workspace settings, Security, Access & viewing.
- The documented default is Public unless an admin changes it, so choose on purpose.
- Defaults apply to new videos only; existing videos keep their setting.
- Decide whether to enable Slack embeds, which show titles and previews to everyone a video is shared with in Slack.

**Why it matters.** The default is public unless changed and does not retroactively fix existing videos, so it is best set before adoption grows.

**Related best practices:** Restrict Public Links and Downloads

**Sources**

- [Use Loom's privacy settings](https://support.atlassian.com/loom/docs/use-looms-privacy-settings/) — Atlassian (Atlassian docs)

### Plan SSO and Directory Sync

*Phase: Planning*

Enterprise workspaces can tie membership to your identity provider.

- Confirm the plan: SSO and provisioning need Enterprise; Business plans need Atlassian Guard bought separately.
- Verify your domains first, by email or DNS TXT record; public domains such as Gmail cannot be used.
- Test with Enforce SSO off, and check for existing members on outside domains, who will be blocked once SSO is enforced.
- Onboard SCIM users with the default role first, then move them into role groups.
- Choose the deprovisioning behavior, deactivate or delete, before go-live.

**Why it matters.** Verified domains cannot currently be removed without Loom Support, and enforcement affects existing members, so sequencing matters.

**Related best practices:** Deprovision Users and Transfer Content

**Sources**

- [Configure SSO and Directory Sync (SCIM)](https://support.atlassian.com/loom/docs/configure-sso-and-directory-sync-scim/) — Atlassian (Atlassian docs)

### Design a Spaces Structure

*Phase: Planning*

Spaces group videos by project, team or topic and are the unit later used for retention and cleanup.

- Create spaces on a Business, Business+AI, Enterprise or Education plan, and pick open or closed privacy.
- Name spaces by project or team so ownership is obvious.
- Remember videos can sit in several spaces but a folder lives in only one.
- Note that removing a video from a space does not delete it.
- Enterprise admins can see all spaces and change privacy; only they can delete a space.

**Why it matters.** Spaces carry per-space retention rules and archive options, so a clear structure makes governance later much simpler.

**Related best practices:** Apply Data Retention Rules; Archive and Delete Content Deliberately

**Sources**

- [Use spaces](https://support.atlassian.com/loom/docs/use-spaces/) — Atlassian (Atlassian docs)
- [Organize and control your content](https://support.atlassian.com/loom/docs/organize-and-control-your-content/) — Atlassian (Atlassian docs)

### Decide Loom AI Scope

*Phase: Planning*

Business+AI and Enterprise plans include Loom AI by default, so decide whether to keep it on.

- Review what AI covers: titles, summaries, chapters, tasks, semantic search, AI workflows and AI comments.
- Only workspace admins can turn it off.
- For integrated workspaces, change access in Atlassian Administration under AI and Rovo; otherwise use the Loom AI tab in Workspace settings.
- Note that edit by transcript, auto CTAs, filler word removal and silence removal stay on.
- Check the help page again, as the admin location of AI settings was scheduled to move.

**Why it matters.** AI is on by default for these plans, and the documented control sits in different places depending on integration status.

**Related best practices:** Assess Security and Compliance Fit

**Sources**

- [Turn off Loom AI (Business + AI and Enterprise)](https://support.atlassian.com/loom/docs/turn-off-loom-ai-business-ai-and-enterprise/) — Atlassian (Atlassian docs)
---

## Execution

### Record Inside Jira and Confluence

*Phase: Execution*

Teams get most value when video lives next to the work item or page it explains.

- In Jira Cloud, use Add attachment, then Record a Loom video, and paste the link into the issue or a comment.
- In Confluence Cloud, record from Create, from a page using /loom, or insert an existing video by link.
- Remember videos are stored in the Loom library and follow workspace defaults.
- Viewers may need access under both the Loom privacy setting and the Jira or Confluence restrictions.
- Describe in the title what a viewer will learn.

**Why it matters.** Visibility depends on both Loom privacy and the host page's restrictions, so people must know a link is not automatically viewable.

**Related best practices:** Set Default Video Privacy Deliberately

**Sources**

- [Use Loom in Jira Cloud](https://support.atlassian.com/jira-software-cloud/docs/use-loom-in-jira-cloud/) — Atlassian (Atlassian docs)
- [Use Loom in Confluence Cloud](https://support.atlassian.com/confluence-cloud/docs/use-loom-in-confluence-cloud/) — Atlassian (Atlassian docs)

### Connect Slack at Workspace Level

*Phase: Execution*

Slack is where many Loom links are shared, so connect it in the right order.

- A Loom admin connects the workspace under Settings, Workspace, Integrations; no Slack admin role is required.
- Each user then connects their own account to receive notifications.
- Connecting the workspace enables link unfurling but not notifications.
- Keep Loom and Slack email addresses aligned to avoid recording into the wrong workspace.
- Loom recommends connecting only one workspace for stability.
- Admins can turn off private video thumbnails after connecting.

**Why it matters.** Workspace and user connections are separate steps, and mismatched emails can send people into the wrong workspace.

**Related best practices:** Set Default Video Privacy Deliberately

**Sources**

- [Use Loom's Slack integration](https://support.atlassian.com/loom/docs/use-looms-slack-integration/) — Atlassian (Atlassian docs)
- [Integrate Loom with other tools](https://support.atlassian.com/loom/docs/integrate-loom-with-other-tools/) — Atlassian (Atlassian docs)

### Restrict Public Links and Downloads

*Phase: Execution*

Enterprise and Premium admins can tighten sharing for sensitive teams.

- Use privacy restrictions to limit public link creation to exempted groups; with no exempted groups, nobody can create public links.
- Set public link expiration, with a custom duration if needed; creators can override it on their own videos.
- Disable downloads under Security, Access and viewing; this also blocks transcript downloads.
- Note that sharing still works under your configured settings.
- Remember changes affect new videos, and existing public videos stay public.

**Why it matters.** These controls are plan-limited and not retroactive, so existing public videos need a separate review.

**Related best practices:** Set Default Video Privacy Deliberately; Review Activity Logs and Insights

**Sources**

- [Use Loom's privacy settings](https://support.atlassian.com/loom/docs/use-looms-privacy-settings/) — Atlassian (Atlassian docs)
- [Disable downloads for your workspace](https://support.atlassian.com/loom/docs/disable-downloads-for-your-workspace-enterprise-only) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Review Activity Logs and Insights

*Phase: Monitoring & Controlling*

Use the built-in reporting to see how Loom is used and what changed.

- Export workspace activity logs as CSV from the Data tab, choosing a date range.
- Logs record items such as logins and video deletions; they are available to admins on eligible plans.
- Export Engagement Insights from the Data tab for views, reactions and completion data.
- Use the Overview and Insights pages if on Premium or Enterprise.
- Where you have Atlassian Guard, check Atlassian audit logs for Loom admin events.

**Why it matters.** Activity logs give a record of workspace changes, and Engagement Insights show whether videos are actually being watched.

**Related best practices:** Audit Videos with Admin View

**Sources**

- [Access your Workspace's activity logs](https://support.atlassian.com/loom/docs/access-your-workspaces-activity-logs-enterprise-only/) — Atlassian (Atlassian docs)
- [Access admin insights and overview](https://support.atlassian.com/loom/docs/access-admin-insights/) — Atlassian (Atlassian docs)

### Audit Videos with Admin View

*Phase: Monitoring & Controlling*

Enterprise admins can periodically review shared content rather than rely on creators alone.

- Use the Global Admin Video View under Manage to see all workspace and public videos.
- Change a video's owner or access level where policy requires it.
- Note that admins do not gain access to private videos.
- Check Slack embeds and public link settings after policy changes.
- Revisit groups and exemptions when teams change.

**Why it matters.** Restriction changes only affect new videos, so reviewing existing public content is the way to close gaps.

**Related best practices:** Restrict Public Links and Downloads

**Sources**

- [Use Loom's privacy settings](https://support.atlassian.com/loom/docs/use-looms-privacy-settings/) — Atlassian (Atlassian docs)
---

## Closure

### Apply Data Retention Rules

*Phase: Closure*

Retention rules delete old content automatically, so set them with care.

- Available on Enterprise and Premium (Business+AI), for Atlassian-managed workspaces only.
- Set videos and screenshots separately from meeting recordings, under the Data tab.
- Override per space, and set a space to keep forever to protect its content.
- Periods count from creation date; the most restrictive rule applies to multi-space videos.
- Deletion is permanent and includes transcripts, AI summaries and comments.
- Content already past its period is deleted within 24 hours of enabling.

**Why it matters.** Deletion is irreversible and starts quickly, so rules should be agreed with stakeholders and protected spaces set first.

**Related best practices:** Design a Spaces Structure

**Sources**

- [Configure data retention rules for your team](https://support.atlassian.com/loom/docs/configure-data-retention-rules-for-your-team/) — Atlassian (Atlassian docs)

### Deprovision Users and Transfer Content

*Phase: Closure*

Offboarding should decide what happens to a leaver's videos before the account is removed.

- Deactivate first; the default deprovisioning behavior keeps content tied to the deactivated account.
- Permanently deleting a profile lets you keep or delete shared content; deleted content cannot be recovered.
- On non-Enterprise plans only content in open spaces is kept; Enterprise transfers all content to an admin.
- Use the Transferrable Content filter to preview what would move.
- A transfer target must be an Admin or Creator.

**Why it matters.** What is kept depends on plan and where content was shared, and content deleted with a member is gone permanently.

**Related best practices:** Plan SSO and Directory Sync

**Sources**

- [Delete members in a Workspace](https://support.atlassian.com/loom/docs/delete-members-in-a-workspace/) — Atlassian (Atlassian docs)
- [Configure SSO and Directory Sync (SCIM)](https://support.atlassian.com/loom/docs/configure-sso-and-directory-sync-scim/) — Atlassian (Atlassian docs)

### Hand Over Admin Rights Early

*Phase: Closure*

Move admin duties before an admin leaves, not after.

- Make another active user an admin while the current admin is still reachable.
- Do not permanently delete a former admin until you understand what happens to their content.
- If an admin has already left, IT can recreate the email address to regain access, or Loom Support can verify ownership.
- A new admin without a paid seat results in prorated charges.
- As a last resort, create a new workspace and move content with the content transfer guide.

**Why it matters.** Loom's help center treats recreating the former admin's email as the primary recovery route, which is avoidable with early handover.

**Related best practices:** Plan Plans, Roles and Admins

**Sources**

- [Transfer Loom workspace admin rights](https://support.atlassian.com/loom/docs/transfer-loom-workspace-admin-rights/) — Atlassian (Atlassian docs)

### Archive and Delete Content Deliberately

*Phase: Closure*

Archiving and deleting behave differently, so choose per case.

- Archive videos or spaces to hide them without purging; they can be restored.
- Any space member can archive a space; only Enterprise admins can delete one.
- Deleting a space cannot be undone, though its videos remain accessible.
- Manual video deletion is immediate and permanent, and Loom Support cannot recover it.
- Use bulk update to move, archive or delete several videos at once.

**Why it matters.** Archive is reversible while deletion is not, so default to archiving unless content must be destroyed.

**Related best practices:** Apply Data Retention Rules; Design a Spaces Structure

**Sources**

- [Understand permanent video deletion](https://support.atlassian.com/loom/docs/understand-permanent-video-deletion/) — Atlassian (Atlassian docs)
- [Archive or delete a space](https://support.atlassian.com/loom/docs/archive-or-delete-a-space/) — Atlassian (Atlassian docs)
- [Bulk update videos](https://support.atlassian.com/loom/docs/bulk-update-videos/) — Atlassian (Atlassian docs)
---

## Sources

- [Loom video messaging](https://www.atlassian.com/software/loom) — Atlassian (Atlassian docs)
- [Understand workspaces, roles and permissions](https://support.atlassian.com/loom/docs/understand-workspaces-roles-and-permissions/) — Atlassian (Atlassian docs)
- [Workspace administration](https://support.atlassian.com/loom/docs/workspace-administration/) — Atlassian (Atlassian docs)
- [Loom customer integration with Atlassian FAQ](https://support.atlassian.com/loom/docs/loom-customer-integration-with-atlassian-faq/) — Atlassian (Atlassian docs)
