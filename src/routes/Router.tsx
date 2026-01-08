import React, { useEffect, useRef, useState } from "react";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ChangePassword from "../pages/ChangePassword";

const NavigationLoader: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const initialMount = useRef(true);

  useEffect(() => {
    if (initialMount.current) {
      initialMount.current = false;
      return;
    }
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), 1000);
    return () => {
      window.clearTimeout(t);
    };
  }, [location.pathname]);

  return (
    <>
      {children}

      {loading && (
        <div className="fixed left-0 right-0 top-16 bottom-0 z-40 flex items-center justify-center bg-white">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-primary border-gray-300" />
        </div>
      )}
    </>
  );
};

const AppRouter: React.FC = () => {
  return (
    <Router>
      <NavigationLoader>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/change-password" element={<ChangePassword />} />
        </Routes>
      </NavigationLoader>
    </Router>
  );
};

export default AppRouter;
