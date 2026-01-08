import React from "react";
import Header from "../components/Header";
import SignupForm from "../components/SignupForm";

const Signup: React.FC = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen flex items-center justify-center p-6 bg-gray-background-dark">
        <SignupForm />
      </div>
    </>
  );
};

export default Signup;
