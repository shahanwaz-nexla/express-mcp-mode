import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

interface ConnectedMCP {
  name: string;
  enabled: boolean;
  tools: number;
  lastSynced: string;
}

const initialMcps: ConnectedMCP[] = [
  { name: "Salesforce", enabled: true, tools: 18, lastSynced: "2 hours ago" },
  { name: "Snowflake", enabled: true, tools: 12, lastSynced: "5 hours ago" },
  { name: "Google Analytics", enabled: false, tools: 8, lastSynced: "1 day ago" },
];

const MyMCPs = () => {
  const [mcps, setMcps] = useState(initialMcps);
  const [disconnectTarget, setDisconnectTarget] = useState<string | null>(null);
  const navigate = useNavigate();

  const toggleMcp = (name: string) => {
    setMcps((prev) => prev.map((m) => (m.name === name ? { ...m, enabled: !m.enabled } : m)));
  };

  const testConnection = (name: string) => {
    toast({ title: `✓ ${name} connection successful` });
  };

  const disconnectMcp = () => {
    setMcps((prev) => prev.filter((m) => m.name !== disconnectTarget));
    setDisconnectTarget(null);
    toast({ title: `Disconnected ${disconnectTarget}` });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <button onClick={() => navigate("/mcps")} className="flex items-center gap-1 text-sm text-primary hover:underline mb-4">
        <ArrowLeft size={14} /> Marketplace
      </button>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My MCPs</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your connected MCP servers and tools</p>
        </div>
        <button onClick={() => navigate("/mcps")} className="text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground">
          Explore Marketplace
        </button>
      </div>

      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted text-muted-foreground">
              <th className="text-left px-4 py-3 font-medium">MCP Name</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Tools</th>
              <th className="text-left px-4 py-3 font-medium">Last Synced</th>
              <th className="text-right px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mcps.map((mcp) => (
              <tr key={mcp.name} className="border-t border-border">
                <td className="px-4 py-3 font-medium text-foreground">{mcp.name}</td>
                <td className="px-4 py-3">
                  <span className={`flex items-center gap-1.5 text-xs ${mcp.enabled ? "text-success" : "text-muted-foreground"}`}>
                    <span className={`w-2 h-2 rounded-full ${mcp.enabled ? "bg-success" : "bg-muted-foreground"}`} />
                    {mcp.enabled ? "Enabled" : "Disabled"}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{mcp.tools} tools</td>
                <td className="px-4 py-3 text-muted-foreground">{mcp.lastSynced}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => toggleMcp(mcp.name)}
                      className={`w-8 h-4 rounded-full relative transition-colors ${mcp.enabled ? "bg-success" : "bg-muted"}`}
                    >
                      <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${mcp.enabled ? "left-4" : "left-0.5"}`} />
                    </button>
                    <button onClick={() => testConnection(mcp.name)} className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-secondary">
                      Test
                    </button>
                    <button className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-secondary">
                      Configure
                    </button>
                    <button onClick={() => setDisconnectTarget(mcp.name)} className="text-xs text-destructive hover:text-destructive/80 px-2 py-1 rounded hover:bg-destructive/10">
                      Disconnect
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!disconnectTarget} onOpenChange={() => setDisconnectTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Disconnect {disconnectTarget}?</DialogTitle>
            <DialogDescription>This will remove the connection and all associated tools from Express.</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => setDisconnectTarget(null)} className="px-3 py-1.5 rounded-lg border border-border text-sm text-muted-foreground">
              Cancel
            </button>
            <button onClick={disconnectMcp} className="px-3 py-1.5 rounded-lg bg-destructive text-destructive-foreground text-sm">
              Disconnect
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyMCPs;
