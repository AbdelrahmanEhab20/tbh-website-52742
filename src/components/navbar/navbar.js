import "./navbar.css";
import TBHLogoWeb from "../../imgs/navbarLogo.webp";
import React from "react";

function Navbar() {
  return (
    <div className="navbarSection">
      <div className="navbarContent">
        <img src={TBHLogoWeb} alt="logo" className="logoWebView" />
        <button
          className="btnNavBar"
          onClick={() => {
            const element = document.getElementById("contactUsID");
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          CONTACT US
        </button>
      </div>
    </div>
  );
}

export default Navbar;
