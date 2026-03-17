import { ExternalLink } from "lucide-react";

const PipelineTab = () => (
  <div className="p-4 space-y-4">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-sm font-semibold text-foreground">Salesforce → Snowflake</h3>
        <span className="text-xs text-muted-foreground">flow-sf-snow-01</span>
      </div>
      <a href="#" className="text-xs text-primary flex items-center gap-1 hover:underline">
        Open in Nexla <ExternalLink size={12} />
      </a>
    </div>

    {/* Flow diagram */}
    <div className="bg-muted rounded-xl p-6">
      <div className="flex items-center justify-between gap-2 overflow-x-auto">
        {[
          { label: "Salesforce", color: "bg-blue-500" },
          { label: "Filter: 90 days", color: "bg-amber-500" },
          { label: "Map fields", color: "bg-purple-500" },
          { label: "Snowflake", color: "bg-cyan-500" },
        ].map((node, i, arr) => (
          <div key={node.label} className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-3 bg-card border border-border rounded-xl min-w-[120px]">
              <span className={`w-2 h-2 rounded-full ${node.color}`} />
              <span className="text-xs font-medium text-foreground whitespace-nowrap">{node.label}</span>
            </div>
            {i < arr.length - 1 && <span className="text-muted-foreground text-lg">→</span>}
          </div>
        ))}
      </div>
    </div>

    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-success" />
        <span>Running</span>
      </div>
      <span>Last run: 2 hours ago</span>
    </div>
  </div>
);

export default PipelineTab;
