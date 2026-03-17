import { useState } from "react";
import { FileText, Download } from "lucide-react";

const files = [
  { name: "invoice_q1.pdf", size: "2.4 MB", type: "PDF" },
  { name: "contract_jan.docx", size: "1.1 MB", type: "DOCX" },
];

const FilesTab = () => {
  const [active, setActive] = useState(files[0]);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        {files.map((f) => (
          <button
            key={f.name}
            onClick={() => setActive(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              active.name === f.name
                ? "bg-primary/10 text-primary border border-primary/30"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col items-center justify-center py-12 bg-muted rounded-xl border border-border gap-3">
        <FileText size={48} className="text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">{active.name}</p>
        <p className="text-xs text-muted-foreground">{active.size} · {active.type}</p>
        <p className="text-xs text-muted-foreground">Preview not available — download to view</p>
        <button className="mt-2 flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors">
          <Download size={14} />
          Download
        </button>
      </div>
    </div>
  );
};

export default FilesTab;
