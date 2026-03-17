import { useState } from "react";
import { Download, File, Folder } from "lucide-react";
import { codeFiles } from "@/data/dummyData";

const CodeTab = () => {
  const [selectedFile, setSelectedFile] = useState("src/pipeline.py");

  const file = codeFiles.find((f) => f.path === selectedFile && f.type === "file");

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <span className="text-xs text-muted-foreground">3 files generated · 142 lines</span>
        <button className="flex items-center gap-1 text-xs text-primary hover:underline">
          <Download size={12} /> Download ZIP
        </button>
      </div>
      <div className="flex flex-1 min-h-0">
        {/* File tree */}
        <div className="w-48 border-r border-border p-2 space-y-0.5 overflow-y-auto">
          {codeFiles.map((f) => (
            <button
              key={f.path}
              onClick={() => f.type === "file" && setSelectedFile(f.path)}
              className={`w-full flex items-center gap-2 px-2 py-1 rounded text-xs transition-colors ${
                selectedFile === f.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              } ${f.type === "folder" ? "font-medium" : ""}`}
            >
              {f.type === "folder" ? <Folder size={12} /> : <File size={12} />}
              <span className="truncate">{f.path.split("/").pop()}</span>
            </button>
          ))}
        </div>
        {/* Code view */}
        <div className="flex-1 overflow-auto p-4">
          <pre className="font-mono text-xs text-foreground whitespace-pre-wrap leading-relaxed">
            {file?.content || "Select a file to view"}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeTab;
