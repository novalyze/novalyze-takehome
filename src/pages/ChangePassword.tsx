import React from "react";
import Header from "../components/Header";
import ChangePasswordForm from "../components/ChangePasswordForm";

const ChangePassword: React.FC = () => {
  return (
    <>
      <Header />
      <div className="flex min-h-screen items-center justify-center bg-gray-background-dark">
        <ChangePasswordForm />
      </div>
    </>
  );
};

export default ChangePassword;
