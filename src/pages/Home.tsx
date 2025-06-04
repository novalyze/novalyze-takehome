import React from "react";
import Header from '../components/Header';
import ChatBox from '../components/ChatBox';
import PDFViewer from '../components/PDFViewer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-background-dark">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-5rem)]">
          {/* Chat Section */}
          <div className="col-span-4 h-full overflow-hidden">
            <ChatBox />
          </div>
          
          {/* PDF Viewer Section */}
          <div className="col-span-8 h-full overflow-hidden">
            <PDFViewer pdfUrl="/src/resources/sample.pdf" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
