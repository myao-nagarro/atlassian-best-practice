# How the Atlassian solutions work together

Documented integrations between the solutions on the integration map. Each item lists its first-hand sources.

## Integrations

### Jira ↔ Confluence

*Link work and docs*

Jira work items can link to Confluence pages, and Confluence pages can reference and list Jira work items, so requirements and delivery stay connected.

**Sources**

- [Use Jira and Confluence together](https://support.atlassian.com/confluence-cloud/docs/use-jira-and-confluence-together/) — Atlassian (Atlassian docs)
- [Link work items to each other, or link to other information from work items](https://support.atlassian.com/jira-service-management-cloud/docs/link-issues-pages-and-app-content-from-the-issue-view/) — Atlassian (Atlassian docs)

### Jira ↔ Jira Service Management

*Escalate to developers*

Service agents can create a linked work item or escalate a request to a development team's Jira space; the agent keeps the customer conversation and is updated when the developer resolves it.

**Sources**

- [Create linked work items to collaborate with other Jira products](https://support.atlassian.com/jira-service-management-cloud/docs/create-linked-issues-to-collaborate-with-other-jira-products/) — Atlassian (Atlassian docs)
- [Escalate a work item to developers](https://support.atlassian.com/jira-service-management-cloud/docs/escalate-an-issue-to-developers/) — Atlassian (Atlassian docs)

### Jira Service Management ↔ Assets

*Asset records on requests*

Assets is the asset and configuration database in Jira Service Management; objects can be linked to work items such as incidents and requests.

**Sources**

- [What is Assets?](https://support.atlassian.com/jira-service-management-cloud/docs/get-started-with-assets-in-jira-service-management/) — Atlassian (Atlassian docs)
- [Connect Assets schemas with incidents](https://support.atlassian.com/jira-service-management-cloud/docs/connect-assets-schemas-with-incidents/) — Atlassian (Atlassian docs)

### Assets ↔ Jira

*Assets in Jira work items*

The Assets object field and the linked assets section let a Jira work item reference Assets objects, with the link visible from the object as well.

**Sources**

- [Assets in Jira vs Assets in Jira Service Management](https://support.atlassian.com/assets/docs/assets-in-jira-vs-assets-in-jira-service-management/) — Atlassian (Atlassian docs)
- [Link an asset to a work item](https://support.atlassian.com/jira-service-management-cloud/docs/link-an-asset-to-a-work-item/) — Atlassian (Atlassian docs)

### Assets ↔ Confluence

*Assets table on pages*

The Assets macro in Confluence Cloud shows a table of Assets objects on a page: choose the object schema, filter the objects with AQL and pick the attribute columns to display. Inserting or editing it requires Jira Service Management Premium or Enterprise.

**Sources**

- [Display your Assets data on a Confluence page](https://support.atlassian.com/confluence-cloud/docs/display-your-assets-data-on-a-confluence-page/) — Atlassian (Atlassian docs)
- [Showcase your Assets objects in Confluence Cloud](https://community.atlassian.com/forums/Jira-Service-Management-articles/Now-available-Showcase-your-Assets-objects-in-Confluence-Cloud/ba-p/2693143) — Atlassian Community (Atlassian blog)

### Jira Service Management ↔ Statuspage

*Incident status updates*

Statuspage incidents and Jira Service Management alerts can be connected, and stakeholder updates can be posted to a status page directly from a JSM incident.

**Sources**

- [Integrate with Statuspage](https://support.atlassian.com/jira-service-management-cloud/docs/integrate-with-statuspage/) — Atlassian (Atlassian docs)
- [Post stakeholder updates directly from incidents](https://support.atlassian.com/jira-service-management-cloud/docs/post-stakeholder-updates-directly-from-incidents/) — Atlassian (Atlassian docs)

### Jira ↔ Statuspage

*Link incidents to Jira*

Statuspage has a Jira integration that connects Statuspage incidents with Jira work.

**Sources**

- [Set up the Jira integration](https://support.atlassian.com/statuspage/docs/set-up-the-jira-software-integration/) — Atlassian (Atlassian docs)

### Jira ↔ Jira Product Discovery

*Ideas to delivery work*

From an idea's delivery panel you can create or link Jira epics and work items; a delivery progress bar shows their status back on the idea.

**Sources**

- [Link an idea to a Jira work item](https://support.atlassian.com/jira-product-discovery/docs/link-an-idea-to-a-jira-issue/) — Atlassian (Atlassian docs)
- [Integrate with other products and apps](https://support.atlassian.com/jira-product-discovery/docs/integrate-with-other-products-and-apps/) — Atlassian (Atlassian docs)

### Jira Product Discovery ↔ Confluence

*Specs and research links*

Confluence pages can be linked from ideas, and Confluence content can be used as insights and ideas in Jira Product Discovery.

**Sources**

- [Use Confluence with Jira Product Discovery](https://support.atlassian.com/jira-product-discovery/docs/use-confluence-with-jira-product-discovery/) — Atlassian (Atlassian docs)

### Jira ↔ Jira Align

*Jira connector sync*

Jira Align connects to Jira through a connector that maps Jira work types, such as epics to features, and syncs work between the two.

**Sources**

- [Jira Connector for Jira Align - Supported Jira Structures](https://support.atlassian.com/jira-align/kb/jira-connector-for-jira-align-supported-jira-structures/) — Atlassian (Atlassian docs)
- [How to force the sync of Jira data into Jira Align](https://support.atlassian.com/jira-align/kb/how-to-force-the-sync-of-jira-data-into-jira-align/) — Atlassian (Atlassian docs)

### Jira ↔ Loom

*Record video in work items*

Loom videos can be recorded or pasted into Jira Cloud work items, descriptions and comments, and appear in the work item's attachments.

**Sources**

- [Use Loom in Jira Cloud](https://support.atlassian.com/jira-software-cloud/docs/use-loom-in-jira-cloud/) — Atlassian (Atlassian docs)
- [Use Loom with Jira and Confluence](https://support.atlassian.com/loom/docs/use-loom-with-jira-and-confluence/) — Atlassian (Atlassian docs)

### Confluence ↔ Loom

*Record and embed video*

Loom can record from the Confluence toolbar, and pasted Loom links embed in pages as Smart Links.

**Sources**

- [Use Loom with Jira and Confluence](https://support.atlassian.com/loom/docs/use-loom-with-jira-and-confluence/) — Atlassian (Atlassian docs)

### Jira ↔ Trello

*Attach work items to cards*

Jira work items can be attached to Trello cards, showing details and allowing status changes from the card. Note that the older Jira Power-Up is being retired in favour of this built-in integration.

**Sources**

- [Use Jira in Trello](https://support.atlassian.com/trello/docs/using-the-jira-power-up) — Atlassian (Atlassian docs)

### Jira Service Management ↔ Confluence

*Knowledge base articles*

A Confluence space, folder or pages can be linked as the knowledge base of a service project, so articles appear in the help center and search.

**Sources**

- [Link a Confluence source to your knowledge base](https://support.atlassian.com/jira-service-management-cloud/docs/link-confluence-spaces-to-your-service-project/) — Atlassian (Atlassian docs)

### Rovo ↔ Jira

*Rovo Chat and Search*

Rovo Chat is available in Jira, and Rovo Search combines Jira results with other connected apps while respecting permissions.

**Sources**

- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)

### Rovo ↔ Confluence

*Rovo Chat and Search*

Rovo Chat is available in Confluence, and Rovo Search includes Confluence content in its results.

**Sources**

- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)

### Rovo ↔ Jira Service Management

*Rovo in service work*

Rovo Chat is available in Jira Service Management, and JSM is listed among Rovo connectors.

**Sources**

- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)
- [Available Rovo Connectors](https://www.atlassian.com/software/rovo/connectors) — Atlassian (Atlassian docs)

### Rovo ↔ Jira Product Discovery

*Rovo Chat in discovery*

Rovo Chat is available in Jira Product Discovery.

**Sources**

- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)

### Rovo ↔ Trello

*Search Trello cards*

Trello is listed as a Rovo connector so cards and tasks can be found through Rovo Search.

**Sources**

- [Available Rovo Connectors](https://www.atlassian.com/software/rovo/connectors) — Atlassian (Atlassian docs)

### Guard ↔ Jira

*SSO and data policies*

Atlassian Guard Standard covers SAML SSO, data security policies and audit logs for Jira; Premium adds data classification.

**Sources**

- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

### Guard ↔ Confluence

*SSO and data policies*

Atlassian Guard covers SAML SSO, data security policies, audit logs and, on Premium, data classification and content scanning for Confluence.

**Sources**

- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

### Guard ↔ Jira Service Management

*SSO and data policies*

Atlassian Guard Standard covers SAML SSO, data security policies and audit logs for Jira Service Management.

**Sources**

- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

### Guard ↔ Trello

*Managed accounts and SSO*

Atlassian Guard Standard lists Trello among the products where SAML SSO and security policies apply.

**Sources**

- [Atlassian Guard Pricing](https://www.atlassian.com/software/guard/pricing) — Atlassian (Atlassian docs)
- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

### Guard ↔ Statuspage

*SSO for Statuspage*

Atlassian Guard Standard lists Statuspage among the products covered by SAML SSO and managed-user policies.

**Sources**

- [Atlassian Guard Pricing](https://www.atlassian.com/software/guard/pricing) — Atlassian (Atlassian docs)

### Guard ↔ Jira Product Discovery

*SSO for discovery*

SAML SSO under Atlassian Guard Standard covers Jira Product Discovery.

**Sources**

- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

### Guard ↔ Jira Align

*SSO for Jira Align*

SAML SSO under Atlassian Guard Standard covers Jira Align.

**Sources**

- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

### Guard ↔ Rovo

*Mobile app policies*

Guard Standard mobile app policies apply to the Rovo mobile app, alongside Jira Cloud and Confluence Cloud.

**Sources**

- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

## Across the platform

### AI across products

Applies to: Jira, Confluence, Jira Service Management, Jira Product Discovery, Trello, Loom.

Rovo Chat is available in Jira, Jira Service Management, Jira Product Discovery and Confluence. Rovo Search combines results from Atlassian apps and connected third-party apps and respects existing permissions. Connectors list JSM and Trello, and Loom transcripts are searchable.

**Sources**

- [What is Rovo?](https://support.atlassian.com/rovo/docs/what-is-rovo/) — Atlassian (Atlassian docs)
- [Available Rovo Connectors](https://www.atlassian.com/software/rovo/connectors) — Atlassian (Atlassian docs)

### Central identity and SSO

Applies to: Jira, Jira Service Management, Jira Product Discovery, Jira Align, Confluence, Trello, Statuspage.

Atlassian Guard Standard SAML single sign-on applies to Jira, Jira Service Management, Jira Product Discovery, Jira Align, Confluence, Bitbucket, Trello and Statuspage. Data security policies and audit logs apply to Jira, Jira Service Management and Confluence only.

**Sources**

- [Atlassian Guard app and plan availability](https://support.atlassian.com/security-and-access-policies/docs/atlassian-guard-product-and-plan-availability/) — Atlassian (Atlassian docs)

