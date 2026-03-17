import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Paperclip, Repeat2, Compass, FileText, Diamond, AtSign, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { currentUser } from "@/data/dummyData";
import MentionDropdown from "@/components/MentionDropdown";

const modes = [
  { id: "flows", icon: Repeat2, label: "Data Flows", desc: "Move/transform data reliably", hint: "Connect a source, define a destination, or check your flows" },
  { id: "explore", icon: Compass, label: "Explore & Ask", desc: "Answer questions, create reusable assets", hint: "Ask about your data, explore connections, or plan a schema" },
  { id: "docs", icon: FileText, label: "Docs → Data", desc: "Structured extraction (spec → dataset)", hint: "Upload documents to extract structured datasets" },
  { id: "publish", icon: Diamond, label: "Publish", desc: "Expose stable interfaces for apps, agents & dashboards", hint: "Choose what you've built and who should be able to use it" },
] as const;

type ModeId = (typeof modes)[number]["id"];

const subChips: Record<ModeId, string[]> = {
  flows: ["Source → Destination", "Connect source", "Transform & filter", "Check my flows"],
  explore: ["Explore my data", "Plan & discover", "Design a schema"],
  docs: ["Extract from PDF", "Batch extraction"],
  publish: ["MCP Server", "Tools for Agents", "Data Products"],
};

const publishSubDescs: Record<string, string> = {
  "MCP Server": "Package your data as a hosted MCP server for AI agents",
  "Tools for Agents": "Expose specific operations as callable tools for any AI agent",
  "Data Products": "Governed datasets and APIs for BI tools, apps, and downstream teams",
};

const samplePrompts: Record<string, string[]> = {
  "Source → Destination": ["Sync Salesforce contacts to Snowflake daily", "Load Stripe transactions into BigQuery"],
  "Connect source": ["Connect my PostgreSQL database", "Set up a new S3 bucket source"],
  "Transform & filter": ["Filter contacts created in the last 90 days", "Map Salesforce fields to Snowflake columns"],
  "Check my flows": ["Show me the status of my active pipelines", "Which flows ran successfully today?"],
  "Explore my data": ["What datasets do I have connected?", "Show me the schema of my Salesforce flow"],
  "Plan & discover": ["Help me plan a data model for customer analytics", "What connectors are available?"],
  "Design a schema": ["Create a schema for user events", "Design a normalized customer table"],
  "Extract from PDF": ["Extract invoice line items from these PDFs", "Pull key terms from this contract"],
  "Batch extraction": ["Extract data from all files in my S3 bucket", "Build a table from this contract document"],
  "MCP Server": ["Build an MCP server so our AI agent can query Salesforce contacts and Snowflake deals", "Create an MCP server that gives our Claude agent access to our customer support ticket history"],
  "Tools for Agents": ["Create a tool that lets our agent look up invoice status from our ERP system", "Build a tool that checks inventory levels across our Shopify and warehouse systems"],
  "Data Products": ["Publish our cleaned revenue dataset as an API our BI team can query", "Make our Salesforce contacts flow available to our dashboard as a governed data product"],
};

const placeholders: Record<ModeId, string> = {
  flows: "Describe the data flow you want to build...",
  explore: "Ask about your data...",
  docs: "Describe what to extract...",
  publish: "Describe what you want to expose and who should be able to use it...",
};

const publishPlaceholders: Record<string, string> = {
  "MCP Server": "Describe the domain or business process this MCP server should cover...",
  "Tools for Agents": "Describe what operation or capability this tool should provide...",
  "Data Products": "Describe what data you want to expose and who should consume it...",
};

const Home = () => {
  const [selectedMode, setSelectedMode] = useState<ModeId | null>(null);
  const [selectedSub, setSelectedSub] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [showMention, setShowMention] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  const handleSubmit = () => {
    if (prompt.trim() || attachedFiles.length > 0) navigate("/chat/1");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setPrompt(val);
    const lastAt = val.lastIndexOf("@");
    if (lastAt !== -1 && (lastAt === 0 || val[lastAt - 1] === " ")) {
      const query = val.slice(lastAt + 1);
      if (!query.includes(" ")) {
        setShowMention(true);
        setMentionQuery(query);
        return;
      }
    }
    setShowMention(false);
  };

  const handleMentionSelect = useCallback((item: string) => {
    const lastAt = prompt.lastIndexOf("@");
    const before = prompt.slice(0, lastAt);
    setPrompt(`${before}@${item} `);
    setShowMention(false);
    textareaRef.current?.focus();
  }, [prompt]);

  const handleMentionClose = useCallback(() => setShowMention(false), []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setAttachedFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    e.target.value = "";
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-56px)] lg:min-h-screen px-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full bg-primary/10 blur-[80px]" />
      </div>
      <div className="relative w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-semibold text-foreground">
            {greeting()}, {currentUser.name.split(" ")[0]} 👋
          </h1>
          <p className="text-secondary-foreground mt-1">What would you like to build today?</p>
        </div>

        {/* Mode chips */}
        <div className="flex flex-wrap justify-center gap-2">
          {modes.map((mode) => {
            const isPublish = mode.id === "publish";
            const isSelected = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => { setSelectedMode(mode.id); setSelectedSub(null); }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm transition-all duration-200 ${
                  isSelected
                    ? isPublish
                      ? "border-[hsl(25_95%_53%)] bg-[hsl(25_95%_53%)]/10 text-foreground font-medium"
                      : "border-primary bg-primary/10 text-foreground font-medium"
                    : "border-border bg-card text-secondary-foreground hover:bg-secondary"
                }`}
              >
                <mode.icon size={15} />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* Hint text */}
        <AnimatePresence mode="wait">
          {selectedMode && (
            <motion.p
              key={selectedMode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-center text-sm text-muted-foreground"
            >
              {modes.find((m) => m.id === selectedMode)?.hint}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Sub-chips */}
        <AnimatePresence>
          {selectedMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap justify-center gap-2"
            >
              {subChips[selectedMode].map((chip) => (
                <button
                  key={chip}
                  onClick={() => setSelectedSub(chip)}
                  className={`px-3 py-1.5 rounded-full border text-xs transition-all duration-200 ${
                    selectedSub === chip
                      ? selectedMode === "publish"
                        ? "border-[hsl(25_95%_53%)] bg-[hsl(25_95%_53%)]/10 text-foreground"
                        : "border-primary bg-primary/10 text-foreground"
                      : "border-border text-secondary-foreground hover:bg-secondary"
                  }`}
                >
                  {selectedMode === "publish" && chip === "MCP Server" && "⬡ "}
                  {selectedMode === "publish" && chip === "Tools for Agents" && "⚙ "}
                  {selectedMode === "publish" && chip === "Data Products" && "◫ "}
                  {chip}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Publish sub-chip description */}
        <AnimatePresence mode="wait">
          {selectedMode === "publish" && selectedSub && publishSubDescs[selectedSub] && (
            <motion.p
              key={selectedSub}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-center text-xs text-muted-foreground"
            >
              {publishSubDescs[selectedSub]}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Sample prompts */}
        <AnimatePresence>
          {selectedSub && samplePrompts[selectedSub] && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
              {samplePrompts[selectedSub].map((sp) => (
                <button
                  key={sp}
                  onClick={() => setPrompt(sp)}
                  className="group relative text-left p-4 rounded-xl border border-border bg-card hover:bg-secondary transition-colors text-sm text-foreground"
                >
                  {sp}
                  <ArrowUpRight
                    size={14}
                    className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-60 transition-opacity text-muted-foreground"
                  />
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat input */}
        <div className="relative bg-card border border-border rounded-2xl p-4 shadow-lg">
          {attachedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {attachedFiles.map((f, i) => (
                <span key={i} className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-xs text-foreground">
                  📎 {f.name}
                  <button onClick={() => setAttachedFiles((prev) => prev.filter((_, idx) => idx !== i))}>
                    <X size={12} className="text-muted-foreground hover:text-foreground" />
                  </button>
                </span>
              ))}
            </div>
          )}
          <AnimatePresence>
            {showMention && (
              <MentionDropdown query={mentionQuery} onSelect={handleMentionSelect} onClose={handleMentionClose} />
            )}
          </AnimatePresence>
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={handleInputChange}
            placeholder={
              selectedMode === "publish" && selectedSub && publishPlaceholders[selectedSub]
                ? publishPlaceholders[selectedSub]
                : selectedMode ? placeholders[selectedMode] : "Type a message or @ to add context..."
            }
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground resize-none outline-none min-h-[80px] text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !showMention) {
                e.preventDefault();
                handleSubmit();
              }
            }}
          />
          <input ref={fileInputRef} type="file" accept=".pdf,.docx,.xlsx" multiple className="hidden" onChange={handleFileSelect} />
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <button onClick={() => fileInputRef.current?.click()} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors">
                <Paperclip size={16} />
              </button>
              <button onClick={() => { setShowMention(!showMention); setMentionQuery(""); textareaRef.current?.focus(); }} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors">
                <AtSign size={16} />
              </button>
            </div>
            <button
              onClick={handleSubmit}
              disabled={!prompt.trim() && attachedFiles.length === 0}
              className="p-2 rounded-lg bg-primary text-primary-foreground disabled:opacity-40 hover:bg-primary/90 transition-colors"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
