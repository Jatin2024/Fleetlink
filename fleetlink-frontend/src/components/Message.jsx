import React from "react";

const Message = ({ text, type }) => {
  if (!text) return null;

  return (
    <div
      className={`alert ${type === "error" ? "alert-danger" : "alert-success"}`}
      role="alert"
    >
      {text}
    </div>
  );
};

export default Message;
