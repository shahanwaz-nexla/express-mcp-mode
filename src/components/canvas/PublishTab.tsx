import React, { useState } from "react";
import { Copy, Check, Play, Clock, Lock, Code2, ChevronDown, ChevronRight, Diamond, Terminal, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import DiscoveryPanel from "./DiscoveryPanel";

const cardAnim = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: "easeOut" as const },
};

type InterfaceType = "mcp" | "rest" | "bi";
export type PublishCategory = "mcp-server" | "tools-for-agents" | "data-products" | null;

const PublishTab = ({
  onPublishMessage,
  showPopulated: externalShowPopulated,
  publishCategory,
}: {
  onPublishMessage?: (msg: string) => void;
  showPopulated?: boolean;
  publishCategory?: PublishCategory;
}) => {
  // Route to Discovery panel for MCP Server and Tools for Agents
  if (publishCategory === "mcp-server" || publishCategory === "tools-for-agents") {
    return (
      <DiscoveryPanel
        category={publishCategory}
        onPublishMessage={onPublishMessage}
        showPopulated={externalShowPopulated}
      />
    );
  }

  // Data Products flow (existing 5-card artifact)
  return (
    <DataProductsPanel
      onPublishMessage={onPublishMessage}
      externalShowPopulated={externalShowPopulated}
    />
  );
};

const DataProductsPanel = ({
  onPublishMessage,
  externalShowPopulated,
}: {
  onPublishMessage?: (msg: string) => void;
  externalShowPopulated?: boolean;
}) => {
  const [interfaceType, setInterfaceType] = useState<InterfaceType>("mcp");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [audience, setAudience] = useState("My team");
  const [masking, setMasking] = useState({ email: true, phone: true, name: false });
  const [schemaOpen, setSchemaOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [testRan, setTestRan] = useState(true);
  const [snippetTab, setSnippetTab] = useState<"app" | "bi" | "mcp">("app");
  const [freshnessMode, setFreshnessMode] = useState<"live" | "cached">("live");
  const [publishing, setPublishing] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [populated, setPopulated] = useState(externalShowPopulated ?? false);
  const [editingOwner, setEditingOwner] = useState(false);
  const [ownerName, setOwnerName] = useState("Alex Johnson");

  const endpoint = interfaceType === "mcp"
    ? "https://api.nexla.io/mcp/sf-contacts-v1"
    : "https://api.nexla.io/interfaces/sf-contacts-v1";

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(null), 2000);
  };

  const handlePublish = () => {
    setPublishing(true);
    setTimeout(() => {
      setPublishing(false);
      setStatus("published");
      toast.success("✓ Interface published — sf-contacts-v1 is now live");
      onPublishMessage?.("Your Salesforce Contacts interface is live. Share the endpoint or MCP config with your team.");
    }, 1000);
  };

  const typeOptions: { id: InterfaceType; label: string; desc: string }[] = [
    { id: "mcp", label: "MCP Tool", desc: "for AI agents" },
    { id: "rest", label: "REST API", desc: "for apps" },
    { id: "bi", label: "BI View", desc: "for dashboards" },
  ];

  const fields = [
    "Id (string)", "Name (string)", "Email (string)", "Phone (string)",
    "Title (string)", "Department (string)", "CreatedDate (datetime)",
    "LastModifiedDate (datetime)", "Account.Id (string)", "Account.Name (string)",
  ];

  React.useEffect(() => {
    if (externalShowPopulated) setPopulated(true);
  }, [externalShowPopulated]);

  return (
    <div className="flex flex-col h-full">
      {/* Category label */}
      <div className="px-4 pt-3 pb-1">
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Diamond size={12} />
          Data Products
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {!populated ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="border-2 border-dashed border-border rounded-xl p-10 flex flex-col items-center gap-4 max-w-sm text-center">
              <Diamond size={32} className="text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Your interface will appear here as you describe it</p>
              <button
                onClick={() => setPopulated(true)}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                Start publishing
              </button>
            </div>
          </div>
        ) : (
        <>
        {/* Card 1: Published Interface */}
        <motion.div {...cardAnim} className="border border-border rounded-xl bg-card overflow-hidden" style={{ borderLeftColor: "hsl(25 95% 53%)", borderLeftWidth: 3 }}>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Diamond size={16} style={{ color: "hsl(25 95% 53%)" }} />
                <h3 className="text-sm font-semibold text-foreground">Published Interface</h3>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                status === "published" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
              }`}>
                {status === "published" ? "Published" : "Draft"}
              </span>
            </div>

            <p className="text-sm font-medium text-foreground">Salesforce Contacts API</p>

            <div className="flex gap-2">
              {typeOptions.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setInterfaceType(t.id)}
                  className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                    interfaceType === t.id
                      ? "border-[hsl(25_95%_53%)] bg-[hsl(25_95%_53%)]/10 text-foreground"
                      : "border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <div>{t.label}</div>
                  <div className="text-[10px] opacity-60">{t.desc}</div>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
              <code className="text-xs text-foreground font-mono flex-1 truncate">{endpoint}</code>
              <button onClick={() => handleCopy(endpoint, "endpoint")} className="shrink-0 text-muted-foreground hover:text-foreground">
                {copied === "endpoint" ? <Check size={14} className="text-success" /> : <Copy size={14} />}
              </button>
            </div>

            <button onClick={() => setSchemaOpen(!schemaOpen)} className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground w-full">
              {schemaOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              <span>26 fields · Contacts object</span>
              <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-muted font-medium">v1.0</span>
            </button>
            {schemaOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-muted rounded-lg p-3 space-y-1">
                {fields.map((f) => (
                  <p key={f} className="text-[11px] font-mono text-muted-foreground">{f}</p>
                ))}
                <p className="text-[11px] text-muted-foreground italic">+ 16 more fields...</p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Card 2: Permissions & Governance */}
        <motion.div {...cardAnim} transition={{ ...cardAnim.transition, delay: 0.1 }} className="border border-border rounded-xl bg-card overflow-hidden">
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Lock size={14} className="text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Permissions & Governance</h3>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Audience</span>
                <div className="flex gap-1">
                  {["My team", "Specific roles", "Public"].map((a) => (
                    <button
                      key={a}
                      onClick={() => setAudience(a)}
                      className={`px-2 py-1 rounded text-[10px] font-medium transition-colors ${
                        audience === a
                          ? "bg-[hsl(25_95%_53%)]/10 text-foreground border border-[hsl(25_95%_53%)]/30"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Owner</span>
                {editingOwner ? (
                  <div className="flex items-center gap-1">
                    <input
                      autoFocus
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      onBlur={() => setEditingOwner(false)}
                      onKeyDown={(e) => e.key === "Enter" && setEditingOwner(false)}
                      className="text-xs text-foreground bg-muted border border-border rounded px-2 py-0.5 outline-none w-28"
                    />
                    <button onMouseDown={() => setEditingOwner(false)} className="text-success hover:text-foreground">
                      <Check size={12} />
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setEditingOwner(true)} className="text-xs text-foreground hover:underline cursor-pointer">
                    {ownerName}
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">Field masking</span>
              <div className="bg-muted rounded-lg overflow-hidden">
                {(Object.entries(masking) as [string, boolean][]).map(([field, masked]) => (
                  <div key={field} className="flex items-center justify-between px-3 py-2 border-b border-border last:border-0">
                    <span className="text-xs text-foreground capitalize">{field}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground">{masked ? "Masked" : "Visible"}</span>
                      <button
                        onClick={() => setMasking((prev) => ({ ...prev, [field]: !prev[field as keyof typeof prev] }))}
                        className={`w-8 h-4 rounded-full relative transition-colors ${
                          masked ? "bg-[hsl(25_95%_53%)]" : "bg-border"
                        }`}
                      >
                        <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${
                          masked ? "left-4" : "left-0.5"
                        }`} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="text-[11px] text-primary hover:underline mt-1">+ Add masking rule</button>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Test Console */}
        <motion.div {...cardAnim} transition={{ ...cardAnim.transition, delay: 0.2 }} className="border border-border rounded-xl bg-card overflow-hidden">
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Test Console</h3>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[hsl(0_0%_8%)] rounded-lg px-3 py-2">
                <code className="text-xs font-mono text-foreground">GET /contacts?limit=5</code>
              </div>
              <button
                onClick={() => setTestRan(true)}
                className="px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
                style={{ backgroundColor: "hsl(25 95% 53%)", color: "white" }}
              >
                <Play size={12} /> Run
              </button>
            </div>

            {testRan && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                <div className="bg-[hsl(0_0%_8%)] rounded-lg p-3 overflow-x-auto">
                  <pre className="text-[11px] font-mono text-foreground whitespace-pre">{`{
  "data": [
    { "id": "003xx000004TmiQ", "Name": "Sarah Chen", "Email": "s***@acme.com" },
    { "id": "003xx000004TmiR", "Name": "Marcus Liu", "Email": "m***@acme.com" }
  ],
  "total": 1842,
  "page": 1
}`}</pre>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-success flex items-center gap-1">
                    <Check size={10} /> Email masked per governance rules
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-success/10 text-success font-medium">200 OK · 142ms</span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Card 4: Usage Snippets */}
        <motion.div {...cardAnim} transition={{ ...cardAnim.transition, delay: 0.3 }} className="border border-border rounded-xl bg-card overflow-hidden">
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Code2 size={14} className="text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Usage Snippets</h3>
            </div>

            <div className="flex gap-1 border-b border-border">
              {([["app", "App"], ["bi", "BI Tool"], ["mcp", "AI Agent (MCP)"]] as const).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setSnippetTab(id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors border-b-2 ${
                    snippetTab === id ? "border-[hsl(25_95%_53%)] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative">
              <button
                onClick={() => handleCopy(
                  snippetTab === "app" ? `const response = await fetch('${endpoint}', {\n  headers: { Authorization: 'Bearer YOUR_TOKEN' },\n});\nconst { data } = await response.json();` :
                  snippetTab === "bi" ? `Connection string:\njdbc:nexla://${endpoint}\nUsername: alex@nexla.com` :
                  `{\n  "mcpServers": {\n    "salesforce-contacts": {\n      "url": "${endpoint}",\n      "transport": "http"\n    }\n  }\n}`,
                  "snippet"
                )}
                className="absolute top-2 right-2 text-muted-foreground hover:text-foreground z-10"
              >
                {copied === "snippet" ? <Check size={12} className="text-success" /> : <Copy size={12} />}
              </button>

              <div className="bg-[hsl(0_0%_8%)] rounded-lg p-3 overflow-x-auto">
                {snippetTab === "app" && (
                  <pre className="text-[11px] font-mono text-foreground whitespace-pre">{`const response = await fetch('${endpoint}', {
  headers: { Authorization: 'Bearer YOUR_TOKEN' },
});
const { data } = await response.json();`}</pre>
                )}
                {snippetTab === "bi" && (
                  <div className="space-y-2 text-[11px] font-mono text-foreground">
                    <p>Connection string:</p>
                    <p className="text-primary">jdbc:nexla://{endpoint}</p>
                    <p>Username: alex@nexla.com</p>
                    <p className="flex items-center gap-2">
                      Token: {showToken ? "sk_live_abc123xyz" : "••••••••"}
                      <button onClick={() => setShowToken(!showToken)} className="text-muted-foreground hover:text-foreground">
                        {showToken ? <EyeOff size={10} /> : <Eye size={10} />}
                      </button>
                    </p>
                  </div>
                )}
                {snippetTab === "mcp" && (
                  <pre className="text-[11px] font-mono text-foreground whitespace-pre">{`{
  "mcpServers": {
    "salesforce-contacts": {
      "url": "${endpoint}",
      "transport": "http"
    }
  }
}`}</pre>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 5: Freshness Policy */}
        <motion.div {...cardAnim} transition={{ ...cardAnim.transition, delay: 0.4 }} className="border border-border rounded-xl bg-card overflow-hidden">
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Freshness Policy</h3>
            </div>

            <div className="flex gap-2">
              {(["live", "cached"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setFreshnessMode(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    freshnessMode === mode
                      ? "border-[hsl(25_95%_53%)] bg-[hsl(25_95%_53%)]/10 text-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {mode === "live" ? "Live query" : "Cached"}
                </button>
              ))}
            </div>

            {freshnessMode === "live" ? (
              <p className="text-[11px] text-muted-foreground">Always returns latest data · May be slower for large datasets</p>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <select className="bg-muted border border-border rounded px-2 py-1 text-xs text-foreground outline-none">
                    <option>Every hour</option>
                    <option>Daily</option>
                    <option>Weekly</option>
                  </select>
                  <span className="text-[11px] text-muted-foreground">Next refresh: in 47 minutes</span>
                </div>
              </div>
            )}

            <p className="text-[11px] text-muted-foreground">Last updated: 2 minutes ago</p>
          </div>
        </motion.div>
        </>
        )}
      </div>

      {/* Sticky footer */}
      <div className="border-t border-border p-4 flex items-center justify-between bg-card shrink-0">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className={`w-2 h-2 rounded-full ${status === "published" ? "bg-success" : "bg-muted-foreground"}`} />
          {status === "published" ? "Published" : "Draft — not yet published"}
        </div>
        <button
          onClick={handlePublish}
          disabled={publishing || status === "published"}
          className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-50 flex items-center gap-2"
          style={{ backgroundColor: "hsl(25 95% 53%)" }}
        >
          {publishing ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Publishing...
            </>
          ) : status === "published" ? (
            "Published ✓"
          ) : (
            "Publish Interface →"
          )}
        </button>
      </div>
    </div>
  );
};

export default PublishTab;
