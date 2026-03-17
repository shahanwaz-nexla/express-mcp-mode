import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, RefreshCw, X } from "lucide-react";
import { mcpCards } from "@/data/dummyData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

const categories = ["All", "Data", "Analytics", "CRM", "Communication", "DevTools", "Productivity"];

const iconColors: Record<string, string> = {
  SF: "bg-blue-500", GA: "bg-orange-500", SL: "bg-purple-500", GH: "bg-gray-600",
  NT: "bg-gray-800", HS: "bg-orange-600", ST: "bg-violet-500", JR: "bg-blue-600",
};

const MCPMarketplace = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [connectModal, setConnectModal] = useState<string | null>(null);
  const navigate = useNavigate();

  const filtered = mcpCards.filter((m) => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "All" && m.category !== category) return false;
    return true;
  });

  const connectedCount = mcpCards.filter((m) => m.connected).length;
  const selectedMcp = mcpCards.find((m) => m.id === connectModal);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">MCP Marketplace</h1>
          <p className="text-sm text-muted-foreground mt-1">Connect AI tools and data capabilities to your Express workflows</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs text-success px-2 py-1 rounded-full bg-success/10">
            <span className="w-2 h-2 rounded-full bg-success" /> {connectedCount} Connected
          </span>
          <button onClick={() => navigate("/settings/my-mcps")} className="text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors">
            My MCPs
          </button>
          <button onClick={() => navigate("/")} className="text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground">
            Start Chat
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search MCPs..."
            className="w-full bg-card border border-border rounded-lg pl-8 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                category === cat ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((mcp) => (
          <div key={mcp.id} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold ${iconColors[mcp.icon] || "bg-primary"}`}>
                {mcp.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{mcp.name}</h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">{mcp.category}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{mcp.description}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{mcp.tools} tools available</span>
              {mcp.connected ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-success flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" /> Connected
                  </span>
                  <button className="p-1 rounded hover:bg-secondary text-muted-foreground">
                    <RefreshCw size={12} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConnectModal(mcp.id)}
                  className="text-xs px-3 py-1 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Connect
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Connect Modal */}
      <Dialog open={!!connectModal} onOpenChange={() => setConnectModal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect {selectedMcp?.name}</DialogTitle>
            <DialogDescription>Grant Express access to your {selectedMcp?.name} data and tools.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            <button
              onClick={() => {
                setConnectModal(null);
                toast({ title: `✓ ${selectedMcp?.name} connected successfully` });
              }}
              className="w-full py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Sign in with {selectedMcp?.name}
            </button>
            <div className="text-center text-xs text-muted-foreground">or enter credentials manually</div>
            <input placeholder="API Key" className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none" />
            <input placeholder="Secret" type="password" className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none" />
            <button
              onClick={() => {
                setConnectModal(null);
                toast({ title: `✓ ${selectedMcp?.name} connected successfully` });
              }}
              className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm"
            >
              Connect
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MCPMarketplace;
