import React, { useState, useEffect } from "react";
import "./mainHeader.css";
import leftIconCarousel from "../../../imgs/leftIconCarousel.webp";
import rightIconCarousel from "../../../imgs/rightIconCarousel.webp";

// Import all header images
import latestTrialFirstHeaderMobileVersionTRIALPX from "../../../imgs/latestTrialFirstHeaderMobileVersionTRIALPX.webp";
import latestTrialFirstHeader from "../../../imgs/latestTrialFirstHeader.webp";
import latestTrialSecondHeaderMobileVersionTRIALPX from "../../../imgs/latestTrialSecondHeaderMobileVersionTRIALPX.webp";
import latestTrialSecondHeader from "../../../imgs/latestTrialSecondHeader.webp";
import latestTrialThirdHeaderTESTMobileVersionTRIALPX from "../../../imgs/latestTrialThirdHeaderTESTMobileVersionTRIALPX.webp";
import latestTrialThirdHeader from "../../../imgs/latestTrialThirdHeader.webp";
import latestTrialFourthHeaderMobileVersionTRIALPX from "../../../imgs/latestTrialFourthHeaderMobileVersionTRIALPX.webp";
import latestTrialFourthHeader from "../../../imgs/latestTrialFourthHeader.webp";
import latestTrialFifthHeaderMobileVersionTRIALPX from "../../../imgs/latestTrialFifthHeaderMobileVersionTRIALPX.webp";
import latestTrialFifthHeader from "../../../imgs/latestTrialFifthHeader.webp";
import latestTrialLastHeaderMobileVersionTRIALPX from "../../../imgs/latestTrialLastHeaderMobileVersionTRIALPX.webp";
import latestTrialLastHeader from "../../../imgs/latestTrialLastHeader.webp";

function MainHeader() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentDotsIndex, setCurrentDotsIndex] = useState(0);
  const [sizeWebView, setWindowWidth] = useState(() => {
    const savedSizeWebView = localStorage.getItem("savedSizeWebView");
    return savedSizeWebView ? savedSizeWebView : window.innerWidth;
  });
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };

  var imagesHeadersList = [
    {
      mobile: latestTrialFirstHeaderMobileVersionTRIALPX,
      web: latestTrialFirstHeader,
    },
    {
      mobile: latestTrialSecondHeaderMobileVersionTRIALPX,
      web: latestTrialSecondHeader,
    },
    {
      mobile: latestTrialThirdHeaderTESTMobileVersionTRIALPX,
      web: latestTrialThirdHeader,
    },
    {
      mobile: latestTrialFourthHeaderMobileVersionTRIALPX,
      web: latestTrialFourthHeader,
    },
    {
      mobile: latestTrialFifthHeaderMobileVersionTRIALPX,
      web: latestTrialFifthHeader,
    },
    {
      mobile: latestTrialLastHeaderMobileVersionTRIALPX,
      web: latestTrialLastHeader,
    },
  ];
  const shiftLeft = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + imagesHeadersList.length) % imagesHeadersList.length
    );
    setCurrentDotsIndex(
      (prevIndex) => (prevIndex - 1 + dotsList.length) % dotsList.length
    );
  };

  const shiftRight = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imagesHeadersList.length);
    setCurrentDotsIndex((prevIndex) => (prevIndex + 1) % dotsList.length);
  };
  var dotsList = [
    <div
      className={currentDotsIndex === 0 ? "singleSelectedDot" : "singleDot"}
    ></div>,
    <div
      className={currentDotsIndex === 1 ? "singleSelectedDot" : "singleDot"}
    ></div>,
    <div
      className={currentDotsIndex === 2 ? "singleSelectedDot" : "singleDot"}
    ></div>,
  ];

  // create an event listener
  useEffect(() => {
    window.addEventListener("resize", handleResize);
    localStorage.setItem("savedSizeWebView", sizeWebView);
    // // Set up the interval (every two seconds)
    const intervalId = setInterval(() => {
      shiftRight();
    }, 3000);

    // // Clean up the interval on component unmount
    return () => {
      clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sizeWebView]);
  // const [loadedObjects, setLoadedObjects] = useState([]);

  // const handleObjectLoad = (index) => {
  //   setLoadedObjects((prevLoadedObjects) => [...prevLoadedObjects, index]);
  // };

  // const isObjectLoaded = (index) => {
  //   return loadedObjects.includes(index);
  // };
  return (
    <div className="headerOneTrial">
      <div className="imageHeader">
        <img
          src={
            // isObjectLoaded(currentIndex)
            //   ?
            sizeWebView < 575
              ? imagesHeadersList[currentIndex].mobile
              : imagesHeadersList[currentIndex].web
            // : sizeWebView < 575
            // ? tbhLoaderMobileVersion
            // : loaderImage
          }
          // onLoad={() => handleObjectLoad(currentIndex)}
          alt={`trialIMageThree ${imagesHeadersList[currentIndex]}`}
          className="trialImageStyle"
        />
        {/* {isObjectLoaded(currentIndex) && ( */}
        <div className="divCarousel">
          <img
            src={leftIconCarousel}
            onClick={shiftLeft}
            alt="leftIconAlt"
            className="carouselIcon"
          />
          <div className="dotsContainer">
            {dotsList.map((singleDot, index) => (
              <div key={index}>{singleDot}</div>
            ))}
          </div>
          <img
            src={rightIconCarousel}
            onClick={shiftRight}
            alt="rightIconAlr"
            className="carouselIcon"
          />
        </div>
      </div>
    </div>
  );
}

export default MainHeader;
