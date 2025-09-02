import React from "react";
import Header from "./Header";

export const PageShell: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main
        className={`flex-1 flex flex-col overflow-hidden bg-[var(--color-gray-background-light)] dark:bg-[var(--color-gray-background-dark)] transition-colors ${className}`}
      >
        {children}
      </main>
    </div>
  );
};

export default PageShell;
