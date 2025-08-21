import "./App.css";
import React, { useEffect, useState } from "react";
import loaderImage from "./imgs/loaderGifThreeWeb.gif";
import tbhLoaderMobileVersion from "./imgs/tbhLaoderMobileVersion.gif";

import Footer from "./components/footer/footer";
import MainPage from "./components/main";
import Navbar from "./components/navbar/navbar";

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [sizeWebView, setWindowWidth] = useState(() => {
    const savedSizeWebView = localStorage.getItem("savedSizeWebView");
    return savedSizeWebView ? savedSizeWebView : window.innerWidth;
  });
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };
  useEffect(() => {
    window.addEventListener("resize", handleResize);
    localStorage.setItem("savedSizeWebView", sizeWebView);
    // Simulate loading time, you might replace this with actual loading logic
    const fakeLoading = setTimeout(() => {
      setIsLoaded(true);
    }, 2000); // Adjust the duration as needed

    // Cleanup the timeout on component unmount or if loading completes early
    return () => clearTimeout(fakeLoading);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sizeWebView]);
  // Clear local storage on page load
  localStorage.clear();
  return isLoaded ? (
    <div>
      <Navbar />
      <MainPage />
      <Footer />
    </div>
  ) : (
    <div>
      <img
        style={{ width: "100%" }}
        alt="loader"
        src={sizeWebView < 575 ? tbhLoaderMobileVersion : loaderImage}
      />
    </div>
  );
}

export default App;
