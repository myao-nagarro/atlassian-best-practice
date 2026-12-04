# Guard Best Practices

*Identity, access and data security controls for Atlassian cloud apps*

- **Launched:** Jun 2018 (as Atlassian Access; renamed Atlassian Guard, announced May 2024) ([source](https://www.atlassian.com/blog/announcements/atlassian-access-company-wide-visibility-control-security))
- **Adoption:** Over 80% of enterprise cloud customers use Guard (Atlassian product page, undated; no user count published) ([source](https://www.atlassian.com/software/guard))

## Introduction

Atlassian Guard is the identity, access and data security layer for Atlassian cloud apps. It was previously sold as Atlassian Access and now comes in Standard and Premium plans. A successful adoption means managed accounts sign in through your identity provider, policies are tested before enforcement, sensitive data has clear controls, and someone reviews audit logs and alerts on a schedule.

---

## Initiation

### Map Your Cloud Landscape First

*Phase: Initiation*

Before turning on any control, know which apps hold which data and who administers them.

- List the Atlassian cloud apps your teams use and rate how sensitive the data in each is.
- Create an organization and verify your corporate domain so accounts on that domain become managed.
- Use units where you need collaboration boundaries or delegated administration.
- If you do not use an organization or units, limit sensitive sites, apps or repositories to a restricted set of users.
- Record which controls you need and which plan (Standard or Premium) each one requires.

**Why it matters.** Atlassian's own security guidance starts with understanding your landscape, and several controls only apply to managed accounts or a specific plan.

**Related best practices:** Choose The Plan By Control; Configure SSO With Fallback Admin

**Sources**

- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)

### Choose The Plan By Control

*Phase: Initiation*

Guard features are split across Standard and Premium, so match your requirements to the plan before committing.

- Standard covers SSO, user provisioning, API token management, authentication policies and data security controls.
- Premium adds data classification, sensitive data detection, threat detection and extended audit logs.
- Atlassian offers a 30-day trial under Atlassian Administration > Security, which can be used to validate fit.
- Check individual control pages, because some (for example classification-level coverage) need Premium even when the base control is in Standard.
- Note that IP allowlisting is tied to a Premium or Enterprise product plan, not to Guard.

**Why it matters.** Documentation states plan requirements per feature, and buying the wrong tier is a common source of missing controls.

**Related best practices:** Map Your Cloud Landscape First

**Sources**

- [Understand Atlassian Guard](https://support.atlassian.com/security-and-access-policies/docs/understand-atlassian-guard/) — Atlassian (Atlassian docs)
- [Prevent data export](https://support.atlassian.com/security-and-access-policies/docs/prevent-data-export/) — Atlassian (Atlassian docs)
- [Specify IP addresses for app access](https://support.atlassian.com/security-and-access-policies/docs/specify-ip-addresses-for-product-access) — Atlassian (Atlassian docs)
---

## Planning

### Design Authentication Policy Tiers

*Phase: Planning*

Plan separate authentication policies rather than one policy for everyone.

- Every organization has a default policy; creating more than one needs Guard Standard, up to twenty policies.
- Give bot and service accounts their own policy without password expiration and SSO.
- Create stricter policies for people who access sensitive data.
- Keep a separate policy for administrators so they can troubleshoot SSO or the identity provider integration.
- Create a policy for users who are not in your identity provider and do not require SSO for them.

**Why it matters.** Atlassian notes that enforcing SSO on users missing from the identity provider blocks their login, and that separate policies are how you avoid that.

**Related best practices:** Configure SSO With Fallback Admin; Pilot Policies On A Small Group

**Sources**

- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)
- [Understand authentication policies](https://support.atlassian.com/security-and-access-policies/docs/understand-authentication-policies/) — Atlassian (Atlassian docs)

### Decide Session And Token Rules

*Phase: Planning*

Settle session and API token rules in advance so they can be applied per policy.

- Choose idle session duration, and fixed session expiration (Guard Standard) where needed.
- Mobile session length can be set from 7 to 365 days.
- Decide whether members may create user API tokens; user tokens expire after one year by default, or 1 to 365 days if you set it.
- Passkey sign-in is blocked for managed users by default; decide per policy whether to allow it.
- Plan to warn members before resetting sessions, since they are logged out within about ten minutes.

**Why it matters.** These settings are configured per authentication policy and can disrupt users and integrations if changed without notice.

**Related best practices:** Design Authentication Policy Tiers

**Sources**

- [Authentication policy settings for your organizations](https://support.atlassian.com/security-and-access-policies/docs/authentication-policy-settings-for-your-organizations/) — Atlassian (Atlassian docs)

### Plan Data Security Controls

*Phase: Planning*

Decide which data protections you need and where they should apply.

- Data security policies can prevent data export, public links, anonymous access and attachment downloads.
- They can also block Marketplace and custom app access and Atlassian MCP server access.
- With Premium, create classification levels and rules, then tie controls to them (for example block exports for confidential content).
- Note the documented limits: Marketplace and custom apps can still export content, and browser print or save is not blocked.
- Use overrides for specific apps or spaces instead of broad exceptions.

**Why it matters.** Knowing a control's documented limits up front keeps expectations realistic and avoids a false sense of coverage.

**Related best practices:** Introduce Data Policies In Stages; Choose The Plan By Control

**Sources**

- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)
- [Prevent data export](https://support.atlassian.com/security-and-access-policies/docs/prevent-data-export/) — Atlassian (Atlassian docs)
---

## Execution

### Configure SSO With Fallback Admin

*Phase: Execution*

Set up SAML SSO carefully so a misconfiguration cannot lock out administrators.

- Verify your domains and link them to an identity provider directory in your organization.
- Before configuring SAML, create a backup Atlassian account with site admin and organization admin access on a domain you do not verify.
- Create a test authentication policy and enable SSO only for it after setup is complete.
- Test with separate test accounts in the identity provider.
- Apply the configuration organization-wide only after testing succeeds.
- Once SSO is on, manage 2SV and password rules in the identity provider.

**Why it matters.** Atlassian's SSO guide describes the fallback account as the way to keep access if SAML is misconfigured.

**Related best practices:** Pilot Policies On A Small Group; Design Authentication Policy Tiers

**Sources**

- [Configure SAML single sign-on for Okta](https://support.atlassian.com/security-and-access-policies/docs/configure-saml-single-sign-on-with-okta/) — Atlassian (Atlassian docs)
- [Authentication policy settings for your organizations](https://support.atlassian.com/security-and-access-policies/docs/authentication-policy-settings-for-your-organizations/) — Atlassian (Atlassian docs)

### Pilot Policies On A Small Group

*Phase: Execution*

Roll out SSO and two-step verification in stages.

- Test SSO or two-step verification on a small group before going company-wide.
- Use a separate policy for the pilot accounts so the rest of the organization is unaffected.
- Turn on individual two-step verification for high-privilege accounts first.
- Enforce two-step verification organization-wide (Guard Standard) once the pilot works.
- Consider blocking logins through Google, Microsoft, Apple and Slack accounts in policies that are not SSO-managed.

**Why it matters.** Atlassian recommends this sequence explicitly because enforcement errors block real users from signing in.

**Related best practices:** Configure SSO With Fallback Admin; Design Authentication Policy Tiers

**Sources**

- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)

### Set Up SCIM Provisioning Safely

*Phase: Execution*

Automate user and group lifecycle from your identity provider with SCIM 2.0.

- You need the Organization admin role and Guard Standard, with domains verified and linked to the directory.
- Use test accounts and groups for the first sync so existing users do not lose app access.
- Copy the SCIM base URL and API key at setup; they are not shown again.
- New or regenerated SCIM API keys expire after one year, so record the expiry date.
- Grant synced groups access to apps through App access on the site.
- Group sync works for Jira and Confluence only, not yet Bitbucket or Trello.

**Why it matters.** The setup page warns about both the one-time key display and first-sync access loss, which are the usual causes of failed rollouts.

**Related best practices:** Configure SSO With Fallback Admin; Offboard Users Through The IdP

**Sources**

- [Configure user provisioning with an identity provider](https://support.atlassian.com/provisioning-users/docs/configure-user-provisioning-with-an-identity-provider/) — Atlassian (Atlassian docs)

### Introduce Data Policies In Stages

*Phase: Execution*

Treat information protection and data security policies as changes to be tuned, not switched on at once.

- Build information protection policies (Premium) as drafts first; drafts are not enforced.
- Define scope, choose detections such as credit card numbers or passwords, and decide between a violation for review or automatic redaction.
- Run the policy in Monitored state so matches are logged without redaction, then tune it.
- Move it to Active when it behaves as intended.
- For export controls, test the results after adding overrides.

**Why it matters.** Atlassian documents Draft and Monitored states precisely so admins can verify a policy before it changes user content.

**Related best practices:** Plan Data Security Controls; Review And Archive Audit Logs

**Sources**

- [What is an information protection policy?](https://support.atlassian.com/security-and-access-policies/docs/what-is-an-information-protection-policy/) — Atlassian (Atlassian docs)
- [Prevent data export](https://support.atlassian.com/security-and-access-policies/docs/prevent-data-export/) — Atlassian (Atlassian docs)

### Activate IP Allowlists Without Lockout

*Phase: Execution*

IP allowlists restrict where users can reach your apps from, so activate them with care.

- You need organization admin rights and a Premium or Enterprise plan.
- Find the setting under Security > Device security > IP allowlists.
- Confirm the allowlist includes your own IP or location before activating, or you lose access to admin settings.
- Include your full organization IP ranges if you use Rovo, to avoid locking users out.
- Remember Connect apps, some Forge apps and OAuth 2.0 (3LO) apps are exempt.

**Why it matters.** The documentation lists lockout and exemption cases that determine whether the allowlist behaves as admins expect.

**Related best practices:** Choose The Plan By Control

**Sources**

- [Specify IP addresses for app access](https://support.atlassian.com/security-and-access-policies/docs/specify-ip-addresses-for-product-access) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Review And Archive Audit Logs

*Phase: Monitoring & Controlling*

Audit logs record admin activity and some user actions, but they are not kept indefinitely.

- Review Jira and Confluence audit logs regularly for suspicious activity.
- Exports cover the past 180 days and a CSV holds up to 10,000 activities.
- Export on a schedule if you need longer history, since the download link expires after one day.
- Use the organizations REST API or webhooks to send activities to other tools.
- Periodically audit who has access to data and remove access that is not needed.

**Why it matters.** Retention and export limits mean evidence is lost unless someone saves it deliberately.

**Related best practices:** Triage Guard Detect Alerts; Introduce Data Policies In Stages

**Sources**

- [Export audit log](https://support.atlassian.com/security-and-access-policies/docs/export-audit-logs/) — Atlassian (Atlassian docs)
- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)

### Triage Guard Detect Alerts

*Phase: Monitoring & Controlling*

Guard Detect (Premium) monitors the whole organization for suspicious activity and sensitive data.

- Assign the Organization admin or Guard Detect admin role to those who investigate.
- Read the alert description and actor details, then work through the recommended investigation steps.
- Use the actor activity sidebar and actor profile to compare devices, locations and sessions.
- Consider suspending the actor early, since it is temporary and easily reversed.
- Set an alert status, or create a Jira issue to hand off remediation.
- Alerts stay for 180 days, so send them to a SIEM or chat tool for longer retention.

**Why it matters.** Atlassian's guidance is to decide whether behavior is truly suspicious before remediating, and to record the outcome.

**Related best practices:** Review And Archive Audit Logs

**Sources**

- [Investigate and remediate an alert](https://support.atlassian.com/security-and-access-policies/docs/investigate-and-remediate-an-alert) — Atlassian (Atlassian docs)
- [What is Guard Detect?](https://support.atlassian.com/security-and-access-policies/docs/what-is-guard-detect) — Atlassian (Atlassian docs)

### Track Key Expiry And Admin Rights

*Phase: Monitoring & Controlling*

Several Guard credentials expire and can silently break integrations.

- Record the expiry date of each SCIM API key; new or regenerated keys expire after one year.
- Review user API token expiry settings in each authentication policy, and expect expired tokens to fail.
- Grant admin privileges only to people who need them.
- Keep the fallback admin account and the administrator policy working by testing them occasionally.
- Educate teams to use API tokens rather than passwords for REST API basic authentication.

**Why it matters.** Expiry dates and admin sprawl are documented risks that are easy to miss without a recurring check.

**Related best practices:** Set Up SCIM Provisioning Safely; Decide Session And Token Rules

**Sources**

- [Configure user provisioning with an identity provider](https://support.atlassian.com/provisioning-users/docs/configure-user-provisioning-with-an-identity-provider/) — Atlassian (Atlassian docs)
- [Authentication policy settings for your organizations](https://support.atlassian.com/security-and-access-policies/docs/authentication-policy-settings-for-your-organizations/) — Atlassian (Atlassian docs)
- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)
---

## Closure

### Offboard Users Through The IdP

*Phase: Closure*

Leavers should be handled in the identity provider first so accounts are not recreated.

- Deactivate provisioned users in the identity provider rather than in Atlassian Administration.
- Deactivate when the person may return; the account is locked immediately and can be reactivated by an admin.
- Delete only for permanent closure; the account is deactivated for 14 days and an organization admin can cancel within that window.
- Remove the user from the identity provider before deleting, or the account is created again.
- Deletion does not remove content; pages, issues and comments remain.

**Why it matters.** Atlassian's deletion guidance warns that skipping the identity provider step lets the user log in again.

**Related best practices:** Set Up SCIM Provisioning Safely

**Sources**

- [Delete a managed account](https://support.atlassian.com/user-management/docs/delete-a-managed-account/) — Atlassian (Atlassian docs)
- [Deactivate a managed account](https://support.atlassian.com/user-management/docs/deactivate-a-managed-account/) — Atlassian (Atlassian docs)

### Retire Policies And Archive Evidence

*Phase: Closure*

When a pilot ends, a policy is replaced or a Guard feature is retired, leave a clean record.

- Export the audit log for the period before removing or changing policies, since only 180 days are available.
- Send open Guard Detect alerts to a tracked Jira issue or final status before changing roles.
- Move members out of temporary test policies and delete pilot policies that are no longer needed.
- Record SCIM key rotations and policy decisions for the next admin.
- Review how the rollout went and note which controls caused user support requests.

**Why it matters.** Alerts and audit entries expire on fixed schedules, so handover evidence has to be saved before cleanup.

**Related best practices:** Review And Archive Audit Logs; Triage Guard Detect Alerts

**Sources**

- [Export audit log](https://support.atlassian.com/security-and-access-policies/docs/export-audit-logs/) — Atlassian (Atlassian docs)
- [Investigate and remediate an alert](https://support.atlassian.com/security-and-access-policies/docs/investigate-and-remediate-an-alert) — Atlassian (Atlassian docs)
---

## Sources

- [Atlassian Guard product page](https://www.atlassian.com/software/guard) — Atlassian (Atlassian docs)
- [Understand Atlassian Guard](https://support.atlassian.com/security-and-access-policies/docs/understand-atlassian-guard/) — Atlassian (Atlassian docs)
- [How do I keep my organization secure?](https://support.atlassian.com/security-and-access-policies/docs/how-to-keep-my-organization-secure/) — Atlassian (Atlassian docs)
- [An extra line of defense for your Atlassian cloud](https://www.atlassian.com/blog/announcements/guard) — Atlassian (Atlassian blog)
