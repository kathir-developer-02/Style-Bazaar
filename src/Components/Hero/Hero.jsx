import React from "react";
import './Hero.css';
import hand_icon from '../Assets/hand_icon.png';
import arrow_icon from '../Assets/arrow.png';
import hero_img from '../Assets/hero_image.png';


const Hero = ()=>{

  return(
    <>
      <div className="hero d-flex justify-content-between p-3">
        <div className="left-side d-flex flex-column justify-content-center">
          <h2>NEW ARRIVALS ONLY</h2>
            <div>
              <div className="hero-hand-icon d-flex align-items-center">
                <p className="m-0">New</p>
                <img src={hand_icon} alt="" />
              </div>
              <p>Collections</p>
              <p>For Everyone</p>
            </div>
            <div className="hero-latest-btn">
              <p className="text-white">Latest Collections</p>
              <img src={arrow_icon} alt="" />
            </div>
        </div>
        <div className="right-side">
          <img src={hero_img} alt="" />
        </div>
      </div>
    </>
  )
}


export default Hero;