// CustomAlert.js

import React from "react";
import "./CustomAlert.css";
import confirmGif from "../../imgs/TBH-ConfirmationTest.gif";
const CustomAlert = ({ title, message, children, onClose }) => {
  return (
    <div>
      <div className="overlay"></div>
      <div className="custom-alert">
        <div className="custom-alert-content">
          <img className="gifConfirmStyle" src={confirmGif} alt="apple" />
          <h1>{title}</h1>
          {children}
          <button onClick={onClose}>OK</button>
        </div>
      </div>
    </div>
  );
};

export default CustomAlert;
