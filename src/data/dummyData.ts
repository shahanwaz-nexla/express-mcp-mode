export const currentUser = {
  name: "Alex Johnson",
  email: "alex@nexla.com",
  org: "Acme Corp",
  avatar: "AJ",
};

export interface ChatSession {
  id: string;
  title: string;
  timestamp: string;
  group: "Today" | "Yesterday" | "Last 7 days";
}

export const chatSessions: ChatSession[] = [
  { id: "1", title: "Salesforce to Snowflake sync", timestamp: "10 min ago", group: "Today" },
  { id: "2", title: "Revenue pipeline analysis", timestamp: "2 hours ago", group: "Today" },
  { id: "3", title: "Customer churn extraction", timestamp: "Yesterday", group: "Yesterday" },
  { id: "4", title: "HubSpot contact enrichment", timestamp: "Yesterday", group: "Yesterday" },
  { id: "5", title: "Google Analytics to BigQuery", timestamp: "3 days ago", group: "Last 7 days" },
  { id: "6", title: "Invoice extraction from PDFs", timestamp: "5 days ago", group: "Last 7 days" },
  { id: "7", title: "Stripe subscription pipeline", timestamp: "6 days ago", group: "Last 7 days" },
  { id: "8", title: "Zendesk ticket analytics", timestamp: "7 days ago", group: "Last 7 days" },
];

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  toolUse?: { label: string; status: "loading" | "done" };
}

export const dummyConversation: ChatMessage[] = [
  { id: "m1", role: "user", content: "I want to sync my Salesforce contacts to Snowflake" },
  { id: "m2", role: "assistant", content: "I can help you set that up. Let me check your connected credentials...", toolUse: { label: "Checking credentials...", status: "done" } },
  { id: "m3", role: "assistant", content: "I found your Salesforce connection. Here's what I'll create:\n\n- **Source:** Salesforce Contacts object\n- **Destination:** Snowflake CONTACTS table\n- **Schedule:** Daily at 2am UTC\n\nDoes this look right?" },
  { id: "m4", role: "user", content: "Yes, looks good. Can you also add a filter for contacts created in the last 90 days?" },
  { id: "m5", role: "assistant", content: "Sure! I've updated the pipeline with a filter for contacts created in the last 90 days.\n\nThe pipeline is now configured and ready to run." },
  { id: "m6", role: "assistant", content: "Here's a summary of your pipeline:\n\n```\nSource: Salesforce Contacts\nFilter: CreatedDate >= 90 days ago\nDestination: Snowflake.PUBLIC.CONTACTS\nSchedule: Daily @ 02:00 UTC\n```\n\nYou can view the pipeline details in the canvas panel →" },
];

export interface MCPCard {
  id: string;
  name: string;
  description: string;
  category: string;
  tools: number;
  connected: boolean;
  icon: string;
}

export const mcpCards: MCPCard[] = [
  { id: "1", name: "Salesforce", description: "Access CRM data, contacts, and opportunities", category: "CRM", tools: 18, connected: true, icon: "SF" },
  { id: "2", name: "Snowflake", description: "Query and write to your data warehouse", category: "Data", tools: 12, connected: true, icon: "SF" },
  { id: "3", name: "Google Analytics", description: "Pull web analytics and conversion data", category: "Analytics", tools: 8, connected: true, icon: "GA" },
  { id: "4", name: "Slack", description: "Send messages and read channel history", category: "Communication", tools: 10, connected: false, icon: "SL" },
  { id: "5", name: "GitHub", description: "Read repos, PRs, issues and code", category: "DevTools", tools: 15, connected: false, icon: "GH" },
  { id: "6", name: "Notion", description: "Read and write Notion pages and databases", category: "Productivity", tools: 9, connected: false, icon: "NT" },
  { id: "7", name: "HubSpot", description: "CRM contacts, deals, and pipeline data", category: "CRM", tools: 14, connected: false, icon: "HS" },
  { id: "8", name: "Stripe", description: "Payment transactions and subscription data", category: "Data", tools: 11, connected: false, icon: "ST" },
  { id: "9", name: "Jira", description: "Issues, sprints, and project tracking", category: "DevTools", tools: 13, connected: false, icon: "JR" },
];

export const connectors = [
  { name: "Salesforce CRM", type: "CRM", status: "Active" as const },
  { name: "Snowflake DW", type: "Data Warehouse", status: "Active" as const },
  { name: "Google Sheets", type: "Spreadsheet", status: "Active" as const },
  { name: "Stripe API", type: "Payments", status: "Active" as const },
  { name: "BigQuery", type: "Data Warehouse", status: "Active" as const },
];

export const schemaData = {
  title: "Salesforce Contacts Schema",
  description: "Auto-detected from your Salesforce connection",
  fields: [
    { name: "Id", type: "string", children: [] },
    { name: "Name", type: "string", children: [] },
    { name: "Email", type: "string", children: [] },
    { name: "CreatedDate", type: "datetime", children: [] },
    {
      name: "Account", type: "object", children: [
        { name: "Id", type: "string", children: [] },
        { name: "Name", type: "string", children: [] },
      ]
    },
  ],
};

export const extractionRecords = [
  {
    id: "1",
    fields: {
      invoice_number: "INV-2024-001",
      amount: 4500.00,
      vendor: "Acme Corp",
      date: "2024-01-15",
      line_items: [
        { description: "Consulting services", amount: 3000 },
        { description: "Software license", amount: 1500 },
      ],
    },
  },
  {
    id: "2",
    fields: {
      invoice_number: "INV-2024-002",
      amount: 2800.00,
      vendor: "TechFlow Inc",
      date: "2024-02-01",
      line_items: [
        { description: "API integration", amount: 2800 },
      ],
    },
  },
  {
    id: "3",
    fields: {
      invoice_number: "INV-2024-003",
      amount: 6200.00,
      vendor: "DataStream Co",
      date: "2024-02-15",
      line_items: [
        { description: "Data pipeline setup", amount: 4200 },
        { description: "Training", amount: 2000 },
      ],
    },
  },
];

export const codeFiles = [
  { path: "src/", type: "folder" as const },
  { path: "src/pipeline.py", type: "file" as const, content: `import pandas as pd
from nexla import Pipeline, Source, Destination

# Initialize pipeline
pipeline = Pipeline("salesforce-to-snowflake")

# Configure source
source = Source("salesforce", {
    "object": "Contact",
    "filter": "CreatedDate >= LAST_N_DAYS:90"
})

# Configure destination  
dest = Destination("snowflake", {
    "database": "ANALYTICS",
    "schema": "PUBLIC", 
    "table": "CONTACTS"
})

# Define transformations
def transform(record):
    return {
        "id": record["Id"],
        "name": record["Name"],
        "email": record["Email"],
        "created_at": record["CreatedDate"],
        "account_name": record.get("Account", {}).get("Name")
    }

pipeline.connect(source, dest, transform=transform)
pipeline.schedule("0 2 * * *")  # Daily at 2am UTC
pipeline.run()` },
  { path: "src/transform.py", type: "file" as const, content: `# Field mapping transformations
FIELD_MAP = {
    "Id": "id",
    "Name": "name", 
    "Email": "email",
    "CreatedDate": "created_at",
}

def clean_email(email: str) -> str:
    return email.strip().lower()

def validate_record(record: dict) -> bool:
    required = ["Id", "Name", "Email"]
    return all(record.get(f) for f in required)` },
  { path: "src/config.yaml", type: "file" as const, content: `pipeline:
  name: salesforce-to-snowflake
  schedule: "0 2 * * *"
  
source:
  type: salesforce
  object: Contact
  filter: "CreatedDate >= LAST_N_DAYS:90"

destination:
  type: snowflake
  database: ANALYTICS
  schema: PUBLIC
  table: CONTACTS` },
];
