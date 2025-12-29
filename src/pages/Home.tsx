import React from 'react';
import Chatbot from '../components/Chat/Chatbot';
import PDFViewer from '../components/PDF/PDFViewer';

const Home: React.FC = () => {
  return (
    <div className="h-[calc(100vh-8rem)] w-full flex flex-col md:flex-row gap-6 animate-fade-in-up">
       {/* Left Section - Chatbot */}
       <div className='w-full md:w-1/3 lg:w-1/4 h-full'>
         <Chatbot />
       </div>

       {/* Right Section - PDF Viewer */}
       <div className='w-full md:w-2/3 lg:w-3/4 h-full'>
         <PDFViewer />
       </div>
    </div>
  );
};

export default Home;
