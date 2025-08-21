import React, { useState } from "react";
import "./carousel.css";
import leftWhitIconCarousel from "../../imgs/leftWhitIcon.webp";
import rightWhitIconCarousel from "../../imgs/rightWhitIcon.webp";

function Carousel({ data }) {
  const [slide, setSlide] = useState(0);

  const nextSlide = () => {
    setSlide(slide === data.length - 1 ? 0 : slide + 1);
  };

  const prevSlide = () => {
    setSlide(slide === 0 ? data.length - 1 : slide - 1);
  };
  return (
    <div className="carousel">
      <img
        className="arrow arrow-left"
        src={leftWhitIconCarousel}
        alt="leftSlideCarousel"
        onClick={prevSlide}
      />
      {data.map((singleItem, index) => {
        return (
          <img
            className={slide === index ? "slide" : "slide slide-hidden"}
            key={index}
            src={singleItem.src}
            alt={singleItem.alt}
          />
        );
      })}
      <img
        className="arrow arrow-right"
        src={rightWhitIconCarousel}
        onClick={nextSlide}
        alt="rightSlideCarousel"
      />
      <span className="indicators">
        {data.map((_, idx) => {
          return (
            <button
              key={idx}
              className={
                slide === idx ? "indicator" : "indicator indicator-inactive"
              }
              onClick={() => setSlide(idx)}
            ></button>
          );
        })}
      </span>
    </div>
  );
}

export default Carousel;
