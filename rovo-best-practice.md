# Rovo Best Practices

## Introduction

Rovo is Atlassian's AI layer for finding, understanding and acting on work across Atlassian and connected third-party apps. It combines AI-powered Search, Chat, and agents, with Rovo Studio for building agents and AI-powered automations. It respects existing permissions, so users only see content they can access. This page collects practices for enabling, governing, using and reviewing Rovo.

---

## Initiation

### Define Rovo Goals and Use Cases

*Phase: Initiation*

Rovo covers search, chat and agents, so decide what you want it to achieve before switching features on.

- Pick a few concrete use cases, such as release notes drafting, triage or onboarding plans.
- Browse the Atlassian use-case and prompt library to find candidates that fit your teams.
- Choose a small set of target teams for a first wave.
- Write down what success looks like for each use case.
- Note which use cases need only Chat and which need a custom agent.

**Why it matters.** The use-case library shows how wide Rovo's scope is, from Jira triage to runbooks and pull request summaries. Starting with a few targeted cases keeps early adoption focused.

**Related best practices:** Plan a Phased Rollout; Pick the Right Rovo Surface

**Sources**

- [Rovo AI Use Cases & Prompt Library](https://www.atlassian.com/software/rovo/use-cases) — Atlassian (Atlassian docs)
- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)

### Confirm Availability and Admin Controls

*Phase: Initiation*

Rovo is configured centrally, so confirm what is enabled for your plan and who administers it.

- Check your plan: Rovo is on automatically for Standard, Premium and Enterprise, and is not available in Government Cloud.
- Review the AI and Rovo > Access preferences in Atlassian Administration.
- Remember that sandboxes need Rovo enabled manually.
- Assign the Studio admin role to the people who will govern agent creation.
- Record which admins own Rovo decisions so changes are not made ad hoc.

**Why it matters.** Atlassian states Rovo is auto-enabled on eligible plans and managed in Atlassian Administration, so admins should decide deliberately rather than inherit defaults.

**Related best practices:** Restrict Who Can Create Agents; Plan a Phased Rollout

**Sources**

- [Best practices for Rovo prompts](https://support.atlassian.com/organization-administration/docs/best-practices-for-atlassian-intelligence/) — Atlassian (Atlassian docs)
- [Rovo agent permissions and governance](https://support.atlassian.com/rovo/docs/rovo-agent-permissions-and-governance/) — Atlassian (Atlassian docs)

### Set Agent Governance Principles

*Phase: Initiation*

Agents can act on your data, so agree on rules before people start building them.

- Accept that agents do not always do what you expect and can be targeted by prompt injection.
- Require a human in the loop for interactive agents that change content.
- Treat autonomous agents in automations as higher risk needing extra review.
- Define naming, ownership and publication expectations for shared agents.
- Document who approves agents that write to Jira or Confluence.

**Why it matters.** Atlassian's safety guidance says autonomous agents have no user reviewing their actions, so their risks are greater. Principles agreed up front make later reviews consistent.

**Related best practices:** Restrict Who Can Create Agents; Choose the Right Agent Account; Add Guardrails and Limit Tools

**Sources**

- [Best practices to automate agents safely](https://support.atlassian.com/studio/docs/best-practices-to-automate-agents-safely/) — Atlassian (Atlassian docs)
- [Rovo agent permissions and governance](https://support.atlassian.com/rovo/docs/rovo-agent-permissions-and-governance/) — Atlassian (Atlassian docs)
---

## Planning

### Prepare Content for Rovo Answers

*Phase: Planning*

Rovo answers only from content people can already access, so the quality of that content sets the quality of answers.

- Keep Confluence pages detailed, complete and current.
- Archive or fix outdated pages that could be surfaced.
- Write each space in a single language where you can.
- Include specific values and categories that people will ask about.
- Favour slowly changing sources, such as an internal wiki, for the first knowledge use cases.

**Why it matters.** Atlassian notes results are strongest where content is detailed, current and in one language, and weakest where information is missing.

**Related best practices:** Choose Connectors by Search Quality; Review Permissions Before Rollout

**Sources**

- [Best practices for Rovo prompts](https://support.atlassian.com/organization-administration/docs/best-practices-for-atlassian-intelligence/) — Atlassian (Atlassian docs)
- [Unraveling Rovo search relevance](https://www.atlassian.com/blog/atlassian-engineering/unraveling-rovo-search) — Atlassian (Atlassian docs)

### Choose Connectors by Search Quality

*Phase: Planning*

Third-party apps reach Rovo through Teamwork Graph connectors, and the connector type affects search quality and cost.

- Compare synced (org level), synced (user level), direct and Smart Link types.
- Use org-level synced connectors where you need the highest search quality and accept the admin setup.
- Weigh storage location, compliance needs and the indexed objects allowance.
- Know that Smart Link connectors are the default and cannot be turned off by an admin.
- Upgrade by adding the org-level connector for an app, or downgrade by disconnecting it.

**Why it matters.** The connector page ties search quality to type and notes that only some types count toward the indexed objects allowance. The search engineering blog also describes ingestion versus federated search.

**Related best practices:** Review Permissions Before Rollout; Prepare Content for Rovo Answers

**Sources**

- [Teamwork Graph connector types](https://support.atlassian.com/organization-administration/docs/rovo-connector-types) — Atlassian (Atlassian docs)
- [Unraveling Rovo search relevance](https://www.atlassian.com/blog/atlassian-engineering/unraveling-rovo-search) — Atlassian (Atlassian docs)

### Review Permissions Before Rollout

*Phase: Planning*

Rovo respects existing permissions, which means over-shared content becomes easier to find.

- Audit spaces, projects and pages for broad or accidental access before enabling Rovo widely.
- Rely on the model that users only see what they can already access.
- Remember agents acting for a user inherit that user's access, including delete and comment rights.
- Tighten restricted content first rather than expecting Rovo to hide it.
- Check data-use policy before connecting third-party apps.

**Why it matters.** Atlassian says Rovo search applies permission checks at retrieval and again against the source product, and agents act on behalf of the user. Existing permission hygiene therefore decides what Rovo can reveal.

**Related best practices:** Choose Connectors by Search Quality; Share Only Content Agents Should Reach

**Sources**

- [Unraveling Rovo search relevance](https://www.atlassian.com/blog/atlassian-engineering/unraveling-rovo-search) — Atlassian (Atlassian docs)
- [Rovo agent permissions and governance](https://support.atlassian.com/rovo/docs/rovo-agent-permissions-and-governance/) — Atlassian (Atlassian docs)
- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)

### Plan a Phased Rollout

*Phase: Planning*

A staged rollout lets you learn from early users before wide release.

- Start with pilot teams and gather their feedback.
- Share sample prompts and conversation starters drawn from the use-case library.
- Teach basics such as action verbs, filters and @-tagging.
- Publish a short list of approved or recommended agents.
- Set a review date after each wave before expanding.

**Why it matters.** Atlassian's tips pages encourage starting from sample prompts and conversation starters, which suit a guided enablement plan.

**Related best practices:** Define Rovo Goals and Use Cases; Write Effective Rovo Prompts

**Sources**

- [Tips and tricks for using Rovo](https://www.atlassian.com/software/rovo/guides/end-user-guide/tips-and-tricks-for-using-rovo) — Atlassian (Atlassian docs)
- [Rovo AI Use Cases & Prompt Library](https://www.atlassian.com/software/rovo/use-cases) — Atlassian (Atlassian docs)

### Design Focused Single-Purpose Agents

*Phase: Planning*

Design each agent around one job before you build it.

- Name the role and the specific jobs the agent should do.
- Avoid overloading one agent, which makes it prioritise only some directions.
- Split complex work into subagents, each with its own trigger and instructions.
- Decide on the knowledge sources and tools it needs.
- Decide whether it is interactive or will run in automations.

**Why it matters.** The instructions guide says overloaded instructions can give inconsistent results and recommends giving each agent a specific job.

**Related best practices:** Write Short, Iterative Agent Instructions; Scope Agent Knowledge Sources

**Sources**

- [Write instructions for your Rovo agent](https://support.atlassian.com/rovo/docs/write-instructions-for-your-agent/) — Atlassian (Atlassian docs)
- [Knowledge sources for Rovo subagents](https://support.atlassian.com/rovo/docs/knowledge-sources-for-agents/) — Atlassian (Atlassian docs)

### Restrict Who Can Create Agents

*Phase: Planning*

Agent creation is open to everyone by default, which can crowd the directory.

- Use Rovo Studio settings to limit creators to selected groups or to org admins only.
- Limit visible and usable agents to the right audience by turning off open access where needed.
- Name editors and managers explicitly and keep that list small.
- Set the displayed author to a team for team-managed agents.
- Revisit the setting once your governance process is mature.

**Why it matters.** Atlassian documents that creation is open by default and can be limited to up to ten groups or org admins.

**Related best practices:** Set Agent Governance Principles; Retire Unused or Stale Agents

**Sources**

- [Rovo agent permissions and governance](https://support.atlassian.com/rovo/docs/rovo-agent-permissions-and-governance/) — Atlassian (Atlassian docs)
---

## Execution

### Write Effective Rovo Prompts

*Phase: Execution*

Clear, conversational prompts get better answers from Search and Chat.

- Start with a direct action verb such as create, draft or summarize.
- Write natural-language questions, not keyword lists.
- Include specifics such as a time frame, project, categories or values.
- Begin simply, then add detail in follow-up prompts.
- Review and edit AI output for accuracy before using it.

**Why it matters.** Both Atlassian prompt guides say vague or passive prompts produce broad responses and that you should iterate rather than overload the first prompt.

**Related best practices:** Use Filters, Tags and Actions; Iterate and Refine Responses

**Sources**

- [Best practices for Rovo prompts](https://support.atlassian.com/organization-administration/docs/best-practices-for-atlassian-intelligence/) — Atlassian (Atlassian docs)
- [Tips and tricks for using Rovo](https://www.atlassian.com/software/rovo/guides/end-user-guide/tips-and-tricks-for-using-rovo) — Atlassian (Atlassian docs)

### Use Filters, Tags and Actions

*Phase: Execution*

Rovo offers shortcuts that narrow results and turn answers into work.

- Narrow broad results by app, date, type and other filters.
- Tag people or teams with @ so Rovo knows exactly who you mean.
- Use actions in Chat and Agents to create or update work directly.
- Open Rovo Search from the browser address bar with the extension shortcut.
- Try conversation starters to discover capabilities.

**Why it matters.** The Atlassian tips page lists filters, @-tagging and actions as ways to reach outcomes faster.

**Related best practices:** Write Effective Rovo Prompts; Pick the Right Rovo Surface

**Sources**

- [Tips and tricks for using Rovo](https://www.atlassian.com/software/rovo/guides/end-user-guide/tips-and-tricks-for-using-rovo) — Atlassian (Atlassian docs)

### Iterate and Refine Responses

*Phase: Execution*

Treat Chat as a conversation rather than a single query.

- Rephrase a search when results miss the mark.
- Ask follow-up questions and explore what-if scenarios.
- Show an example of the tone or table format you want.
- Split complex requests into smaller tasks.
- Proofread the output and try different prompt variations.

**Why it matters.** Atlassian recommends iteration and splitting complex requests into smaller tasks.

**Related best practices:** Write Effective Rovo Prompts; Use Filters, Tags and Actions

**Sources**

- [Best practices for Rovo prompts](https://support.atlassian.com/organization-administration/docs/best-practices-for-atlassian-intelligence/) — Atlassian (Atlassian docs)
- [Tips and tricks for using Rovo](https://www.atlassian.com/software/rovo/guides/end-user-guide/tips-and-tricks-for-using-rovo) — Atlassian (Atlassian docs)

### Pick the Right Rovo Surface

*Phase: Execution*

Search, Chat, agents and in-app editing each suit different jobs.

- Use Search to find documents and work items across connected apps.
- Use Chat for summaries, ideas and drafting grounded in your data.
- Use in-app editing to adapt content for different audiences or tighten wording.
- Use an agent when the same task repeats and needs fixed instructions.
- Use Studio to build agents and AI-powered automations.

**Why it matters.** The What is Rovo page and the prompt guide describe different strengths for each surface, such as summarizing text-heavy pages or generating from a clear goal.

**Related best practices:** Define Rovo Goals and Use Cases; Design Focused Single-Purpose Agents

**Sources**

- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)
- [Best practices for Rovo prompts](https://support.atlassian.com/organization-administration/docs/best-practices-for-atlassian-intelligence/) — Atlassian (Atlassian docs)

### Write Short, Iterative Agent Instructions

*Phase: Execution*

Instructions define an agent's goals, limits and tone, and they take several revisions.

- Start short so changes are easy to evaluate.
- Define a role and list the specific jobs.
- Add context such as knowledge sources, tools and examples of sample output.
- Put the main agent's instructions in the Instructions field and use trigger plus instructions for subagents.
- Avoid blank or vague instructions like "be a helpful agent".

**Why it matters.** The Atlassian instructions page says shorter instructions are easier to revise and long ones are harder to troubleshoot, and the safety guide warns against vague prompts.

**Related best practices:** Design Focused Single-Purpose Agents; Add Guardrails and Limit Tools

**Sources**

- [Write instructions for your Rovo agent](https://support.atlassian.com/rovo/docs/write-instructions-for-your-agent/) — Atlassian (Atlassian docs)
- [Best practices to automate agents safely](https://support.atlassian.com/studio/docs/best-practices-to-automate-agents-safely/) — Atlassian (Atlassian docs)

### Add Guardrails and Limit Tools

*Phase: Execution*

Combine instruction guardrails with hard limits on what the agent can actually do.

- State what the agent can and cannot do and put guardrails at the top of the instructions.
- Give the agent only the tools its task needs.
- Duplicate an agent and remove extra tools for a purpose-built automation.
- Restrict agents to read-only actions when they only feed a later step.
- Authenticate only the third-party tools required.

**Why it matters.** Atlassian warns that guardrail instructions are suggestions with no guarantee of being followed, so tool limits matter.

**Related best practices:** Choose the Right Agent Account; Write Short, Iterative Agent Instructions; Share Only Content Agents Should Reach

**Sources**

- [Best practices to automate agents safely](https://support.atlassian.com/studio/docs/best-practices-to-automate-agents-safely/) — Atlassian (Atlassian docs)

### Choose the Right Agent Account

*Phase: Execution*

The account an agent runs under decides whose permissions it has.

- Use the user's account for interactive chat and personal assistance.
- Use the agent's own account for most automations, following least privilege.
- Know that a user's account in an automation can reach anything its creator can, including restricted content.
- Switch by cloning the agent and changing the access setting once admins enable defaults.
- Prefer own accounts so audit logs show actions under the agent's name.

**Why it matters.** Atlassian recommends the agent's own account for most automations to limit security risk and improve traceability.

**Related best practices:** Add Guardrails and Limit Tools; Share Only Content Agents Should Reach

**Sources**

- [Understand Rovo agent accounts](https://support.atlassian.com/studio/docs/understand-rovo-agent-accounts/) — Atlassian (Atlassian docs)
- [Best practices to automate agents safely](https://support.atlassian.com/studio/docs/best-practices-to-automate-agents-safely/) — Atlassian (Atlassian docs)

### Scope Agent Knowledge Sources

*Phase: Execution*

An agent's knowledge scope determines how relevant and safe its answers are.

- Narrow knowledge from all organizational knowledge to specific spaces, projects or a branch of a Confluence tree.
- Enable web search only if your org admin allows it and you need public sources.
- Use deep research only with custom knowledge and expect runs of up to 15 minutes.
- Plan for the limit of 30 deep research requests per user or automation per day.
- Remember subagents only show what the prompting user can see.

**Why it matters.** The knowledge sources page describes these scopes and limits, and permission-aware behavior.

**Related best practices:** Design Focused Single-Purpose Agents; Review Permissions Before Rollout

**Sources**

- [Knowledge sources for Rovo subagents](https://support.atlassian.com/rovo/docs/knowledge-sources-for-agents/) — Atlassian (Atlassian docs)

### Share Only Content Agents Should Reach

*Phase: Execution*

Agents with their own account can expose what they can access to everyone who uses them.

- Grant app, space and page access only for content you are comfortable making widely available.
- Ask an admin to grant app access or add the agent to groups.
- Limit who can use, view or edit the agent, since content shared with it reaches its managers and editors too.
- Turn off open access for sensitive agents and add users individually.
- Review granted access whenever the agent's purpose changes.

**Why it matters.** Atlassian says users of an agent can get information from anything it can access.

**Related best practices:** Choose the Right Agent Account; Add Guardrails and Limit Tools

**Sources**

- [Best practices to automate agents safely](https://support.atlassian.com/studio/docs/best-practices-to-automate-agents-safely/) — Atlassian (Atlassian docs)
- [Manage agents in your organization](https://support.atlassian.com/organization-administration/docs/manage-agents-in-your-organization/) — Atlassian (Atlassian docs)
- [Rovo agent permissions and governance](https://support.atlassian.com/rovo/docs/rovo-agent-permissions-and-governance/) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Test Agents with Evaluations

*Phase: Monitoring & Controlling*

Test before launch and after every change.

- Build a CSV dataset of up to 100 prompts, with expected responses where possible.
- Pick response accuracy, resolution rate or manual testing.
- Read the judge's reasoning for each prompt in conversation review.
- Compare versions of the agent after instruction changes.
- Use the debug view to see the subagent, tools and inputs behind a response.

**Why it matters.** Atlassian describes evaluations as a way to catch problems before launch and compare versions, and the debug view helps troubleshoot.

**Related best practices:** Review Live Conversations and Feedback; Write Short, Iterative Agent Instructions

**Sources**

- [Evaluate the performance of your Rovo agent](https://support.atlassian.com/rovo/docs/evaluate-the-performance-of-your-rovo-agent/) — Atlassian (Atlassian docs)
- [Debug responses from Rovo agents](https://support.atlassian.com/rovo/docs/debug-responses-from-rovo-agents/) — Atlassian (Atlassian docs)

### Review Live Conversations and Feedback

*Phase: Monitoring & Controlling*

Real conversations show where users get stuck.

- Have an admin enable live conversation review for the agent.
- Read transcripts to find drop-offs and answer-quality problems.
- Check thumbs ratings, comments and categories such as Inaccurate.
- Limit transcript access to creators and managers.
- Account for the privacy notice and the roughly 30-day retention.

**Why it matters.** The page says transcripts help monitor performance, find where users get stuck and confirm policy compliance.

**Related best practices:** Test Agents with Evaluations; Track Adoption and Impact Metrics

**Sources**

- [Review live conversations with your Rovo agent](https://support.atlassian.com/rovo/docs/review-live-conversations-with-your-rovo-agent/) — Atlassian (Atlassian docs)

### Track Adoption and Impact Metrics

*Phase: Monitoring & Controlling*

Admins can measure how Rovo is used and what it delivers.

- Open AI and Rovo > Overview in Atlassian Administration.
- Watch active users, interactions and agent runs over time.
- Remember metrics refresh every 48 to 72 hours.
- Export to CSV for reporting.
- Check credit consumption under Usage > Meters rather than relying on Overview.

**Why it matters.** Atlassian notes Overview can differ from platform usage, so credits should be checked separately.

**Related best practices:** Review Live Conversations and Feedback; Audit Agent Access and Activity

**Sources**

- [Gain insights into Rovo AI activity](https://support.atlassian.com/organization-administration/docs/gain-insights-into-rovo-ai-activity/) — Atlassian (Atlassian docs)

### Audit Agent Access and Activity

*Phase: Monitoring & Controlling*

Periodic reviews catch agents with more access than they need.

- Review agents under AI and Rovo > Agents in Atlassian Administration.
- Check app access and group memberships granted to each agent.
- Revoke access that is no longer needed.
- Use agent accounts so audit logs attribute changes to the agent.
- Review automations that use agents, including guardrails on the Use agent step.

**Why it matters.** Atlassian's admin pages describe granting and removing agent access, and the account guidance notes audit logs record agent-account changes under the agent.

**Related best practices:** Choose the Right Agent Account; Retire Unused or Stale Agents

**Sources**

- [Manage agents in your organization](https://support.atlassian.com/organization-administration/docs/manage-agents-in-your-organization/) — Atlassian (Atlassian docs)
- [Understand Rovo agent accounts](https://support.atlassian.com/studio/docs/understand-rovo-agent-accounts/) — Atlassian (Atlassian docs)
- [Best practices to automate agents safely](https://support.atlassian.com/studio/docs/best-practices-to-automate-agents-safely/) — Atlassian (Atlassian docs)
---

## Closure

### Retire Unused or Stale Agents

*Phase: Closure*

Ungoverned agent sprawl crowds directories and leaves unused access in place.

- Use agent usage data to find agents with few users or conversations.
- Contact the owner, then delete or restrict agents that are no longer needed.
- Remove the agent's app and group access when retiring it.
- Managers can delete the agent; restrict its visibility first if needed.
- Update documentation and tell users where to go instead.

**Why it matters.** Atlassian warns that open agent creation without governance can crowd the agent directory.

**Related best practices:** Audit Agent Access and Activity; Restrict Who Can Create Agents

**Sources**

- [Rovo agent permissions and governance](https://support.atlassian.com/rovo/docs/rovo-agent-permissions-and-governance/) — Atlassian (Atlassian docs)
- [Manage agents in your organization](https://support.atlassian.com/organization-administration/docs/manage-agents-in-your-organization/) — Atlassian (Atlassian docs)
- [Gain insights into Rovo AI activity](https://support.atlassian.com/organization-administration/docs/gain-insights-into-rovo-ai-activity/) — Atlassian (Atlassian docs)

### Run Rovo Lessons-Learned Reviews

*Phase: Closure*

Periodic reviews turn usage data into better practice.

- Compare outcomes with the goals you set at the start.
- Combine adoption metrics, feedback and evaluation results.
- Update prompt libraries and instruction templates with what worked.
- Decide which pilot agents to widen, rework or stop.
- Feed findings into the next rollout wave.

**Why it matters.** Atlassian provides adoption, impact and feedback data that supports such reviews.

**Related best practices:** Track Adoption and Impact Metrics; Retire Unused or Stale Agents

**Sources**

- [Gain insights into Rovo AI activity](https://support.atlassian.com/organization-administration/docs/gain-insights-into-rovo-ai-activity/) — Atlassian (Atlassian docs)
- [Review live conversations with your Rovo agent](https://support.atlassian.com/rovo/docs/review-live-conversations-with-your-rovo-agent/) — Atlassian (Atlassian docs)
- [Rovo AI Use Cases & Prompt Library](https://www.atlassian.com/software/rovo/use-cases) — Atlassian (Atlassian docs)
---

## Sources

- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)
- [Rovo AI Use Cases & Prompt Library](https://www.atlassian.com/software/rovo/use-cases) — Atlassian (Atlassian docs)
- [Unraveling Rovo search relevance](https://www.atlassian.com/blog/atlassian-engineering/unraveling-rovo-search) — Atlassian (Atlassian docs)
- [Rovo agent permissions and governance](https://support.atlassian.com/rovo/docs/rovo-agent-permissions-and-governance/) — Atlassian (Atlassian docs)
- [Best practices for Rovo prompts](https://support.atlassian.com/organization-administration/docs/best-practices-for-atlassian-intelligence/) — Atlassian (Atlassian docs)
