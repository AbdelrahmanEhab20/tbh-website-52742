import React from "react";
// import ComingSoonPage from "./comingSoon/comingSoon";
import MainHeader from "./headers/mainHeader/mainHeader";
import Solutions from "./solutionsSection/solutions";
import Facilities from "./facilities/facilities";
import Digitalized from "./digitalizedSection/digitalized";
import GetOurAppSection from "./getOurApp/getOurApp";
import Companies from "./companies/companies";
import Contact from "./contactUs/contactUs";

function MainPage() {
  return (
    <div>
      <MainHeader />
      <Solutions />
      <Facilities />
      <Digitalized />
      <GetOurAppSection />
      <Companies />
      <Contact />
      {/* <ComingSoonPage /> */}
    </div>
  );
}

export default MainPage;
