import React from "react";
import { Link } from "react-router-dom";
import "./welcomeSection.scss";

import PastorsImage from "../../../assets/brand/pastors.png";

export default function WelcomeSection() {
  return (
    <section className="welcome-section">
      <div className="welcome-container">

        <div className="image-col">
          <img
            src={PastorsImage}
            alt="Methodist Church Kakuma 2 Pastors"
            className="pastors-img"
          />
        </div>

        <div className="text-col">
          <h1 className="main-heading">
            You're welcome to worship with us
          </h1>

         <p className="description-text">
            As pastors of the Methodist Church, we are honored in this divine moment to share God’s calling upon our hearts. We believe every person is created for His glory, and in this appointed time, He has sent us to reach you, to walk with you in faith, and to welcome you into His loving family.
            </p>

          <p className="description-text">
            We believe every life has purpose in Christ, and we are here to walk
            with you in faith and transformation.
          </p>

          <p className="sign-off">
        – PASTOR MSENWA ASUMANI 
          </p>

          <Link to="/about" className="btn-more">
            More About Us
          </Link>
        </div>

      </div>
    </section>
  );
}