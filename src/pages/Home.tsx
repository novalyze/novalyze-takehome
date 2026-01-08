import React from "react";
import Header from "../components/Header";
import samplePdf from "../resources/sample.pdf";

const Home: React.FC = () => {
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-64px)] p-6 bg-gray-background-dark flex gap-6">
        <aside className="w-full lg:w-1/3 bg-white rounded p-4 shadow flex flex-col">
          <h2 className="font-bold">Chatbot</h2>
          <div className="mt-4 flex-1 overflow-auto space-y-3">
            <div className="p-3 rounded bg-gray-100"> how can I help?</div>
            <div className="p-3 rounded bg-primary text-white">
              I want to cancel my order
            </div>
            <div className="p-3 rounded bg-gray-100">what is your order no</div>
            <div className="p-3 rounded bg-primary text-white">34567</div>
          </div>

          <form
            className="mt-4 flex"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Chat input"
          >
            <input
              className="flex-1 border p-2"
              placeholder="Type a message"
              aria-label="Message"
            />
            <button type="submit" className="ml-2 bg-primary text-white px-3">
              Send
            </button>
          </form>
        </aside>

        <main className="flex-1 bg-white rounded p-4 shadow flex flex-col">
          <h2 className="font-bold">Pdf file</h2>
          <div className="mt-4 flex-1 border rounded overflow-hidden">
            <iframe
              src={samplePdf}
              title="Sample PDF"
              className="w-full h-full"
            />
          </div>
        </main>
      </div>
    </>
  );
};

export default Home;
