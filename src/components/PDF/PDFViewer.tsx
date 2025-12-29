import React from 'react';

// Using the relative path to the public/resources or importing if configured.
// Since the file is in src/resources/sample.pdf, we might need to import it to get the URL via Vite.
import samplePdf from '../../resources/sample.pdf';

const PDFViewer: React.FC = () => {
  return (
    <div className="h-full w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col">
       <div className="p-3 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-between items-center">
         <h3 className="font-semibold text-gray-700 dark:text-gray-200 ml-2">Document Viewer</h3>
         <div className="flex gap-2">
             <span className="h-3 w-3 rounded-full bg-red-400"></span>
             <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
             <span className="h-3 w-3 rounded-full bg-green-400"></span>
         </div>
       </div>
       <div className="flex-1 bg-gray-100 dark:bg-gray-900 p-1">
         <iframe
           src={samplePdf}
           className="w-full h-full rounded-lg border-none"
           title="PDF Viewer"
         />
       </div>
    </div>
  );
};

export default PDFViewer;
