import { useState } from "react";
import { ChevronRight, ChevronDown, Download, Pencil, Check, X } from "lucide-react";
import { extractionRecords } from "@/data/dummyData";

const ExtractionTab = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ "1": true });
  const [editingField, setEditingField] = useState<string | null>(null);

  const toggle = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">
          Extraction Results · {extractionRecords.length} records
        </h3>
        <button className="flex items-center gap-1 text-xs text-primary hover:underline">
          <Download size={12} /> Download JSON
        </button>
      </div>

      {extractionRecords.map((record) => (
        <div key={record.id} className="border border-border rounded-xl bg-card overflow-hidden">
          <button
            onClick={() => toggle(record.id)}
            className="w-full flex items-center gap-2 px-4 py-3 hover:bg-secondary/50 transition-colors"
          >
            {expanded[record.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            <span className="text-sm font-medium text-foreground">
              Record {record.id}
            </span>
            <span className="text-xs text-muted-foreground">
              ({Object.keys(record.fields).length} fields)
            </span>
          </button>

          {expanded[record.id] && (
            <div className="px-4 pb-3 space-y-1">
              {Object.entries(record.fields).map(([key, value]) => {
                if (Array.isArray(value)) {
                  return (
                    <div key={key} className="pl-4">
                      <span className="text-xs text-muted-foreground font-mono">{key}</span>
                      <span className="text-xs text-muted-foreground ml-1">(array, {value.length} items)</span>
                    </div>
                  );
                }
                const fieldId = `${record.id}-${key}`;
                const isEditing = editingField === fieldId;

                return (
                  <div key={key} className="group flex items-center gap-2 pl-4 py-0.5">
                    <span className="text-xs text-muted-foreground font-mono w-32 shrink-0">{key}:</span>
                    {isEditing ? (
                      <>
                        <input
                          defaultValue={String(value)}
                          className="text-xs bg-muted border border-border rounded px-2 py-0.5 text-foreground outline-none flex-1"
                        />
                        <button onClick={() => setEditingField(null)} className="text-success"><Check size={12} /></button>
                        <button onClick={() => setEditingField(null)} className="text-destructive"><X size={12} /></button>
                      </>
                    ) : (
                      <>
                        <span className="text-xs text-foreground">{String(value)}</span>
                        <button
                          onClick={() => setEditingField(fieldId)}
                          className="opacity-0 group-hover:opacity-60 hover:!opacity-100"
                        >
                          <Pencil size={10} className="text-muted-foreground" />
                        </button>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ExtractionTab;
