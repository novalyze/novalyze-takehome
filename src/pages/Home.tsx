import React, { useEffect, useRef, useState } from 'react';
import samplePdf from '../resources/sample.pdf';
import Header from '../components/Header';

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }

  interface SpeechRecognitionEvent extends Event {
    results: SpeechRecognitionResultList;
  }
}

const Home: React.FC = () => {
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    { sender: 'user', text: 'Hi!' },
    { sender: 'bot', text: 'Hello! How can I assist you with the PDF?' },
    { sender: 'user', text: 'What is on page 3?' },
    { sender: 'bot', text: 'Page 3 explains the methodology used in the study.' },
  ]);
  const [input, setInput] = useState('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        handleSend(transcript);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  useEffect(() => {
    const chatContainer = document.getElementById('chat-scroll');
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }, [messages]);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    recognitionRef.current?.start();
  };

 const generateReply = (message: string): string => {
  const msg = message.toLowerCase();

  const replies: { [key: string]: string } = {
    hello: 'Hello! How can I help you with the PDF today?',
    hi: 'Hi there! Need help with anything in the document?',
    'page 1': 'Page 1 contains the abstract and overview of the study.',
    'page 2': 'Page 2 introduces the background and literature review.',
    'page 3': 'Page 3 explains the methodology used in the study.',
    'page 4': 'Page 4 shows the results and key findings.',
    'page 5': 'Page 5 presents the discussion and interpretations.',
    'page 6': 'Page 6 includes the conclusion and future work.',
    summary: 'The PDF summarizes the findings of the experiment on the last page.',
    author: 'The document was written by Dr. Jane Doe and her team.',
    date: 'This document was published in March 2023.',
    thanks: 'You’re welcome!',
    thank: 'Happy to help!',
    'table of contents': 'The table of contents is located on page 1.',
    references: 'The references are listed at the end of the document.',
    conclusion: 'The conclusion discusses implications and future work.',
    abstract: 'The abstract summarizes the goals and findings of the paper.',
    appendix: 'The appendix provides supplementary data and charts.',
    figures: 'Figures and charts can be found throughout pages 3 to 5.',
    diagrams: 'Most diagrams are included in the methodology section.',
    charts: 'Charts illustrating the data are on pages 4 and 5.',
    data: 'Data collection methods are explained in the methodology section.',
    results: 'Results of the study are summarized on page 4.',
    methodology: 'Methodology is detailed on page 3.',
    experiment: 'The experiment setup is explained in the middle of the document.',
    hypothesis: 'The hypothesis is introduced early in the background section.',
    background: 'Background information is presented on page 2.',
    'literature review': 'Literature review is discussed early in the document.',
    purpose: 'The purpose of the document is to present the results of a scientific study.',
    objectives: 'The main objectives are outlined in the introduction.',
    keywords: 'Keywords are listed below the abstract.',
    introduction: 'The introduction provides context and purpose for the study.',
    'case study': 'Yes, the document includes a case study on page 3.',
    'key points': 'Key points are summarized in the conclusion.',
    'main idea': 'The main idea is to explore the effects of the tested variable.',
    summarypage: 'You’ll find the summary on the final page.',
    findings: 'Findings are shown in both the results and discussion sections.',
    discussion: 'The discussion section explores the meaning of the results.',
    interview: 'Yes, there’s an interview excerpt in the appendix.',
    participants: 'Participant demographics are outlined in the methodology.',
    'sample size': 'The study used a sample size of 100 participants.',
    funding: 'Funding sources are acknowledged in the footnotes.',
    acknowledgements: 'Acknowledgements are on the final page before references.',
    ethical: 'Ethical considerations are mentioned in the methodology.',
    'future work': 'Suggestions for future work are in the conclusion.',
    reproducibility: 'Yes, reproducibility is addressed in the discussion.',
    limitations: 'Limitations are listed near the end of the discussion.',
    peerreviewed: 'Yes, this is a peer-reviewed article.',
    'conflict of interest': 'No conflicts of interest were declared.',
    'pdf length': 'The document is 6 pages long.',
    language: 'The PDF is written in English.',
    doi: 'The DOI is listed on the first page under the title.'
  };

  for (const key in replies) {
    if (msg.includes(key)) {
      return replies[key];
    }
  }

  return "I'm sorry, I don't have an answer for that yet.";
};


  const handleSend = (msgOverride?: string) => {
    const userText = msgOverride ?? input.trim();
    if (!userText) return;

    const newMessages : any = [...messages, { sender: 'user', text: userText }];
    const botReply = generateReply(userText);
    newMessages.push({ sender: 'bot', text: botReply });

    setMessages(newMessages);
    setInput('');
    speak(botReply);
  };

  return (
    <>
      <Header />
      <div className="flex h-[calc(100vh-108px)] items-center justify-center bg-gray-background-dark">
        <div className="w-1/3 border-r border-gray-300 flex flex-col bg-white h-full">
          <div className="p-4 font-bold text-lg text-primary border-b">Chat Assistant</div>

          <div
            id="chat-scroll"
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-xs p-3 rounded-md text-sm ${msg.sender === 'user'
                    ? 'bg-complimentary text-white ml-auto'
                    : 'bg-gray-100 text-gray-800'
                  }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="p-4 border-t flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or speak..."
              className="flex-1 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={() => handleSend()}
              className="bg-primary text-white px-3 py-2 rounded-md text-sm"
            >
              Send
            </button>
            <button
              onClick={startListening}
              className="bg-secondary text-white px-3 py-2 rounded-md text-sm"
            >
              🎤
            </button>
          </div>
        </div>

        <div className="w-2/3 h-full">
          <iframe
            src={samplePdf}
            title="PDF Viewer"
            className="w-full h-full"
          />
        </div>
      </div>
    </>
  );
};

export default Home;
