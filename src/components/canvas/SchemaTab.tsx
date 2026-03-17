import { useState } from "react";
import { ChevronRight, ChevronDown, Download } from "lucide-react";
import { schemaData } from "@/data/dummyData";

interface Field {
  name: string;
  type: string;
  children: Field[];
}

const FieldRow = ({ field, depth = 0 }: { field: Field; depth?: number }) => {
  const [open, setOpen] = useState(true);
  const hasChildren = field.children.length > 0;

  return (
    <div>
      <div
        className="flex items-center gap-2 py-1.5 px-2 hover:bg-secondary/50 rounded cursor-pointer"
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={() => hasChildren && setOpen(!open)}
      >
        {hasChildren ? (
          open ? <ChevronDown size={12} className="text-muted-foreground" /> : <ChevronRight size={12} className="text-muted-foreground" />
        ) : (
          <span className="w-3" />
        )}
        <span className="text-sm text-foreground font-medium">{field.name}</span>
        <span className="text-xs text-muted-foreground font-mono">({field.type})</span>
      </div>
      {open && hasChildren && field.children.map((child) => (
        <FieldRow key={child.name} field={child} depth={depth + 1} />
      ))}
    </div>
  );
};

const SchemaTab = () => (
  <div className="p-4 space-y-4">
    <div>
      <h3 className="text-sm font-semibold text-foreground">{schemaData.title}</h3>
      <p className="text-xs text-muted-foreground">{schemaData.description}</p>
    </div>
    <div className="flex items-center gap-2">
      <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium">
        Use Schema
      </button>
      <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground">
        <Download size={12} /> Download JSON
      </button>
    </div>
    <div className="border border-border rounded-xl bg-card p-2">
      <div className="flex items-center gap-2 px-2 py-1.5 text-sm font-semibold text-foreground">
        <ChevronDown size={12} className="text-muted-foreground" />
        Contact
        <span className="text-xs text-muted-foreground font-mono">(object)</span>
      </div>
      {schemaData.fields.map((field) => (
        <FieldRow key={field.name} field={field} depth={1} />
      ))}
    </div>
  </div>
);

export default SchemaTab;
