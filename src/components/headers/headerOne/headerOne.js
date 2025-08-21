import React from "react";
import firstHeaderImage from "../../../imgs/firstHeaderImage.webp";
import "./headerOne.css";
import { headerData } from "./headerOneData";
function HeaderOne() {
  return (
    <div className="firstHeaderContainer">
      <div className="contentFirstHeader">
        <div className="dataSection">
          <h1 className="firstTitle">{headerData.sectionTitle1}</h1>
          <div className="secondTitleContainer">
            <h1 className="secondTitle">{headerData.sectionTitle2}</h1>
          </div>
          <h3 className="textHeader">{headerData.sectionText}</h3>{" "}
          <button className="btnFirstHeader">GET STARTED</button>
        </div>
        <div className="imageSection">
          <img
            src={firstHeaderImage}
            alt="firstHeader"
            className="imageFirstHeader"
          />
        </div>
      </div>
    </div>
  );
}

export default HeaderOne;
