import "./digitalized.css";
import React, { useState, useEffect } from "react";
import digitalizedImage from "../../imgs/digitalizedImageGrouped.webp";
import digitalizedImageGroupedMobile from "../../imgs/digitalizedImageGroupedMobile.webp";
import appleStoreIcon from "../../imgs/appleStoreIcon.webp";
import googlePlayStoreIcon from "../../imgs/googlePlayStoreIcon.webp";
function Digitalized() {
  const [sizeWebView, setWindowWidth] = useState(() => {
    const savedSizeWebView = localStorage.getItem("savedSizeWebView");
    return savedSizeWebView ? savedSizeWebView : window.innerWidth;
  });
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };
  // create an event listener
  useEffect(() => {
    window.addEventListener("resize", handleResize);
    localStorage.setItem("savedSizeWebView", sizeWebView);
  }, [sizeWebView]);
  return (
    <div className="sectionDigitStyle">
      <div className="imageHeaderDigit">
        <img
          src={
            sizeWebView < 801 ? digitalizedImageGroupedMobile : digitalizedImage
          }
          alt={`imageDigitalized`}
          className="imageStyleDigit"
        />
        <div className="divAppStores">
          <img
            onClick={() => {
              window.open(
                "https://apps.apple.com/eg/app/the-business-hub/id6453887394",
                "_blank"
              );
            }}
            className="appleIconStyleHeaders"
            src={appleStoreIcon}
            alt="apple"
          />
          <img
            onClick={() => {
              window.open(
                "https://play.google.com/store/apps/details?id=space.thebusinesshub.android&pcampaignid=web_share",
                "_blank"
              );
            }}
            className="googleIconStyleHeaders"
            src={googlePlayStoreIcon}
            alt="google"
          />
        </div>
      </div>
    </div>
  );
}

export default Digitalized;
