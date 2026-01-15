import React from "react";
import AppRouter from "./routes/Router";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white transition-colors duration-300">
      <AppRouter />
    </div>
  );
};

export default App;
