import React, { useContext } from "react";
import './Item.css';
import { ShopContext } from "../../Context/ShopContext";

const Item = (props)=>{

  const{addCount} = useContext(ShopContext);

  return(
    <>
      <div key={props.id} className="item d-flex flex-column">
        <img src={props.img} alt="Product-Image" />
        <p>{props.name}</p>
        <div className="d-flex justify-content-between align-items-center">
          <div className="item-price d-flex justify-content-between">
            <div className="item-price-new">
              ${props.new_price}
            </div>
            <div className="item-price-old">
              ${props.old_price}
            </div>
          </div>
          <div className="add-cart">
            <button className="add-cart-btn" onClick={()=>{addCount(props.id)}}>Add</button>
          </div>
        </div>
      </div>
    </>
  )
}


export default Item;