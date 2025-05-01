import React from "react";
import Header from '../components/Header';
import sample from '../resources/sample.pdf'

const Home: React.FC = () => {
  return (
    <>
      <Header />
      <div className="flex py-0 px-0 h-screen bg-gray-background-dark">
        {/* Left Section - 30% width */}
        <div className="w-[25%] bg-gray-400 p-8 shadow-md">
          <h1 className="text-4xl py-2 font-light text-black-900">Get started here</h1>
          <p className="mt-4 text-gray-600">
          </p>
          <input type="text" className="border w-[100%] px-4 py-2.5 focus:border-2 focus:border-black-500 focus:outline-none" placeholder="Ask anything" />
          <ul className="mt-6 space-y-3 text-gray-900 text-base">
            <li className="cursor-pointer hover:text-gray-600">&rarr;&nbsp;&nbsp;What is Novalyze AI?</li>
            <li className="cursor-pointer hosver:text-gray-600">&rarr;&nbsp;&nbsp;How do we help businesses?</li>
            <li className="cursor-pointer hover:text-gray-600">&rarr;&nbsp;&nbsp;Current world of logistics</li>
            <li className="cursor-pointer hover:text-gray-600">&rarr;&nbsp;&nbsp;Introducition to marketplace</li>
          </ul>
        </div>

        {/* Right Section - 70% width */}
        <div className="w-[75%] bg-black pl-5 pr-5 text-white">
          {/* You can customize this part as needed */}
          {/* <div className="w-full h-screen p-4"> */}
          <embed
            src={sample}
            title="PDF Viewer"
            width="100%"
            height="100%"
          />
        </div>
      </div>
      {/* </div> */}
    </>
  );
};

export default Home;
