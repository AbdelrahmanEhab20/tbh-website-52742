import React from "react";
import "./facilities.css";
import freeWifiIcon from "../../imgs/freeWifiIcon.webp";
import securityIcon from "../../imgs/securityIcon.webp";
import LedIcon from "../../imgs/LedIcon.webp";
import cafeteriaIcon from "../../imgs/cafteriaIcon.webp";
import printerIcon from "../../imgs/printerIcon.webp";
import whiteBoardIcon from "../../imgs/whiteBoardIcon.webp";
function Facilities() {
  var listOfELements = [
    {
      title: "Free Wifi",
      text1: "Stay",
      text2: "Connected",
      icon: freeWifiIcon,
    },
    {
      title: "Security",
      text1: "Enhancing",
      text2: "Safety",
      icon: securityIcon,
    },
    {
      title: "Printer",
      text1: "Print",
      text2: "with Ease",
      icon: printerIcon,
    },
    {
      title: "LED Screen",
      text1: "Brilliant",
      text2: "Visuals",
      icon: LedIcon,
    },
    {
      title: "White Board",
      text1: "Team",
      text2: "Planning",
      icon: whiteBoardIcon,
    },
    {
      title: "Cafeteria",
      text1: "Hot",
      text2: "Beverages",
      icon: cafeteriaIcon,
    },
  ];

  return (
    <div className="mainContainerFacilities">
      <div className="facilitiesContainer">
        <div className="hrStyle"></div>
        <div className="elementsFacilities">
          {listOfELements.map((singleItem, index) => (
            <div key={index} className="singleELement">
              <img
                src={singleItem.icon}
                alt={singleItem.title}
                className="iconStyleItem"
              />
              <div className="itemDetails">
                <h1 className="itemDetailsTitle">{singleItem.title}</h1>

                <h3 className="itemDetailsText">{singleItem.text1}</h3>

                <h3 className="itemDetailsText">{singleItem.text2}</h3>
              </div>
            </div>
          ))}
        </div>
        <div className="hrStyle"></div>
      </div>
    </div>
  );
}

export default Facilities;
