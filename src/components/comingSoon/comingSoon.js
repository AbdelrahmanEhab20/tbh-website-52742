import React, { useState, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";

import "./comingSoon.css";
import whiteArrowGIf from "../../imgs/whiteArrowGIf.gif";
import facebookIcon from "../../imgs/facbookNewIcon.webp";
import instagramIcon from "../../imgs/instgramNewIcon.webp";
import facebookIconMobile from "../../imgs/facbookMobileVersion.webp";
import instagramIconMobile from "../../imgs/instgramMobileVersion.webp";
import appleStoreIcon from "../../imgs/appleStoreIcon.webp";
import googlePlayStoreIcon from "../../imgs/googlePlayStoreIcon.webp";
import errorIcon from "../../imgs/errorIcon.webp";
import logoComingSoonImage from "../../imgs/logoComingSoon.webp";
import { formLeftData, formRightData } from "./comingSoonData";
import axios from "axios";
import CustomAlert from "./CustomAlert";

function ComingSoonPage() {
  const emailLink = "https://inquiry.uat.thebusinesshub.space/inquiry";
  const [showCaptcha, setShowCaptcha] = useState(false);
  const handleCaptchaAppear = () => {
    // Set showCaptcha to true when the button is clicked
    setShowCaptcha(true);
  };
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [email, setEmail] = useState("");
  // const [emailError, setEmailError] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [showAlert, setShowAlert] = useState(false);
  const [isVerified, setVerified] = useState(false);

  const handleVerification = (response) => {
    // 'response' will be null if user interaction with reCAPTCHA failed
    setVerified(response !== null);
    // Trigger the action after verification is done
  };

  const handleButtonClick = () => {
    setShowAlert(true);
  };

  const handleAlertClose = () => {
    setShowCaptcha(false);
    setVerified(false);
    setShowAlert(false);
    window.location.reload();
  };
  const validateName = (name) => {
    // const namePattern = /^[a-zA-Z\s]+$/;
    return name.length > 0;
  };
  // const validateEmail = (value) => {
  //   const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  //   return emailPattern.test(value);
  // };
  const validatePhoneNumber = (phoneNumber) => {
    const phoneNumberPattern = /^0[0-9]{10}$/;
    return phoneNumberPattern.test(phoneNumber);
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    if (isSubmitted) {
      setNameError(validateName(value) ? "" : "*Invalid entered name");
    }
  };
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    // if (isSubmitted) {
    //   setEmailError(validateEmail(value) ? "" : "*Invalid email address");
    // }
  };
  const handlePhoneNumberChange = (e) => {
    const value = e.target.value;

    setPhoneNumber(value);

    if (isSubmitted) {
      setPhoneNumberError(
        validatePhoneNumber(`${value}`) ? "" : "*Invalid entered phone number"
      );
    }
  };
  const handleMessageChange = (e) => {
    const value = e.target.value;
    setMessage(value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setNameError(validateName(name) ? "" : "*Invalid entered name");
    // setEmailError(validateEmail(email) ? "" : "*Invalid email address");
    setPhoneNumberError(
      validatePhoneNumber(`${phoneNumber}`)
        ? ""
        : "*Invalid entered phone number"
    );

    if (nameError.length === 0 && phoneNumberError.length === 0 && isVerified) {
      // if () {

      var enquiryData = { name: name, phone: phoneNumber };
      if (email.length > 0) {
        enquiryData["email"] = email;
      }
      if (message.length > 0) {
        enquiryData["message"] = message;
      }

      const response = await axios.post(emailLink, enquiryData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.data.exitCode === 0) {
        handleButtonClick();
      }

      // }
    }
  };
  useEffect(() => {
    // Execute the action when isCaptchaVerified changes
    if (isVerified) {
      handleSubmit({ preventDefault: () => {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVerified]);
  return (
    <div>
      {/* Google reCAPTCHA */}
      {showCaptcha ? (
        <div>
          <div className="overlay"></div>
          <ReCAPTCHA
            className="captchaStyle"
            sitekey="6LcEZSkpAAAAANHpJAR61UZmDnlemrPGO-gkmFOg" // Replace with your Site Key
            onChange={handleVerification}
          />
        </div>
      ) : (
        <div></div>
      )}
      {showAlert ? (
        <CustomAlert
          title={"Message Sent!"}
          children={
            <p>
              Your message has been sent successfully. We'll be in touch shortly
              at <span>{phoneNumber}</span>. Thank you for reaching out!
            </p>
          }
          onClose={handleAlertClose}
        />
      ) : (
        <div></div>
      )}

      <div className="contentOfSections">
        {/* ################################### */}
        {/* Left Side Gif */}
        <div className="backGroundDiv">
          <div className="leftSideContainer">
            <img
              className="logoComingSoon"
              src={logoComingSoonImage}
              alt="LOGO"
            />

            <div className="upgradingContainer">
              <h1 className="secondTitle">{formLeftData.sectionTitle2}</h1>

              <div className="bouncing-loader">
                <div></div>
                <div></div>
                <div></div>
              </div>
            </div>
            <div className="AppStoreContainer">
              <img
                onClick={() => {
                  window.open(
                    "https://apps.apple.com/eg/app/the-business-hub/id6453887394",
                    "_blank"
                  );
                }}
                className="appleIconStyle"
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
                className="googleIconStyle"
                src={googlePlayStoreIcon}
                alt="google"
              />
            </div>
            <div className="mobileVersionContactSection">
              <button
                className="btnMobileVersion"
                onClick={() => {
                  const element = document.getElementById("formSection");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <div className="insideBTN">
                  <p>CONTACT US</p>
                  <img className="downGif" src={whiteArrowGIf} alt="gifDown" />
                </div>
              </button>{" "}
              <div className="socialLinksMobileVersionTop">
                <img
                  onClick={() => {
                    window.open(
                      "https://www.facebook.com/thebusinesshub.space?mibextid=LQQJ4d",
                      "_blank"
                    );
                  }}
                  className="socialIconMobile"
                  src={facebookIconMobile}
                  alt="facebook"
                />
                <img
                  onClick={() => {
                    window.open(
                      "https://instagram.com/thebusinesshub.space",
                      "_blank"
                    );
                  }}
                  className="socialIconMobile"
                  src={instagramIconMobile}
                  alt="instagram"
                />
              </div>
            </div>
          </div>
        </div>
        {/* ################################### */}
        {/* Right Side Gif */}
        <div className="rightSideContainer" id="formSection">
          {/* <h1>Right Side</h1> */}
          <h1 className="formTitle">{formRightData.sectionTitle1}</h1>
          <h1 className="formText">{formRightData.sectionText}</h1>
          <div className="formContent">
            <div
              className={nameError ? "inputContainerError" : "input-container"}
            >
              <div className="singleInputField">
                <label>FULL NAME*</label>
                <input
                  type="text"
                  id="customInput"
                  className="custom-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={handleNameChange}
                />
              </div>
              {nameError && (
                <img
                  className="errorIcon"
                  src={errorIcon}
                  alt="errorIconDesc"
                />
              )}
            </div>
            {nameError && <div className="errorStyle">{nameError}</div>}
            <br />
            <div
              className={
                phoneNumberError ? "inputContainerError" : "input-container"
              }
            >
              <div className="singleInputField">
                <label>PHONE NUMBER*</label>
                <input
                  type="text"
                  id="customInput"
                  className="custom-input"
                  placeholder="Enter your phone number"
                  value={phoneNumber}
                  onChange={handlePhoneNumberChange}
                />
              </div>
              {phoneNumberError && (
                <img
                  className="errorIcon"
                  src={errorIcon}
                  alt="errorIconDesc"
                />
              )}
            </div>
            {phoneNumberError && (
              <div className="errorStyle">{phoneNumberError}</div>
            )}

            {/* {emailError && <div className="errorStyle">{emailError}</div>} */}
            <br />
            <div className={"input-container"}>
              <div className="singleInputField">
                <label>EMAIL*</label>
                <input
                  type="text"
                  id="customInput"
                  className="custom-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={handleEmailChange}
                />
              </div>
              {/* {emailError && (
                <img
                  className="errorIcon"
                  src={errorIcon}
                  alt="errorIconDesc"
                />
              )} */}
            </div>
            <br />
            <div className="input-container">
              <div className="singleInputField">
                <label>MESSAGE</label>
                <textarea
                  rows="3"
                  type="text"
                  id="customInput"
                  className="custom-input"
                  placeholder="Enter your message"
                  value={message}
                  onChange={handleMessageChange}
                />
              </div>
              {/* <img
                  className="errorIcon"
                  src={errorIcon}
                  alt="errorIconDesc"
                /> */}
            </div>
            <br />
            <div className="btnAndSocialContainer">
              <button
                className="btnSubmit"
                onClick={() => {
                  handleSubmit({ preventDefault: () => {} });
                  if (
                    name.length > 0 &&
                    phoneNumber.length > 0 &&
                    nameError.length === 0 &&
                    phoneNumberError.length === 0
                  ) {
                    handleCaptchaAppear();
                  }
                }}
              >
                SUBMIT
              </button>
              <div className="socialLinks">
                <img
                  onClick={() => {
                    window.open(
                      "https://www.facebook.com/thebusinesshub.space?mibextid=LQQJ4d",
                      "_blank"
                    );
                  }}
                  className="socialIcon"
                  src={facebookIcon}
                  alt="facebook"
                />
                <img
                  onClick={() => {
                    window.open(
                      "https://instagram.com/thebusinesshub.space",
                      "_blank"
                    );
                  }}
                  className="socialIcon"
                  src={instagramIcon}
                  alt="instagram"
                />
              </div>
            </div>
            <br />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComingSoonPage;
