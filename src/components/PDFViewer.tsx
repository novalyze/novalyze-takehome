import type React from "react";
import { useState, useRef, useEffect } from "react";
import {
  ArrowsPointingOutIcon,
  ArrowsPointingInIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  DocumentIcon,
  ArrowDownTrayIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/24/outline";
import { useTheme } from "../context/ThemeContext";

interface PDFViewerProps {
  pdfUrl: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ pdfUrl }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(1); // This would be set dynamically in a real implementation
  const [zoomLevel, setZoomLevel] = useState(90);
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Check if document is in fullscreen mode
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const increaseZoom = () => {
    if (zoomLevel < 200) {
      setZoomLevel(zoomLevel + 10);
    }
  };

  const decreaseZoom = () => {
    if (zoomLevel > 50) {
      setZoomLevel(zoomLevel - 10);
    }
  };

  return (
    <div
      className={`flex flex-col h-full rounded-lg overflow-hidden ${
        isDark ? "bg-[#0f1524]" : "bg-white"
      }`}
      ref={containerRef}
    >
      <div
        className={`px-4 py-3 border-b flex justify-between items-center ${
          isDark ? "bg-[#0f1524] border-[#1a2235]" : "bg-white border-gray-200"
        }`}
      >
        <h2
          className={`text-lg font-semibold ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Document Viewer
        </h2>
        <div className="flex items-center space-x-1">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className={`p-1 rounded-full disabled:opacity-50 cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <ChevronLeftIcon className="h-5 w-5" />
            <span className="sr-only">Previous page</span>
          </button>

          <span
            className={`text-sm mx-2 ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className={`p-1 rounded-full disabled:opacity-50 cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <ChevronRightIcon className="h-5 w-5" />
            <span className="sr-only">Next page</span>
          </button>
        </div>
      </div>

      <div
        className={`px-4 py-2 flex justify-between items-center ${
          isDark ? "bg-[#1a2235]" : "bg-gray-50"
        }`}
      >
        <div className="flex items-center">
          <DocumentIcon
            className={`h-5 w-5 mr-2 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          />
          <span
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            sample
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={decreaseZoom}
            className={`p-1 rounded-full cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <MinusIcon className="h-4 w-4" />
            <span className="sr-only">Zoom out</span>
          </button>

          <span
            className={`text-sm w-12 text-center ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            {zoomLevel}%
          </span>

          <button
            onClick={increaseZoom}
            className={`p-1 rounded-full cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <PlusIcon className="h-4 w-4" />
            <span className="sr-only">Zoom in</span>
          </button>

          <div
            className={`h-4 border-l mx-1 ${
              isDark ? "border-[#252e40]" : "border-gray-300"
            }`}
          ></div>

          <button
            className={`p-1 rounded-full cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <ArrowDownTrayIcon className="h-5 w-5" />
            <span className="sr-only">Download</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className={`p-1 rounded-full cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            {isFullscreen ? (
              <ArrowsPointingInIcon className="h-5 w-5" />
            ) : (
              <ArrowsPointingOutIcon className="h-5 w-5" />
            )}
            <span className="sr-only">
              {isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            </span>
          </button>

          <button
            className={`p-1 rounded-full cursor-pointer transition-transform active:scale-90 ${
              isDark
                ? "text-gray-400 hover:text-gray-300 hover:bg-[#252e40]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            <EllipsisHorizontalIcon className="h-5 w-5" />
            <span className="sr-only">More options</span>
          </button>
        </div>
      </div>

      <div
        className={`flex-1 overflow-hidden ${
          isDark ? "bg-[#1a2235]" : "bg-gray-50"
        }`}
      >
        <iframe
          src={`${pdfUrl}#page=${currentPage}&zoom=${zoomLevel}`}
          title="PDF Viewer"
          className={`w-full h-full border-0 ${
            isDark ? "bg-[#1a2235]" : "bg-white"
          }`}
        />
      </div>
    </div>
  );
};

export default PDFViewer;
