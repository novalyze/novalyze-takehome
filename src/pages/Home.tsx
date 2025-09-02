import React, { useState, useMemo } from "react";
import PageShell from "../components/PageShell";
import samplePdf from "../resources/sample.pdf";
import ChatWindow from "../components/ChatWindow";
import PdfViewer from "../components/PdfViewer";
import MobileViewToggle, { MobileView } from "../components/MobileViewToggle";

const Home: React.FC = () => {
  const [mobileView, setMobileView] = useState<MobileView>("chat");

  const chatPanelClass = useMemo(
    () =>
      `border-r border-gray-200 dark:border-neutral-700 flex flex-col w-full md:w-5/12 lg:w-4/12 h-full ${
        mobileView === "pdf" ? "hidden" : "flex"
      } md:flex`,
    [mobileView]
  );
  const pdfPanelClass = useMemo(
    () =>
      `${
        mobileView === "pdf" ? "flex" : "hidden"
      } md:flex flex-1 flex-col h-full`,
    [mobileView]
  );

  return (
    <PageShell className="">
      <MobileViewToggle value={mobileView} onChange={setMobileView} />
      <div className="flex flex-1 overflow-hidden">
        <section
          id="chat-panel"
          aria-label="Chat panel"
          role="tabpanel"
          hidden={mobileView === "pdf"}
          className={chatPanelClass}
        >
          <ChatWindow />
        </section>
        <section
          id="pdf-panel"
          aria-label="Document panel"
          role="tabpanel"
          className={pdfPanelClass}
        >
          <PdfViewer src={samplePdf} title="Embedded Document" />
        </section>
      </div>
    </PageShell>
  );
};

export default Home;
