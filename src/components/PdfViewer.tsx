import React from "react";

interface PdfViewerProps {
  src: string;
  title?: string;
}

export const PdfViewer: React.FC<PdfViewerProps> = ({
  src,
  title = "Document",
}) => {
  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-3 border-b border-gray-200 dark:border-neutral-700 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          {title}
        </h2>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] md:text-xs font-medium rounded-md px-2 py-1 border border-indigo-500/50 text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-800/50 transition"
        >
          New tab
        </a>
      </div>
      <div className="flex-1 overflow-auto bg-neutral-50 dark:bg-neutral-900 p-4">
        <iframe
          title={title}
          src={src + "#view=FitH"}
          className="w-full h-full rounded-lg border border-gray-300 dark:border-neutral-700 bg-white"
        />
      </div>
    </div>
  );
};

export default PdfViewer;
