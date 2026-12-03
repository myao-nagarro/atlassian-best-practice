# Assets Best Practices

## Introduction

Assets is the asset, configuration management and CMDB app available in Jira Service Management Cloud, where objects described by attributes and references are organized into object schemas. It depends on Jira Service Management for its core ITSM use: linking objects to requests, incidents, problems and changes so agents can see what is affected. This page collects practices for planning, populating and maintaining a trustworthy repository.

> Assets depends on Jira Service Management.

---

## Initiation

### Start Assets with One Problem

*Phase: Initiation*

A configuration database fails when it tries to hold everything at once. Atlassian advises tying the first release to a single, concrete problem.

- Pick one pain point, such as slow incident diagnosis or unpredictable change outcomes.
- Map the services tied to that problem first, then add only the assets that support it.
- Treat Assets as a "single pane of glass" for data you actually use, not a copy of every system.
- Include a data item only if an ITSM practice consumes it.
- Grow in small increments that are easy to verify, and write down the success measure for each increment.

**Why it matters.** Atlassian names scope creep as a common cause of CMDB failure and recommends incremental build-up around one problem. A narrow first scope also keeps data quality reachable.

**Related best practices:** Name a CMDB Owner and Data Owners; Separate Catalog from Inventory Types; Start with Service Design, Not Request Types

**Sources**

- [7 practical ways to avoid CMDB failure](https://www.atlassian.com/blog/jira-service-management/how-to-avoid-cmdb-failure) — Atlassian (Atlassian docs)
- [What Is CMDB? Configuration Management Database](https://www.atlassian.com/itsm/it-asset-management/cmdb) — Atlassian (Atlassian docs)
- [ITIL 4 Practitioner: Service Configuration Management](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-practitioner-service-configuration-management-3800) — PeopleCert (ITIL)

### Name a CMDB Owner and Data Owners

*Phase: Initiation*

Accurate records need people who are accountable for them. Settle ownership before the first import.

- Appoint one overall owner for the Assets practice (configuration or asset management lead).
- Name a data owner per object type or schema, for example network, endpoints, services.
- Consider splitting data by owner so each team maintains its own part, with references linking the parts for a combined view.
- Record the owner of each object in an attribute; owner fields change less often than most others.
- Agree who approves new object types, attributes and data sources.

**Why it matters.** Atlassian suggests identifying contributors early and letting teams own their own data, linked together for a high-level view. Named owners keep records maintained after go-live.

**Related best practices:** Layer Permissions by Product and Schema Role; Design the Operating Model First; Control Assets Data Sources and Access

**Sources**

- [7 practical ways to avoid CMDB failure](https://www.atlassian.com/blog/jira-service-management/how-to-avoid-cmdb-failure) — Atlassian (Atlassian docs)
- [IT Asset Management Best Practices](https://www.atlassian.com/itsm/it-asset-management/best-practices) — Atlassian (Atlassian docs)
- [ITIL 4 Practitioner: Service Configuration Management](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-practitioner-service-configuration-management-3800) — PeopleCert (ITIL)

### Confirm JSM Dependency and Usage Budget

*Phase: Initiation*

Assets is delivered with Jira Service Management and its value in service operations comes from linking objects to JSM work. Confirm the prerequisites before committing.

- Check that your site, plan and edition include Assets and that the project you will link is a JSM project.
- Remember that linking objects to requests, incidents, problems and changes is the capability JSM adds.
- Estimate the object count for the planned scope; usage is measured per object, not per attribute.
- Review included allowance, current usage and forecast in Atlassian Administration.
- Put the cost of additional capacity into the business case.

**Why it matters.** Atlassian documents Assets as available from any Jira app, with JSM adding links to requests, incidents, problems and changes, and bills extra capacity by object count. Early checks avoid surprises.

**Related best practices:** Start Assets with One Problem; Monitor Object Usage and Growth; Start with Service Design, Not Request Types

**Sources**

- [What is Assets?](https://support.atlassian.com/assets/docs/what-is-assets-in-jira-service-management-cloud/) — Atlassian (Atlassian docs)
- [How Assets object usage works](https://support.atlassian.com/assets/docs/what-is-feature-usage-and-how-it-works/) — Atlassian (Atlassian docs)
- [Manage Assets usage and limits](https://support.atlassian.com/assets/docs/increase-the-usage-limit-for-assets/) — Atlassian (Atlassian docs)
---

## Planning

### Separate Catalog from Inventory Types

*Phase: Planning*

Design the schema so every fact is stored once. Atlassian's ITAM guide uses two parent types.

- A models (catalog) parent holds shared specifications that rarely change.
- An inventory parent holds the items you own: serial number, owner, purchase date.
- Create children (laptops, servers, printers) under each parent, and reference the model from each asset instead of copying specs.
- Enable inheritance before creating children; it cannot be switched on later for a type that has children.
- Mark pure grouping parents as abstract so they hold attributes but no objects.
- Put shared attributes on the parent and specific ones on the child.
- Use consistent names so duplicates are easy to spot.

**Why it matters.** Atlassian recommends tracking only important data, never storing the same object twice, and using references to models. This keeps the schema extensible and consistent.

**Related best practices:** Stay Within Recommended Schema Limits; Define Object Statuses and Lifecycle; Control Assets Data Sources and Access

**Sources**

- [Building an object schema for IT Asset Management (ITAM)](https://support.atlassian.com/assets/docs/building-an-object-schema-for-it-assets-management-itam/) — Atlassian (Atlassian docs)
- [Recommended data structure for an Assets schema](https://support.atlassian.com/assets/docs/recommended-data-structure-for-an-assets-schema/) — Atlassian (Atlassian docs)
- [Optimize your schemas for usage](https://support.atlassian.com/assets/docs/optimize-your-schemas-for-usage/) — Atlassian (Atlassian docs)

### Stay Within Recommended Schema Limits

*Phase: Planning*

Assets behaves like a database and performs best with a deliberate structure. Atlassian publishes recommended limits; plan the design inside them.

| Element | Recommendation |
|---|---|
| Attributes per object type | 35 or fewer (simple types) |
| Textarea attributes per object | 2 (5,000 characters each) |
| User and group attributes | 1 each, up to 20 users |
| Reference attributes per object | 3 |
| Linked objects per reference | 10 |

- Store a detail as an attribute only if it needs no owner, lifecycle or reporting of its own; otherwise make it an object type.
- Split heavy types instead of adding attributes.
- Fixed technical limits apply regardless of plan.

**Why it matters.** Atlassian strongly recommends these limits to avoid performance and reliability problems, and notes that fixed technical limits apply to every site. Designing within them avoids later rework.

**Related best practices:** Separate Catalog from Inventory Types; Plan AQL and Filter Strategy; Tune Automation for Performance

**Sources**

- [Recommended data structure for an Assets schema](https://support.atlassian.com/assets/docs/recommended-data-structure-for-an-assets-schema/) — Atlassian (Atlassian docs)
- [Optimize your schemas for usage](https://support.atlassian.com/assets/docs/optimize-your-schemas-for-usage/) — Atlassian (Atlassian docs)
- [Manage Assets usage and limits](https://support.atlassian.com/assets/docs/increase-the-usage-limit-for-assets/) — Atlassian (Atlassian docs)

### Define Object Statuses and Lifecycle

*Phase: Planning*

Give every asset class a clear lifecycle so reports and automation can rely on it.

- Add a status attribute to each object type that has a lifecycle (for example ordered, in use, in repair, retired).
- Use the three status categories (active, pending, inactive) consistently so queries and rules can target a category.
- Prefer global statuses for states shared across schemas, and schema-specific ones for local states.
- Statuses carry a system name used in AQL and automation, so choose stable names.
- Update an existing object when its state changes instead of creating another; model history deliberately if needed.
- Pair status with owner, location and assignment attributes.

**Why it matters.** Atlassian defines status as an object attribute with active, pending and inactive categories and recommends updating current state in place. A defined lifecycle underpins retirement and reporting.

**Related best practices:** Automate Object Lifecycle and Links; Retire Objects Deliberately; Separate Catalog from Inventory Types

**Sources**

- [What is a status?](https://support.atlassian.com/assets/docs/what-is-a-status/) — Atlassian (Atlassian docs)
- [Building an object schema for IT Asset Management (ITAM)](https://support.atlassian.com/assets/docs/building-an-object-schema-for-it-assets-management-itam/) — Atlassian (Atlassian docs)
- [Optimize your schemas for usage](https://support.atlassian.com/assets/docs/optimize-your-schemas-for-usage/) — Atlassian (Atlassian docs)
- [ISO/IEC 19770-1:2017 - Information technology — IT asset management — Part 1: IT asset management systems — Requirements](https://www.iso.org/standard/68531.html) — ISO (ISO)

### Layer Permissions by Product and Schema Role

*Phase: Planning*

Design the access model in layers rather than ad hoc grants.

- Grant the product role first (Assets user, app admin), then schema roles, and use object type roles only for finer control.
- Keep App admin to a small group; it gives manager rights on every schema.
- Know the schema roles: object viewer, user, developer, manager. Reserve manager for owners of the schema design.
- Check new schemas, because groups with Assets access are added as developers automatically.
- Beware object type overrides: a type-level role can reduce a person's access to that type.
- Jira issue permissions govern Assets object fields, so anyone who can edit an issue can change linked objects.

**Why it matters.** Atlassian describes product, schema and object type roles that stack, with App admin implicitly managing every schema. A designed model limits who can change structure and data.

**Related best practices:** Name a CMDB Owner and Data Owners; Audit Schema Access Regularly; Secure Customer Access and Intake

**Sources**

- [Assets roles and permissions](https://support.atlassian.com/assets/docs/what-are-roles/) — Atlassian (Atlassian docs)
- [Add users or groups to an object schema role](https://support.atlassian.com/assets/docs/add-users-or-groups-to-an-object-schema-role/) — Atlassian (Atlassian docs)
- [What are object schemas?](https://support.atlassian.com/assets/docs/what-are-object-schemas/) — Atlassian (Atlassian docs)

### Plan AQL and Filter Strategy

*Phase: Planning*

Searches, custom fields and automation all use AQL, so design attributes with the queries in mind.

- Reference attributes by their schema name; AQL uses the entity name, not the display name, and an unknown attribute makes the query invalid.
- Use dot notation to follow references, but each extra dot adds cost; keep paths short.
- Sort by a single attribute that appears in the results.
- Use the object key for reliable single-object lookups and == when case matters.
- Use placeholders and functions (current user, current project) so one query serves many contexts.
- Save the queries you reuse and document them with the schema.

**Why it matters.** Atlassian explains that AQL names must match the schema exactly and that deep dot paths add cost. Planning queries up front keeps fields, automation and searches fast and predictable.

**Related best practices:** Link Objects to Requests and Changes; Stay Within Recommended Schema Limits; Use Queues, Not Custom Dashboards

**Sources**

- [Using Assets Query Language (AQL) syntax](https://support.atlassian.com/assets/docs/use-assets-query-language-aql/) — Atlassian (Atlassian docs)
- [Assets custom field scalability](https://support.atlassian.com/assets/docs/assets-custom-field-scalability/) — Atlassian (Atlassian docs)
- [Manage object schemas](https://support.atlassian.com/assets/docs/manage-object-schemas/) — Atlassian (Atlassian docs)
---

## Execution

### Import with Stable IDs on a Schedule

*Phase: Execution*

Imports should update existing objects rather than create look-alikes.

- Map a stable identifier (employee ID, vendor ID, location code, serial number) as the key so reruns update objects.
- Clean and reconcile source data before import; if you use Data Manager, export or import the cleansed result.
- Create a schedule from the schema's Imports settings (once, daily, weekly or monthly) and keep the owner active, since a schedule is disabled if its owner loses access.
- Test with a small extract, then enable the full mapping.
- Start with one authoritative source per object type.

**Why it matters.** Atlassian warns that missing stable identifiers create duplicate objects and supports scheduled imports tied to an owner with permissions. Reliable keys and schedules keep data current.

**Related best practices:** Reconcile Sources in Data Manager; Measure and Correct Data Quality; Model Services and CIs in Assets

**Sources**

- [Import your data into Assets](https://support.atlassian.com/assets/docs/import-your-data-into-assets/) — Atlassian (Atlassian docs)
- [Schedule an Assets import](https://support.atlassian.com/assets/docs/schedule-an-assets-import/) — Atlassian (Atlassian docs)
- [Optimize your schemas for usage](https://support.atlassian.com/assets/docs/optimize-your-schemas-for-usage/) — Atlassian (Atlassian docs)

### Reconcile Sources in Data Manager

*Phase: Execution*

When several tools describe the same device or person, merge them before they reach Assets. Data Manager follows a staged pipeline.

1. Connect each system through a data source (adapter).
2. Transform values into consistent formats.
3. Cleanse by removing unneeded records.
4. Merge into one golden record per object.
5. Import the result into an object schema.

- Set data source and attribute priorities so conflicts resolve predictably.
- Map and cleanse every source in an object class before merging; a merge covers all sources in the class.
- Automate recurring merges with the Cleanse and Import client.
- Check plan and permission requirements first.

**Why it matters.** Atlassian describes connect, transform, cleanse, reconcile and import stages with source priorities deciding conflicts. Reconciling first yields one trusted record per object.

**Related best practices:** Import with Stable IDs on a Schedule; Measure and Correct Data Quality; Roll Out Discovery Incrementally

**Sources**

- [Learn about Assets Data Manager](https://support.atlassian.com/assets/docs/connect-cleanse-reconcile-data-with-assets-data-manager/) — Atlassian (Atlassian docs)
- [Merge your data](https://support.atlassian.com/assets/docs/import-your-data/) — Atlassian (Atlassian docs)
- [Configure Cleansing Rules](https://support.atlassian.com/assets/docs/configure-cleansing-rules/) — Atlassian (Atlassian docs)

### Roll Out Discovery Incrementally

*Phase: Execution*

Network discovery keeps hardware and software records fresh, but scans must be tuned.

- Run one Discovery instance per network and begin with a few IP ranges spread across the day.
- Widen ranges gradually and test the limits; very large ranges can exhaust memory.
- Expect slower scans when ping is blocked, since each address is attempted.
- Keep parallel scan threads to about two per CPU core.
- Add agents for devices that are not always online, and a collector for remote networks.
- Credentials are encrypted and cannot be migrated, so re-enter them on new instances.
- Send results to Assets and reconcile them with other sources.

**Why it matters.** Atlassian recommends starting small and expanding ranges and threads gradually, and notes agentless scans miss offline systems. Incremental rollout avoids overload and gaps.

**Related best practices:** Reconcile Sources in Data Manager; Measure and Correct Data Quality; Model Services and CIs in Assets

**Sources**

- [Assets Discovery](https://confluence.atlassian.com/assetapps/assets-discovery-1168848103.html) — Atlassian (Atlassian docs)
- [Learn about Assets Data Manager](https://support.atlassian.com/assets/docs/connect-cleanse-reconcile-data-with-assets-data-manager/) — Atlassian (Atlassian docs)
- [7 practical ways to avoid CMDB failure](https://www.atlassian.com/blog/jira-service-management/how-to-avoid-cmdb-failure) — Atlassian (Atlassian docs)

### Link Objects to Requests and Changes

*Phase: Execution*

Linking assets to work is what makes the CMDB useful in JSM: agents see what is affected before they act.

- Create an Assets object custom field per object type you want to link and add it to the right screens and request types.
- Adding an object creates a two-way link, so each object shows its connected work items for impact and root cause analysis.
- Use AQL filters so the field offers only relevant objects (for example the requester's own devices).
- Enable multiple objects only when needed; a field holds up to 200.
- Use the field in forms, queues, SLAs and reports, and for incidents and changes.
- Remember Jira issue permissions control edits to linked objects.

**Why it matters.** Atlassian documents two-way links between objects and work items and recommends AQL filters and narrower object types to keep fields scalable. Linked data speeds triage and risk review.

**Related best practices:** Plan AQL and Filter Strategy; Automate Object Lifecycle and Links; Match Change Rigor to Risk; Manage Problems and Known Errors

**Sources**

- [Create an Assets object custom field](https://support.atlassian.com/assets/docs/set-up-the-assets-object-field/) — Atlassian (Atlassian docs)
- [Assets custom field scalability](https://support.atlassian.com/assets/docs/assets-custom-field-scalability/) — Atlassian (Atlassian docs)
- [Connect Assets schemas with changes](https://support.atlassian.com/jira-service-management-cloud/docs/connect-assets-schemas-with-changes/) — Atlassian (Atlassian docs)
- [Connect Assets schemas with incidents](https://support.atlassian.com/jira-service-management-cloud/docs/connect-assets-schemas-with-incidents/) — Atlassian (Atlassian docs)

### Automate Object Lifecycle and Links

*Phase: Execution*

Use Jira automation to keep objects and work aligned instead of relying on manual updates.

- Use object created or updated triggers; the triggering object is available directly in the rule.
- For scheduled or manual triggers, use a Lookup objects action with an AQL query and refer to the returned ID.
- Build object links into notifications or work item text from the ID.
- Update status or ownership when a related request or change closes.
- Run as a named user with proper permissions, and stagger scheduled rules.
- Name each rule, give it an owner and review the audit log.

**Why it matters.** Atlassian shows Lookup objects with AQL for scheduled rules and direct object IDs for object triggers. Automation keeps records current but needs ownership and review.

**Related best practices:** Define Object Statuses and Lifecycle; Link Objects to Requests and Changes; Tune Automation for Performance

**Sources**

- [Add an Assets object URL to a Jira work item with Automation](https://support.atlassian.com/jira/kb/add-an-assets-object-url-to-a-jira-work-item-with-automation/) — Atlassian (Atlassian docs)
- [Using Assets Query Language (AQL) syntax](https://support.atlassian.com/assets/docs/use-assets-query-language-aql/) — Atlassian (Atlassian docs)
- [What is a status?](https://support.atlassian.com/assets/docs/what-is-a-status/) — Atlassian (Atlassian docs)
---

## Monitoring & Controlling

### Monitor Object Usage and Growth

*Phase: Monitoring & Controlling*

Assets usage is metered by object count, so growth should be watched like any capacity metric.

- After each schema or import change, check the count under Assets settings, App usage, or in Atlassian Administration under Usage, Meters.
- Investigate sudden growth: duplicates from imports or over-granular object types often explain it.
- Compare against the included allowance and your forecast, and set an owner for the review.
- Remember attributes do not count separately, but fixed technical limits do not change with purchased capacity.
- If the schema reflects what you truly need to track, raising the limit may be better than a redesign.

**Why it matters.** Atlassian says to check object counts after schema changes and to fix structural causes before buying more capacity. Regular checks avoid cost and performance surprises.

**Related best practices:** Confirm JSM Dependency and Usage Budget; Measure and Correct Data Quality; Tune Automation for Performance

**Sources**

- [How Assets object usage works](https://support.atlassian.com/assets/docs/what-is-feature-usage-and-how-it-works/) — Atlassian (Atlassian docs)
- [Manage Assets usage and limits](https://support.atlassian.com/assets/docs/increase-the-usage-limit-for-assets/) — Atlassian (Atlassian docs)
- [Optimize your schemas for usage](https://support.atlassian.com/assets/docs/optimize-your-schemas-for-usage/) — Atlassian (Atlassian docs)

### Audit Schema Access Regularly

*Phase: Monitoring & Controlling*

Roles drift as people and groups change; review them on a schedule.

- List who holds App admin and keep it to a small group.
- Review schema manager and developer groups per schema, including groups added automatically.
- Check object type overrides that unintentionally lower or raise access.
- Review who owns import schedules, since a schedule is disabled when its owner loses permission.
- Confirm that portal users have only the view access they need.
- Record each review with date, reviewer and changes made.

**Why it matters.** Atlassian documents implicit manager rights for App admin, automatic developer grants and type-level overrides. Periodic audits catch drift before it becomes a security or data risk.

**Related best practices:** Layer Permissions by Product and Schema Role; Name a CMDB Owner and Data Owners; Secure Customer Access and Intake

**Sources**

- [Assets roles and permissions](https://support.atlassian.com/assets/docs/what-are-roles/) — Atlassian (Atlassian docs)
- [Add users or groups to an object schema role](https://support.atlassian.com/assets/docs/add-users-or-groups-to-an-object-schema-role/) — Atlassian (Atlassian docs)
- [Schedule an Assets import](https://support.atlassian.com/assets/docs/schedule-an-assets-import/) — Atlassian (Atlassian docs)

### Measure and Correct Data Quality

*Phase: Monitoring & Controlling*

Aim for high accuracy rather than perfection; perfectionism often stalls CMDB projects. Measure it and fix causes.

- Track completeness (owner, status, location filled), duplicates and stale records per object type.
- Review cleansing rules and source priorities when data looks wrong; defaults exclude old or null keys and duplicate keys.
- Compare Assets with discovery and other sources to find drift.
- Create corrective actions and fix the source, not just the object.
- Use automation rules to enforce standard formats.
- Report the metrics to data owners monthly.

**Why it matters.** Atlassian advises high but not perfect accuracy, corrective actions for errors and standard formats, and Data Manager adds cleansing and merge rules. Measurement shows where trust is eroding.

**Related best practices:** Reconcile Sources in Data Manager; Import with Stable IDs on a Schedule; Name a CMDB Owner and Data Owners

**Sources**

- [7 practical ways to avoid CMDB failure](https://www.atlassian.com/blog/jira-service-management/how-to-avoid-cmdb-failure) — Atlassian (Atlassian docs)
- [Configure Cleansing Rules](https://support.atlassian.com/assets/docs/configure-cleansing-rules/) — Atlassian (Atlassian docs)
- [IT Asset Management Best Practices](https://www.atlassian.com/itsm/it-asset-management/best-practices) — Atlassian (Atlassian docs)
- [ISO/IEC 19770-1:2017 - Information technology — IT asset management — Part 1: IT asset management systems — Requirements](https://www.iso.org/standard/68531.html) — ISO (ISO)
---

## Closure

### Retire Objects Deliberately

*Phase: Closure*

Assets has no archive state, so retirement needs a rule set.

- Move objects to an inactive status first and keep them while the record has audit, warranty or incident-history value.
- Define how long each object type is kept after retirement and who approves deletion.
- Delete only after that period; deletion is permanent and reduces object count.
- Confirm no references or open work items point to the object before deleting.
- Deleted and sandbox objects are not counted toward usage.
- Record the disposal in your asset process (date, method, approver).

**Why it matters.** Atlassian states Assets does not offer archiving and that deletion is permanent, so decisions about purpose and retention should come first. A rule avoids losing history or keeping dead data.

**Related best practices:** Define Object Statuses and Lifecycle; Review Schema and Capture Lessons; Run Blameless Post-Incident Reviews

**Sources**

- [Optimize your schemas for usage](https://support.atlassian.com/assets/docs/optimize-your-schemas-for-usage/) — Atlassian (Atlassian docs)
- [What is a status?](https://support.atlassian.com/assets/docs/what-is-a-status/) — Atlassian (Atlassian docs)
- [ISO/IEC 19770-1:2017 - Information technology — IT asset management — Part 1: IT asset management systems — Requirements](https://www.iso.org/standard/68531.html) — ISO (ISO)

### Review Schema and Capture Lessons

*Phase: Closure*

At the end of a phase or project, clean up the model and record what you learned.

- Check each object type: if nothing references it and nobody uses it, retire or merge it.
- Fold near-duplicate types into one, and turn details that never need their own owner into attributes.
- Review non-IT schemas such as vendors, contracts and locations too.
- Update the documentation of types, attributes and relationships so newcomers can onboard.
- Hold a retrospective on imports, ownership and data quality, and log changes to the backlog.
- Feed findings into the next increment's scope.

**Why it matters.** Atlassian recommends reviewing what you track, reusing types and documenting object types, attributes and relationships. A closing review keeps the schema lean and maintainable.

**Related best practices:** Retire Objects Deliberately; Start Assets with One Problem; Run Blameless Post-Incident Reviews

**Sources**

- [Optimize your schemas for usage](https://support.atlassian.com/assets/docs/optimize-your-schemas-for-usage/) — Atlassian (Atlassian docs)
- [Recommended data structure for an Assets schema](https://support.atlassian.com/assets/docs/recommended-data-structure-for-an-assets-schema/) — Atlassian (Atlassian docs)
- [7 practical ways to avoid CMDB failure](https://www.atlassian.com/blog/jira-service-management/how-to-avoid-cmdb-failure) — Atlassian (Atlassian docs)
---

## Sources

- [What is Assets?](https://support.atlassian.com/assets/docs/what-is-assets-in-jira-service-management-cloud/) — Atlassian (Atlassian docs)
- [Building an object schema for IT Asset Management (ITAM)](https://support.atlassian.com/assets/docs/building-an-object-schema-for-it-assets-management-itam/) — Atlassian (Atlassian docs)
- [Learn about Assets Data Manager](https://support.atlassian.com/assets/docs/connect-cleanse-reconcile-data-with-assets-data-manager/) — Atlassian (Atlassian docs)
- [ITIL 4 Practitioner: Service Configuration Management](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-practitioner-service-configuration-management-3800) — PeopleCert (ITIL)
