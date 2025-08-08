import React, { useContext } from "react";
import './CSS/ShopCategory.css'
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from '../Components/Assets/dropdown_icon.png';
import Item from "../Components/Item/Item";


const ShopCategory = (props)=>{

  const {all_product} = useContext(ShopContext);
  return(
    <>
      <div className="shop-category">
        <div className="shopcategory-banner d-flex align-items-center justify-content-between"> 
          <div className="banner-left-side">
            <h1 className="fw-bold">FLAT 50% OFF</h1>
            <p className="fw-medium"><span>12</span> Hours <span>20</span> Mins</p>
            <button className="border-0 text-white">Explore Now</button>
          </div>
          <div className="banner-right-side">
            <img className="banner" src={props.banner} alt="" />
          </div>
        </div>
        <div className="shopcategory-insort">
          <p className="m-0"><span>Showing 1-12</span> out of 36 products</p>
          <div className="shopcategory-sort">
            Sort by <img src={dropdown_icon} alt="" />
          </div>
        </div>
        <div className="shopcategory-products">
          {all_product.map((item, index)=>{
            if(props.category===item.category){
              return(
                <Item key={index} id={item.id} name={item.name} img={item.image} new_price={item.new_price} old_price={item.old_price} />
              )
            }
            else{
              return null;
            }
          })}
        </div>
          <div className="loadmore">
            <button>
              Explore More
            </button>
          </div>
      </div>
    </>
  )
}


export default ShopCategory;