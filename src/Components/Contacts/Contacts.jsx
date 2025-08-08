import React from "react";
import './Contacts.css';
import twitter_logo from '../Assets/twitter_logo.png';

const Contacts = ()=>{

  return(
    <>
      <div className="footer">
        <div className="contacts d-flex justify-content-around flex-lg-row flex-column">
          <div className="shop-details">
            <h1>STYLE BAZAAR.</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, optio blanditiis quod nisi possimus quo. Ea debitis consequuntur delectus tempora minima qui, sapiente, dicta, cum ut dolore repellendus provident odit.</p>
            <div className="links">
              <h2 className="m-0">F</h2>
              <img src={twitter_logo} alt="" />
              <h2 className="m-0">in</h2>
            </div>
          </div>
          <div className="company">
            <h2>COMPANY</h2>
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Delivery</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div className="contact-details">
            <h2>GET IN TOUCH</h2>
            <p className="m-0">+01-3232-4534</p>
            <p>stylebazaar@gmail.com</p>
          </div>
        </div>
        <div className="copy-rights text-center">
          <hr/>
          <p>Copyright 2025 <span>c</span> StyleBazaar.com - All Rights Reserved. </p>
        </div>
      </div>
    </>
  )
}


export default Contacts;