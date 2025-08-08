import React from "react";
import './Offers.css';
import exclusive_img from '../Assets/exclusive_image.png';


const Offers = ()=>{

  return(
    <>
      <div className="offers d-flex flex-column flex-md-row flex-lg-row ps-lg-5 pe-lg-5">
        <div className="left-sides d-lg-flex flex-lg-column justify-content-lg-center">
          <h1 className="display-1">Exclusive</h1>
          <h1 className="display-1">Offers For You</h1>
          <p>ONLY ON BEST SELLERS PRODUCTS</p>
          <button>Check Now</button>
        </div>
        <div className="right-sides">
          <img src={exclusive_img} alt="" />
        </div>
      </div>
    </>
  )
}


export default Offers;