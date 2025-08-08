import React, { useContext} from "react";
import { ShopContext } from "../Context/ShopContext";
import './CSS/Cart.css';

const Cart = () =>{

  const{all_product, cartCount, removeCart, DoIncrease, DoDecrease} = useContext(ShopContext);
  const shippingFee = 20;
  const getTotalAmount = ()=>{
    let totalAmount = 0;
    for(const item in cartCount){
      if(cartCount[item]>0){
        let total = all_product.find((product)=> product.id===Number(item));
        totalAmount += total.new_price * cartCount[item];
      }
    }
    return totalAmount;
  };
  
  return (
    <div className="cart ps-2 pe-2">
      <div className="mb-5">
        <div className="cart-items">
          <p>Items</p>
          <p>Name</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr className="m-0"/>
          {all_product.map((item, index)=>{
            if(cartCount[item.id]>0){
              return (
                <div className="cartitems-details" key={index}>
                  <img src={item.image} alt="" />
                  <p className="m-0">{item.name}</p>
                  <p className="m-0">{item.new_price}</p>
                  <div className="quentity d-flex flex-column flex-lg-row align-items-center justify-content-center text-center">
                    <button className="increase" onClick={()=>{DoIncrease("+", item.id)}}>+</button>
                    <p className="mb-0">{cartCount[item.id]}</p>
                    <button className="decrease" onClick={()=>{DoDecrease("-", item.id)}}>-</button>
                  </div>
                  <p className="m-0">{item.new_price * cartCount[item.id]}</p>
                  <div>
                    <button className="remove-button" onClick={()=>{removeCart(item.id)}}>X</button>
                  </div>
                </div>
              )
            }
          })}
      </div>
      
      <div className="cart-total d-flex flex-column flex-lg-row justify-content-around align-items-center mb-5">
        <div className="amount">
          <h1>Cart Total</h1>
          <table className="amount-table">
            <tbody>
              <tr>
                <td>Sub Total</td>
                <td className="td2">${getTotalAmount()}</td>
              </tr>
              <tr>
                <td>Shipping Fee</td>
                <td className="td2">${shippingFee}</td>
              </tr>
              <tr>
                <td>Total</td>
                <td className="td2">${getTotalAmount () ? getTotalAmount () + shippingFee : 0}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="promo-code">
          <p>If you have a promo code, Enter it here.</p>
          <input type="text"/>
          <button>Submit</button>
        </div>
      </div>
    </div>
  )
}


export default Cart;