import React, { useContext, useState } from "react";
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png'
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import menu from "../Assets/menu_13313673.png";
import close from "../Assets/icons8-close-64.png";
import Toggle from "../Toggle/Toggle";

const Navbar = ()=>{
  const{getTotalCount} = useContext(ShopContext);
  const menuClick = (op)=>{
    console.log(op);
  }
  const[toggleCon, setToggleCon] = useState(false);

  const toggle = ()=>{
      toggleCon ? setToggleCon(false) : setToggleCon(true);

  }

  return (
    <>
      <div className="navbars">
        <div className="nav d-flex justify-content-between align-items-center">
          <div className="nav-logos d-flex flex-column align-items-center">
            <img src={logo} alt="" />
            <p>STYLE</p>
          </div>
            <ul className="nav-menus d-none d-md-none d-md-flex d-lg-flex align-item=lg-center">
              <li className="nav-links" onClick={()=>menuClick("home")}><Link className="link" to='/'>Home</Link></li>
              <li className="nav-links" onClick={()=>menuClick("mens")}><Link className="link" to='/Mens'>Mens</Link></li>
              <li className="nav-links" onClick={()=>menuClick("womens")}><Link className="link" to='/Womens'>Womens</Link></li>
              <li className="nav-links" onClick={()=>menuClick("kids")}><Link className="link" to='/Kids'>Kids</Link></li>
            </ul>
            <div className="nav-toggle d-md-none d-lg-none" id="nav-toggle">
              <img src={menu} width="30px" height="30px" alt="menu" onClick={()=>{toggle()}} />
            </div>
            <div className="nav-login-cart d-flex align-items-center pe-3">
              <Link to='/Login'><button className="login-btn">Login</button></Link>
              <Link to='/Cart'><img src={cart_icon} alt="" className="cart-img" /></Link>
              <p className="count">{getTotalCount()}</p>
            </div>
        </div>
        <div className="d-none d-md-block d-lg-none">
          <ul className="d-flex align-items-center justify-content-center p-0 gap-5 decoration-none list-inline">
            <li className="nav-links"><Link className="link" to='/'>Home</Link></li>
            <li className="nav-links"><Link className="link" to='/Mens'>Mens</Link></li>
            <li className="nav-links"><Link className="link" to='/Womens'>Womens</Link></li>
            <li className="nav-links"><Link className="link" to='/Kids'>Kids</Link></li>
          </ul>
        </div>
        {toggleCon ? <Toggle /> : "" }
      </div>
    </>
  )
}

export default Navbar;