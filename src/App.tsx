import React from "react";
import AppRouter from "./routes/Router";
import { ThemeProvider } from "./contexts/ThemeContext";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300">
        <AppRouter />
      </div>
    </ThemeProvider>
  );
};

export default App;
