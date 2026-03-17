import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const mentionCategories = {
  Credentials: ["Salesforce", "Snowflake"],
  Flows: ["Revenue Sync", "Contacts Sync"],
  Connectors: ["Salesforce", "BigQuery", "Google Sheets"],
};

type Props = {
  query: string;
  onSelect: (item: string) => void;
  onClose: () => void;
};

const MentionDropdown = ({ query, onSelect, onClose }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = Object.entries(mentionCategories).reduce<
    { category: string; item: string }[]
  >((acc, [category, items]) => {
    items.forEach((item) => {
      if (!query || item.toLowerCase().includes(query.toLowerCase())) {
        acc.push({ category, item });
      }
    });
    return acc;
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        onSelect(filtered[activeIndex].item);
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [activeIndex, filtered, onSelect, onClose]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  if (filtered.length === 0) return null;

  let lastCategory = "";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="absolute bottom-full left-0 right-0 mb-2 bg-popover border border-border rounded-xl shadow-lg max-h-60 overflow-y-auto z-50"
    >
      {filtered.map((entry, idx) => {
        const showCategory = entry.category !== lastCategory;
        lastCategory = entry.category;
        return (
          <div key={`${entry.category}-${entry.item}`}>
            {showCategory && (
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground px-3 pt-2 pb-1 font-medium">
                {entry.category}
              </p>
            )}
            <button
              onClick={() => onSelect(entry.item)}
              className={`w-full text-left px-3 py-1.5 text-sm transition-colors ${
                idx === activeIndex
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground hover:bg-accent/50"
              }`}
            >
              @{entry.item}
            </button>
          </div>
        );
      })}
    </motion.div>
  );
};

export default MentionDropdown;
