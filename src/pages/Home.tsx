import React, { useState, useEffect } from "react";
import Header from '../components/Header';
import ChatBot from '../components/ChatBot';
import PDFViewer from '../components/PDFViewer';

const Home: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="flex h-screen items-center justify-center bg-gray-background-dark dark:bg-gray-900">
          <div className="text-center">
            <div className="relative">
              <div className="h-20 w-20 mx-auto mb-4">
                <svg className="animate-spin h-20 w-20 text-primary" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-8 w-8 rounded-full bg-primary animate-pulse"></div>
              </div>
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">Loading Dashboard</h2>
            <p className="text-gray-300">Preparing your workspace...</p>
            <div className="flex justify-center mt-4">
              <div className="flex space-x-2">
                <div className="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
                <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="flex h-full">
          {/* Left section - ChatBot (smaller area) */}
          <div className="w-1/3 min-w-[400px] max-w-md border-r border-gray-200 dark:border-gray-700">
            <ChatBot />
          </div>

          {/* Right section - PDF Viewer (larger area) */}
          <div className="flex-1">
            <PDFViewer />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
