import { useState, useRef, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Loader2, Paperclip, GripVertical, AtSign, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { dummyConversation, chatSessions, ChatMessage } from "@/data/dummyData";
import CanvasPanel, { TabId } from "@/components/canvas/CanvasPanel";
import type { PublishCategory } from "@/components/canvas/PublishTab";
import MentionDropdown from "@/components/MentionDropdown";

const mcpServerConversation: ChatMessage[] = [
  { id: "m1", role: "user", content: "Build an MCP server so our AI agent can query Salesforce contacts and Snowflake deals" },
  { id: "m2", role: "assistant", content: "I found the systems most relevant to your request. I've pre-selected Salesforce, Snowflake, and Stripe based on your connected data — does this look right? Uncheck any you don't want included, or add others." },
  { id: "m3", role: "user", content: "Yes, keep all three. I also have an API requirements doc I can share." },
  { id: "m4", role: "assistant", content: "Got it — I'll include Salesforce, Snowflake, and Stripe. Do you have any API specs or requirement docs that would help shape this? I can read PDFs, Word docs, or a URL." },
  { id: "m5", role: "user", content: "📎 agent-requirements.docx, salesforce-api-reference.pdf" },
  { id: "m6", role: "assistant", content: "Done. I've defined 4 tools covering Salesforce contacts, deals, Snowflake revenue queries, and Stripe payment lookups. Your MCP server is ready at `https://api.nexla.io/mcp/crm-agent-server-v1`. Copy the config below to connect it to your agent." },
];

const dataProductsConversation: ChatMessage[] = [
  { id: "p1", role: "user", content: "I want to publish my Salesforce contacts pipeline so our AI agent can use it" },
  { id: "p2", role: "assistant", content: "Got it. I'll package your Salesforce → Snowflake contacts flow as a stable interface. Quick question — do you want this as an **MCP tool** (for AI agents), a **REST API** (for apps), or a **BI view** (for dashboards)?" },
  { id: "p3", role: "user", content: "MCP tool for our AI agent" },
  { id: "p4", role: "assistant", content: "Perfect. I've drafted the interface as an MCP tool at `https://api.nexla.io/mcp/sf-contacts-v1`. Who should have access — just your team, or broader?" },
  { id: "p5", role: "user", content: "Just my team, and mask the email and phone fields" },
  { id: "p6", role: "assistant", content: "Done. Email and phone are masked. The test console is ready — I ran a test query and it returned 1,842 contacts correctly with masking applied. Ready to publish when you are." },
];

const ChatPage = () => {
  const { id } = useParams();
  const [input, setInput] = useState("");
  const [canvasOpen, setCanvasOpen] = useState(true);
  const [splitPercent, setSplitPercent] = useState(45);
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(dummyConversation);
  const [showMention, setShowMention] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [canvasTab, setCanvasTab] = useState<TabId>("Pipeline");
  const [publishDemoShown, setPublishDemoShown] = useState(false);
  const [publishCategory, setPublishCategory] = useState<PublishCategory>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const session = chatSessions.find((c) => c.id === id);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  // Derive publish mode from active tab
  const isPublishMode = canvasTab === "MCP";

  // When MCP tab is activated, show demo conversation
  useEffect(() => {
    if (canvasTab === "MCP" && !publishDemoShown) {
      setPublishCategory("mcp-server");
      setMessages([...mcpServerConversation]);
      setPublishDemoShown(true);
    }
  }, [canvasTab, publishDemoShown]);

  // When category changes after demo is shown, update conversation
  useEffect(() => {
    if (canvasTab === "MCP" && publishDemoShown && publishCategory) {
      if (publishCategory === "mcp-server" || publishCategory === "tools-for-agents") {
        setMessages([...mcpServerConversation]);
      } else {
        setMessages([...dataProductsConversation]);
      }
    }
  }, [publishCategory]);

  const handleMouseDown = () => {
    isDragging.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPercent(Math.max(30, Math.min(70, pct)));
    };
    const handleMouseUp = () => {
      isDragging.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleSend = () => {
    if (!input.trim() && attachedFiles.length === 0) return;
    const content = attachedFiles.length > 0
      ? `${input}\n\n📎 ${attachedFiles.map((f) => f.name).join(", ")}`
      : input;
    const userMsg: ChatMessage = { id: `m${Date.now()}`, role: "user", content: content.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setAttachedFiles([]);
    setIsThinking(true);
    setTimeout(() => {
      const assistantMsg: ChatMessage = { id: `m${Date.now() + 1}`, role: "assistant", content: "Got it, let me look into that for you." };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsThinking(false);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);
    const lastAt = val.lastIndexOf("@");
    if (lastAt !== -1 && (lastAt === 0 || val[lastAt - 1] === " ")) {
      const query = val.slice(lastAt + 1);
      if (!query.includes(" ")) { setShowMention(true); setMentionQuery(query); return; }
    }
    setShowMention(false);
  };

  const handleMentionSelect = useCallback((item: string) => {
    const lastAt = input.lastIndexOf("@");
    const before = input.slice(0, lastAt);
    setInput(`${before}@${item} `);
    setShowMention(false);
    textareaRef.current?.focus();
  }, [input]);

  const handleMentionClose = useCallback(() => setShowMention(false), []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setAttachedFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    e.target.value = "";
  };

  const handlePublishMessage = (msg: string) => {
    const assistantMsg: ChatMessage = { id: `m${Date.now()}`, role: "assistant", content: msg };
    setMessages((prev) => [...prev, assistantMsg]);
  };

  return (
    <div ref={containerRef} className="flex h-screen lg:h-screen">
      {/* Chat Panel */}
      <div className={`flex flex-col ${canvasOpen ? "" : "flex-1"}`} style={canvasOpen ? { width: `${splitPercent}%` } : undefined}>
        <div className="h-12 flex items-center justify-between px-4 border-b border-border shrink-0">
          <span className="text-sm font-medium truncate">{session?.title || "New Chat"}</span>
          {!canvasOpen && (
            <button onClick={() => setCanvasOpen(true)} className="p-1 rounded hover:bg-secondary text-muted-foreground">
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-card border border-border text-foreground"
              }`}>
                {msg.toolUse && (
                  <div className="flex items-center gap-2 mb-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-xs w-fit">
                    {msg.toolUse.status === "loading" ? <Loader2 size={12} className="animate-spin" /> : <span className="w-2 h-2 rounded-full bg-success" />}
                    {msg.toolUse.label}
                  </div>
                )}
                <div className="prose prose-sm prose-invert max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex justify-start">
              <div className="bg-card border border-border rounded-2xl px-4 py-3 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:150ms]" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          {attachedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {attachedFiles.map((f, i) => (
                <span key={i} className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-xs text-foreground">
                  📎 {f.name}
                  <button onClick={() => setAttachedFiles((prev) => prev.filter((_, idx) => idx !== i))}><X size={12} className="text-muted-foreground hover:text-foreground" /></button>
                </span>
              ))}
            </div>
          )}
          <div className="relative bg-card border border-border rounded-2xl p-3">
            <AnimatePresence>
              {showMention && <MentionDropdown query={mentionQuery} onSelect={handleMentionSelect} onClose={handleMentionClose} />}
            </AnimatePresence>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              placeholder="Type a message or @ to add context..."
              className="w-full bg-transparent text-foreground placeholder:text-muted-foreground resize-none outline-none min-h-[48px] text-sm"
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !showMention) { e.preventDefault(); handleSend(); } }}
            />
            <input ref={fileInputRef} type="file" accept=".pdf,.docx,.xlsx" multiple className="hidden" onChange={handleFileSelect} />
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center gap-1">
                <button onClick={() => fileInputRef.current?.click()} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"><Paperclip size={16} /></button>
                <button onClick={() => { setShowMention(!showMention); setMentionQuery(""); textareaRef.current?.focus(); }} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"><AtSign size={16} /></button>
              </div>
              <button onClick={handleSend} disabled={!input.trim() && attachedFiles.length === 0} className="p-2 rounded-lg bg-primary text-primary-foreground disabled:opacity-40 hover:bg-primary/90 transition-colors"><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Resize handle */}
      {canvasOpen && (
        <div onMouseDown={handleMouseDown} className="w-1 hover:w-1.5 bg-border hover:bg-primary/50 cursor-col-resize transition-all flex items-center justify-center shrink-0">
          <GripVertical size={12} className="text-muted-foreground opacity-0 hover:opacity-100" />
        </div>
      )}

      {/* Canvas Panel */}
      {canvasOpen && (
        <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.25 }} className="flex-1 flex flex-col border-l border-border">
          <div className="h-12 flex items-center justify-between px-4 border-b border-border shrink-0">
            <span className="text-sm font-medium text-muted-foreground">Canvas</span>
            <button onClick={() => setCanvasOpen(false)} className="p-1 rounded hover:bg-secondary text-muted-foreground"><ChevronRight size={16} /></button>
          </div>
          <CanvasPanel activeTab={canvasTab} onTabChange={setCanvasTab} onPublishMessage={handlePublishMessage} publishCategory={publishCategory} onPublishCategoryChange={setPublishCategory} isPublishMode={isPublishMode} />
        </motion.div>
      )}
    </div>
  );
};

export default ChatPage;
