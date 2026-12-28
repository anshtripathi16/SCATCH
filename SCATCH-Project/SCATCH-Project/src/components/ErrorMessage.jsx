import React from "react";
import { AlertCircle } from "lucide-react";

const ErrorMessage = ({ message = "Something went wrong. Please try again." }) => {
  return (
    <div className="error-alert-banner">
      <AlertCircle size={20} className="error-icon" />
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;
