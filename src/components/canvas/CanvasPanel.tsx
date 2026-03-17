import { useState } from "react";
import { Upload } from "lucide-react";
import PipelineTab from "./PipelineTab";
import ConnectorsTab from "./ConnectorsTab";
import CodeTab from "./CodeTab";
import FilesTab from "./FilesTab";
import SchemaTab from "./SchemaTab";
import ExtractionTab from "./ExtractionTab";
import PublishTab from "./PublishTab";
import DiscoveryPanel from "./DiscoveryPanel";
import type { PublishCategory } from "./PublishTab";

const tabs = ["Pipeline", "Connectors", "Code", "Files", "Schema", "Extraction", "MCP"] as const;

type TabId = (typeof tabs)[number];

const CanvasPanel = ({
  activeTab,
  onTabChange,
  onPublishMessage,
  publishCategory: externalCategory,
  onPublishCategoryChange,
  isPublishMode,
}: {
  activeTab?: TabId;
  onTabChange?: (tab: TabId) => void;
  onPublishMessage?: (msg: string) => void;
  publishCategory?: PublishCategory;
  onPublishCategoryChange?: (cat: PublishCategory) => void;
  isPublishMode?: boolean;
}) => {
  const [internalActive, setInternalActive] = useState<TabId>("Pipeline");
  const [promoted, setPromoted] = useState(false);
  const [internalCategory, setInternalCategory] = useState<PublishCategory>(null);
  const active = activeTab ?? internalActive;
  const setActive = onTabChange ?? setInternalActive;
  const category = externalCategory ?? internalCategory;
  const setCategory = onPublishCategoryChange ?? setInternalCategory;

  const categoryMap: Record<string, PublishCategory> = {
    Pipeline: "mcp-server",
    Connectors: "tools-for-agents",
    Schema: "data-products",
    Extraction: "data-products",
  };

  const handlePromote = (tab: TabId) => {
    setPromoted(true);
    const cat = categoryMap[tab] ?? "data-products";
    setCategory(cat);
    setActive("MCP");
  };

  // MCP tab is only enabled in publish mode or when it's already active
  const mcpEnabled = isPublishMode || active === "MCP";

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border overflow-x-auto">
        {tabs.map((tab) => {
          const isMcp = tab === "MCP";
          return (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                active === tab
                  ? isMcp
                    ? "bg-[hsl(25,95%,53%)] text-white"
                    : "bg-primary text-primary-foreground"
                  : isMcp
                    ? "text-[hsl(25,95%,53%)] hover:bg-[hsl(25,95%,53%)]/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>
      <div className="flex-1 overflow-y-auto">
        {active === "Pipeline" && (
          <div className="flex flex-col h-full">
            <div className="flex-1"><PipelineTab /></div>
            <PromoteButton label="Publish this" onClick={() => handlePromote("Pipeline")} />
          </div>
        )}
        {active === "Connectors" && (
          <div className="flex flex-col h-full">
            <div className="flex-1"><ConnectorsTab /></div>
            <PromoteButton label="Publish connector" onClick={() => handlePromote("Connectors")} />
          </div>
        )}
        {active === "Code" && <CodeTab />}
        {active === "Files" && <FilesTab />}
        {active === "Schema" && (
          <div className="flex flex-col h-full">
            <div className="flex-1"><SchemaTab /></div>
            <PromoteButton label="Publish as interface" onClick={() => handlePromote("Schema")} />
          </div>
        )}
        {active === "Extraction" && (
          <div className="flex flex-col h-full">
            <div className="flex-1"><ExtractionTab /></div>
            <PromoteButton label="Publish dataset" onClick={() => handlePromote("Extraction")} />
          </div>
        )}
        {active === "MCP" && (
          <DiscoveryPanel
            category="mcp-server"
            onPublishMessage={onPublishMessage}
            showPopulated={promoted}
          />
        )}
      </div>
    </div>
  );
};

const PromoteButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <div className="p-3 border-t border-border shrink-0">
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-xs text-muted-foreground hover:text-[hsl(25_95%_53%)] hover:bg-[hsl(25_95%_53%)]/10 hover:border-[hsl(25_95%_53%)]/30 transition-colors w-full justify-center"
    >
      <Upload size={12} />
      {label} →
    </button>
  </div>
);

export default CanvasPanel;
export type { TabId };
