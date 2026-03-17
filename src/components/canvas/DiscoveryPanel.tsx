import { useState, useEffect } from "react";
import { Check, Copy, ChevronDown, ChevronRight, Upload, FileText, Plug, Loader2, Hexagon, Wrench } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

type Category = "mcp-server" | "tools-for-agents";

const cardAnim = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: "easeOut" as const },
};

const vendorColors: Record<string, { bg: string; text: string }> = {
  "Salesforce CRM": { bg: "#E8F4FD", text: "#00A1E0" },
  "Snowflake Data Warehouse": { bg: "#E5F7FD", text: "#29B5E8" },
  "Stripe Payments": { bg: "#EEECFE", text: "#635BFF" },
  "Google Sheets": { bg: "#E6F4EA", text: "#34A853" },
};

const dummySystems = [
  { name: "Salesforce CRM", checked: true, relevance: "High relevance" as const },
  { name: "Snowflake Data Warehouse", checked: true, relevance: "High relevance" as const },
  { name: "Stripe Payments", checked: true, relevance: "Likely relevant" as const },
  { name: "Google Sheets", checked: false, relevance: "Low relevance" as const },
];

const tools = [
  { name: "get_contacts", desc: "Query Salesforce contacts by filter", method: "GET" },
  { name: "get_deals", desc: "Retrieve open deals from Salesforce pipeline", method: "GET" },
  { name: "query_revenue", desc: "Run aggregation queries on Snowflake revenue table", method: "GET" },
  { name: "get_payment_status", desc: "Look up Stripe payment or subscription status", method: "GET" },
];

const DiscoveryPanel = ({
  category,
  onPublishMessage,
  showPopulated,
}: {
  category: Category;
  onPublishMessage?: (msg: string) => void;
  showPopulated?: boolean;
}) => {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(showPopulated ? 3 : 0);
  const [systems, setSystems] = useState(dummySystems);
  const [stitchingPhase, setStitchingPhase] = useState(showPopulated ? 4 : 0);
  const [expandedTool, setExpandedTool] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [status, setStatus] = useState<"ready" | "published">("ready");
  const [addingSystem, setAddingSystem] = useState(false);

  const isMcp = category === "mcp-server";
  const label = isMcp ? "MCP Server" : "Tool";

  useEffect(() => {
    if (showPopulated && step === 0) {
      setStep(3);
      setStitchingPhase(4);
    }
  }, [showPopulated]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(null), 2000);
  };

  const handleConfirmSystems = () => {
    setStep(2);
    onPublishMessage?.("Got it — I'll include Salesforce, Snowflake, and Stripe. Do you have any API specs, documentation, or requirement docs that would help shape this? I can read PDFs, Word docs, or a URL. Or skip this step and I'll work from the systems alone.");
  };

  const handleContextDone = (skipped: boolean) => {
    setStep(3);
    setStitchingPhase(0);
    const delays = [400, 900, 1400, 2000];
    delays.forEach((d, i) => {
      setTimeout(() => setStitchingPhase(i + 1), d);
    });
    setTimeout(() => {
      onPublishMessage?.(`Done. I've defined 4 tools covering Salesforce contacts, deals, Snowflake revenue queries, and Stripe payment lookups. Your ${isMcp ? "MCP server" : "tool"} is ready at \`https://api.nexla.io/mcp/crm-agent-server-v1\`. Copy the config below to connect it to your agent.`);
    }, 2200);
  };

  const handlePublish = () => {
    setPublishing(true);
    setTimeout(() => {
      setPublishing(false);
      setStatus("published");
      toast.success(`✓ ${isMcp ? "MCP Server" : "Tool"} published — crm-agent-server-v1 is now live`);
      onPublishMessage?.(`Your ${isMcp ? "MCP server" : "tool"} is live. Share the endpoint or config with your team.`);
    }, 1000);
  };

  // Start discovery automatically if not populated
  useEffect(() => {
    if (!showPopulated && step === 0) {
      const t = setTimeout(() => setStep(1), 300);
      return () => clearTimeout(t);
    }
  }, []);

  const relevanceColor = (r: string) => {
    if (r === "High relevance") return "bg-success/10 text-success";
    if (r === "Likely relevant") return "bg-yellow-500/10 text-yellow-600";
    return "bg-muted text-muted-foreground";
  };

  const endpoint = "https://api.nexla.io/mcp/crm-agent-server-v1";
  const mcpConfig = `{
  "mcpServers": {
    "crm-agent-server": {
      "url": "${endpoint}",
      "transport": "http"
    }
  }
}`;

  return (
    <div className="flex flex-col h-full">

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {/* Card 1: Relevant Systems */}
          {step >= 1 && (
            <motion.div key="systems" {...cardAnim} className="border border-border rounded-xl bg-card overflow-hidden" style={{ borderLeftColor: "hsl(25 95% 53%)", borderLeftWidth: 3 }}>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Plug size={14} style={{ color: "hsl(25 95% 53%)" }} />
                  <h3 className="text-sm font-semibold text-foreground">Relevant Systems</h3>
                </div>
                <p className="text-[11px] text-muted-foreground">Based on your request, these systems are most relevant:</p>

                <div className="space-y-1">
                  {systems.map((sys, i) => {
                    const colors = vendorColors[sys.name] || { bg: "hsl(var(--primary) / 0.1)", text: "hsl(var(--primary))" };
                    return (
                      <label key={sys.name} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
                        <input
                          type="checkbox"
                          checked={sys.checked}
                          onChange={() => setSystems(prev => prev.map((s, j) => j === i ? { ...s, checked: !s.checked } : s))}
                          className="w-4 h-4 rounded border-border accent-[hsl(25_95%_53%)]"
                        />
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                          style={{ backgroundColor: colors.bg, color: colors.text }}
                        >
                          {sys.name.charAt(0)}
                        </div>
                        <span className="text-xs text-foreground flex-1">{sys.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${relevanceColor(sys.relevance)}`}>
                          {sys.relevance}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {addingSystem ? (
                  <div className="flex items-center gap-2">
                    <input
                      autoFocus
                      placeholder="Search connectors..."
                      className="flex-1 text-xs bg-muted border border-border rounded-lg px-3 py-1.5 outline-none text-foreground placeholder:text-muted-foreground"
                      onBlur={() => setAddingSystem(false)}
                    />
                  </div>
                ) : (
                  <button onClick={() => setAddingSystem(true)} className="text-[11px] text-primary hover:underline">+ Add another system</button>
                )}

                {step < 2 && (
                  <button
                    onClick={handleConfirmSystems}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-white transition-colors"
                    style={{ backgroundColor: "hsl(25 95% 53%)" }}
                  >
                    Confirm systems →
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* Card 2: Additional Context */}
          {step >= 2 && (
            <motion.div key="context" {...cardAnim} className="border border-border rounded-xl bg-card overflow-hidden" style={{ borderLeftColor: "hsl(25 95% 53%)", borderLeftWidth: 3 }}>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <FileText size={14} style={{ color: "hsl(25 95% 53%)" }} />
                  <h3 className="text-sm font-semibold text-foreground">Additional Context</h3>
                </div>
                <p className="text-[11px] text-muted-foreground">Want to provide more context to shape the output?</p>

                <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center gap-2 text-center">
                  <Upload size={20} className="text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Drop PDFs, docs, or API specs here</p>
                  <button className="text-[11px] text-primary underline">or browse files</button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-muted/80 border border-border text-xs text-foreground">
                    <FileText size={12} className="text-muted-foreground shrink-0" />
                    salesforce-api-reference.pdf
                    <button className="text-muted-foreground hover:text-foreground ml-0.5">✕</button>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-muted/80 border border-border text-xs text-foreground">
                    <FileText size={12} className="text-muted-foreground shrink-0" />
                    agent-requirements.docx
                    <button className="text-muted-foreground hover:text-foreground ml-0.5">✕</button>
                  </span>
                </div>

                <input
                  placeholder="Or paste a URL (Confluence, Notion, web page)"
                  className="w-full text-xs bg-muted border border-border rounded-lg px-3 py-2 outline-none text-foreground placeholder:text-muted-foreground"
                />

                {step < 3 && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleContextDone(true)}
                      className="flex-1 px-4 py-2 rounded-lg text-xs font-medium border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    >
                      Skip →
                    </button>
                    <button
                      onClick={() => handleContextDone(false)}
                      className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white transition-colors"
                      style={{ backgroundColor: "hsl(25 95% 53%)" }}
                    >
                      Add context & continue →
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Card 3: Stitching */}
          {step >= 3 && (
            <motion.div key="stitching" {...cardAnim} className="border border-border rounded-xl bg-card overflow-hidden" style={{ borderLeftColor: "hsl(25 95% 53%)", borderLeftWidth: 3 }}>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  {stitchingPhase < 4 ? (
                    <Loader2 size={14} className="animate-spin" style={{ color: "hsl(25 95% 53%)" }} />
                  ) : (
                    <Check size={14} style={{ color: "hsl(25 95% 53%)" }} />
                  )}
                  <h3 className="text-sm font-semibold text-foreground">
                    {stitchingPhase < 4 ? `Assembling your ${label}...` : `${isMcp ? "MCP Server" : "Tool"} ready — ${tools.length} tools defined`}
                  </h3>
                </div>

                {stitchingPhase < 4 ? (
                  <div className="space-y-2">
                    {[
                      "Reading connected systems...",
                      "Parsing context documents...",
                      "Identifying relevant operations...",
                      "Generating tool definitions...",
                    ].map((stepLabel, i) => (
                      <div key={stepLabel} className="flex items-center gap-2 text-xs">
                        {stitchingPhase > i ? (
                          <Check size={12} className="text-success shrink-0" />
                        ) : stitchingPhase === i ? (
                          <Loader2 size={12} className="animate-spin text-muted-foreground shrink-0" />
                        ) : (
                          <span className="w-3 h-3 rounded-full bg-muted shrink-0" />
                        )}
                        <span className={stitchingPhase >= i ? "text-foreground" : "text-muted-foreground"}>{stepLabel}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Tool list */}
                    <div className="space-y-1">
                      {tools.map((tool) => (
                        <div key={tool.name} className="rounded-lg border border-border overflow-hidden">
                          <button
                            onClick={() => setExpandedTool(expandedTool === tool.name ? null : tool.name)}
                            className="w-full flex items-center gap-2 px-3 py-2.5 text-left hover:bg-secondary/60 transition-colors rounded-lg"
                          >
                            {expandedTool === tool.name ? <ChevronDown size={12} className="text-muted-foreground shrink-0" /> : <ChevronRight size={12} className="text-muted-foreground shrink-0" />}
                            <code className="text-[11px] font-mono text-foreground">{tool.name}</code>
                            <span className="text-[10px] text-muted-foreground flex-1 truncate">— {tool.desc}</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-muted font-mono text-muted-foreground">{tool.method}</span>
                          </button>
                          {expandedTool === tool.name && (
                            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="px-3 pb-2">
                              <pre className="text-[10px] font-mono text-muted-foreground bg-muted rounded p-2 overflow-x-auto">{`{
  "parameters": {
    "filter": { "type": "string", "description": "Filter expression" },
    "limit": { "type": "number", "default": 50 }
  },
  "returns": { "type": "array", "items": "object" }
}`}</pre>
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Endpoint */}
                    <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
                      <code className="text-xs text-foreground font-mono flex-1 truncate">{endpoint}</code>
                      <button onClick={() => handleCopy(endpoint, "endpoint")} className="shrink-0 text-muted-foreground hover:text-foreground">
                        {copied === "endpoint" ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                      </button>
                    </div>

                    {/* Config block */}
                    <div className="relative">
                      <button
                        onClick={() => handleCopy(mcpConfig, "config")}
                        className="absolute top-2 right-2 text-muted-foreground hover:text-foreground z-10"
                      >
                        {copied === "config" ? <Check size={12} className="text-success" /> : <Copy size={12} />}
                      </button>
                      <div className="bg-[hsl(0_0%_8%)] rounded-lg p-3 overflow-x-auto">
                        <pre className="text-[11px] font-mono text-foreground whitespace-pre">{mcpConfig}</pre>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky footer */}
      <div className="border-t border-border p-4 flex items-center justify-between bg-card shrink-0">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className={`w-2 h-2 rounded-full ${status === "published" ? "bg-success" : ""}`} style={status !== "published" ? { backgroundColor: "hsl(25 95% 53%)" } : undefined} />
          {status === "published" ? "Published" : "Ready to publish"}
        </div>
        <button
          onClick={handlePublish}
          disabled={publishing || status === "published" || stitchingPhase < 4}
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
            `Publish ${isMcp ? "MCP Server" : "Tool"} →`
          )}
        </button>
      </div>
    </div>
  );
};

export default DiscoveryPanel;
