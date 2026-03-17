import { useState } from "react";
import { Search, ArrowLeft } from "lucide-react";
import { connectors } from "@/data/dummyData";

const sampleData = [
  { id: 1, name: "John Doe", email: "john@acme.com", created: "2024-01-15" },
  { id: 2, name: "Jane Smith", email: "jane@acme.com", created: "2024-02-01" },
  { id: 3, name: "Bob Wilson", email: "bob@acme.com", created: "2024-03-10" },
];

const ConnectorsTab = () => {
  const [search, setSearch] = useState("");
  const [exploring, setExploring] = useState<string | null>(null);

  if (exploring) {
    return (
      <div className="p-4 space-y-4">
        <button onClick={() => setExploring(null)} className="flex items-center gap-1 text-sm text-primary hover:underline">
          <ArrowLeft size={14} /> Back
        </button>
        <h3 className="text-sm font-semibold text-foreground">{exploring} — Data Preview</h3>
        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-muted">
                {Object.keys(sampleData[0]).map((k) => (
                  <th key={k} className="px-3 py-2 text-left text-muted-foreground font-medium">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sampleData.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  {Object.values(row).map((v, i) => (
                    <td key={i} className="px-3 py-2 text-foreground">{String(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const filtered = connectors.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 space-y-3">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search connectors..."
          className="w-full bg-muted border border-border rounded-lg pl-8 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      {filtered.map((c) => (
        <div key={c.name} className="flex items-center justify-between p-3 rounded-xl border border-border bg-card">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
              {c.name.slice(0, 2)}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{c.name}</p>
              <span className="text-xs text-muted-foreground">{c.type}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
              c.status === "Active" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            }`}>
              {c.status}
            </span>
            <button onClick={() => setExploring(c.name)} className="text-xs text-primary hover:underline">
              Explore →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ConnectorsTab;
