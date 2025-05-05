import type React from "react";
import Header from "../components/Header";
import ChatInterface from "../components/ChatInterface";
import PDFViewer from "../components/PDFViewer";
import PageTransition from "../components/PageTransition";

const Home: React.FC = () => {
  return (
    <>
      <Header />
      <PageTransition>
        <div className="container mx-auto px-4 py-6 mt-16">
          <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-80px)]">
            {/* Left section - Chat Interface */}
            <div className="lg:w-1/3 h-full">
              <ChatInterface />
            </div>

            {/* Right section - PDF Viewer */}
            <div className="lg:w-2/3 h-full">
              <PDFViewer pdfUrl="/src/resources/sample.pdf" />
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
};

export default Home;
