import React from 'react';

interface PDFViewerProps {
  pdfUrl: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfUrl }) => {
  return (
    <div className="h-full w-full rounded-lg bg-white shadow-md overflow-hidden">
      <div className="border-b p-4">
        <h2 className="text-lg font-semibold">Document Viewer</h2>
      </div>
      <div className="h-[calc(100%-4rem)] w-full">
        <iframe
          src={pdfUrl}
          className="h-full w-full"
          title="PDF Viewer"
        />
      </div>
    </div>
  );
};

export default PDFViewer;