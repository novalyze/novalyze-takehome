import React, { useState, useEffect, useRef } from "react";
import samplePdf from "../resources/sample.pdf";

const PDFViewer: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(100);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Set a timeout to stop loading after a reasonable time
    const loadingTimeout = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false);
      }
    }, 3000); // 3 seconds timeout

    return () => clearTimeout(loadingTimeout);
  }, [isLoading]);

  const handleLoadSuccess = () => {
    setIsLoading(false);
    setError(null);
  };

  const handleLoadError = () => {
    setIsLoading(false);
    setError("Failed to load PDF. Please try again.");
  };

  const retryLoad = () => {
    setError(null);
    setIsLoading(true);
    if (iframeRef.current) {
      iframeRef.current.src = `${samplePdf}#toolbar=0&t=${Date.now()}`;
    }
  };

  const zoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 200));
  };

  const zoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 50));
  };

  const resetZoom = () => {
    setZoomLevel(100);
  };

  return (
    <div className="flex h-full flex-col bg-gray-50 dark:bg-gray-900 transition-colors animate-slideInRight">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm transition-colors">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium text-gray-900 dark:text-white">sample.pdf</span>
          </div>
          <span className="rounded-full bg-green-100 dark:bg-green-900 px-2 py-1 text-xs font-medium text-green-800 dark:text-green-200">
            Ready
          </span>
        </div>

        <div className="flex items-center space-x-3">
          {/* Zoom controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={zoomOut}
              className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              title="Zoom Out"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            
            <button
              onClick={resetZoom}
              className="min-w-[60px] rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-1 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
            >
              {zoomLevel}%
            </button>
            
            <button
              onClick={zoomIn}
              className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              title="Zoom In"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          {/* Download button */}
          <button className="flex items-center space-x-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* PDF Content */}
      <div className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-800 p-4 transition-colors">
        {isLoading && (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 animate-spin text-primary" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Loading PDF...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="mt-2 text-sm text-red-600">{error}</p>
              <button
                onClick={retryLoad}
                className="mt-2 text-sm text-primary hover:text-purple-700 underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {!isLoading && !error && (
          <div className="mx-auto max-w-4xl">
            <div 
              className="shadow-lg transition-transform duration-200 ease-in-out"
              style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
            >
              <iframe
                ref={iframeRef}
                src={`${samplePdf}#toolbar=0`}
                className="h-[800px] w-full rounded-lg border border-gray-300 bg-white"
                title="PDF Document"
                onLoad={handleLoadSuccess}
                onError={handleLoadError}
              />
            </div>
          </div>
        )}

        {/* Fallback content for demonstration */}
        {!isLoading && !error && (
          <div className="mt-8 mx-auto max-w-4xl">
            <div className="rounded-lg bg-white dark:bg-gray-800 p-8 shadow-lg border border-gray-200 dark:border-gray-700 transition-colors">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Sample Document</h2>
                <p className="text-gray-600 dark:text-gray-300 mt-2">Technical Analysis Report</p>
              </div>
              
              <div className="space-y-6 text-gray-700 dark:text-gray-300">
                <section>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Executive Summary</h3>
                  <p className="leading-relaxed">
                    This document presents a comprehensive analysis of data processing methodologies 
                    and their applications in modern business environments. The research encompasses 
                    advanced analytics techniques, machine learning integration, and performance 
                    optimization strategies.
                  </p>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Findings</h3>
                  <ul className="list-disc list-inside space-y-2 leading-relaxed">
                    <li>Advanced analytics techniques show 40% improvement in processing efficiency</li>
                    <li>Machine learning integration reduces manual intervention by 60%</li>
                    <li>Real-time processing capabilities enable faster decision-making</li>
                    <li>Scalable architecture supports enterprise-level deployments</li>
                  </ul>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Technical Implementation</h3>
                  <p className="leading-relaxed">
                    The implementation strategy focuses on modular architecture design, ensuring 
                    flexibility and maintainability. Key components include data ingestion pipelines, 
                    processing engines, and visualization frameworks that work together to provide 
                    a comprehensive solution.
                  </p>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Recommendations</h3>
                  <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 dark:border-blue-500 p-4 rounded">
                    <p className="leading-relaxed">
                      Based on our analysis, we recommend implementing a phased approach to deployment, 
                      starting with pilot programs in select departments before full-scale rollout. 
                      This approach minimizes risk while maximizing learning opportunities.
                    </p>
                  </div>
                </section>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
                <p>This is a sample document for demonstration purposes.</p>
                <p className="mt-1">In a real implementation, the actual PDF would be displayed here.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PDFViewer;
