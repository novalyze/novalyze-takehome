import React from "react";

export type MobileView = "chat" | "pdf";

interface MobileViewToggleProps {
  value: MobileView;
  onChange: (view: MobileView) => void;
  className?: string;
}

// Utility to join class names conditionally
function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const baseBtn = "px-4 py-2 text-xs font-semibold rounded-md transition shadow-sm ring-1 ring-inset focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:focus-visible:ring-secondary/40";
const inactiveBtn = "bg-white dark:bg-neutral-700 text-gray-700 dark:text-gray-200 ring-gray-300 dark:ring-neutral-600 hover:bg-gray-50 dark:hover:bg-neutral-600";
const activeBtn = "bg-primary text-gray ring-primary/60";

const MobileViewToggle: React.FC<MobileViewToggleProps> = ({ value, onChange, className = "" }) => {
  return (
    <div
      className={cx("md:hidden flex justify-center gap-3 px-4 pt-3 pb-2 border-b border-gray-200 dark:border-neutral-700 bg-white/60 dark:bg-neutral-800/60 backdrop-blur supports-[backdrop-filter]:bg-white/50 dark:supports-[backdrop-filter]:bg-neutral-800/50", className)}
      role="tablist"
      aria-label="Select content panel"
    >
      <button
        role="tab"
        aria-selected={value === "chat"}
        aria-controls="chat-panel"
        onClick={() => onChange("chat")}
        className={cx(baseBtn, value === "chat" ? activeBtn : inactiveBtn)}
      >
        Chat
      </button>
      <button
        role="tab"
        aria-selected={value === "pdf"}
        aria-controls="pdf-panel"
        onClick={() => onChange("pdf")}
        className={cx(baseBtn, value === "pdf" ? activeBtn : inactiveBtn)}
      >
        Document
      </button>
    </div>
  );
};

export default MobileViewToggle;
