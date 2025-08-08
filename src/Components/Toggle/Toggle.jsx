import React from "react";
import { Link } from "react-router-dom";


const Toggle = ()=>{


  return (
    <div className="d-block d-lg-none d-md-none">
      <ul className="d-flex align-items-center justify-content-center p-0 gap-3 decoration-none list-inline">
        <li className="nav-links"><Link className="link" to='/'>Home</Link></li>
        <li className="nav-links"><Link className="link" to='/Mens'>Mens</Link></li>
        <li className="nav-links"><Link className="link" to='/Womens'>Womens</Link></li>
        <li className="nav-links"><Link className="link" to='/Kids'>Kids</Link></li>
      </ul>
    </div>
  )
}


export default Toggle;