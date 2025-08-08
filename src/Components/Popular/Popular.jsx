import React, { useContext, useEffect, useRef, useState } from "react";
import './Popular.css';
import data_product from "../Assets/data";
// import Item from "../Item/Item";
import right_btn from "../Assets/right-arrow.png";
import left_btn from "../Assets/left-arrow.png";
import { ShopContext } from "../../Context/ShopContext";



const ITEM_WIDTH = 150;

const Popular = ()=>{
  const{timeCount, setTimeCount, addCount} = useContext(ShopContext);

// useEffect(()=>{
//   setInterval(() => {
//     setTimeCount((count)=>{return count===4 ? 1 : count+1});
//   }, 3000);
// },[]);

const [scrollPosition, setScrollPosition] = useState(0);
const containerRef = useRef(null);

const handelScroll = (scrollAmount)=>{
console.log("sca"+ scrollAmount);
  let newScrollPosition = scrollPosition + scrollAmount;

  setScrollPosition(newScrollPosition);
console.log("ssc"+ scrollPosition);
  if(containerRef.current){
    console.log("newsc"+ newScrollPosition);
      containerRef.current.scrollLeft = newScrollPosition;
    if(newScrollPosition>=450){
      console.log("newsc1"+ newScrollPosition);
      setScrollPosition(450);
    }
    else if(newScrollPosition<=0){
      setScrollPosition(0);
    }
  }

  if(scrollAmount===150){
    setTimeCount((count)=>{return count===4?4:count+1})
  }
  else{
    setTimeCount((count)=>{return count===1?1:count-1})
  }

};


  return(
    <>
      <div className="popular">
        <div className="d-flex flex-column align-items-center">
          <h1>POPULAR IN WOMEN</h1>
          <hr />
        </div>
        <div className="d-flex align-items-center justify-content-center">
          <img src={left_btn} className="left-btn d-none d-md-block d-lg-none" onClick={()=>{handelScroll(-ITEM_WIDTH)}} />
          <div className="popular-box" ref={containerRef}>
              <div className="popular-item pt-3 pb-3">
                {data_product.map((item, index)=>{
                  // return <Item key={index} id={item.id} name={item.name} img={item.image} new_price={item.new_price} old_price={item.old_price} />
                  return (
                    <div key={index} className={timeCount===item.id ?"select-img" : "item1" }>
                      <img src={item.image} alt="Product-Image" className="item-img" onClick={()=>{setTimeCount(item.id)}} />
                      <p className="item-name">{item.name}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="item-price1 d-flex justify-content-between">
                          <div className="item-price-new1">
                            ${item.new_price}
                          </div>
                          <div className="item-price-old1">
                            ${item.old_price}
                          </div>
                        </div>
                        <div className="add-cart1">
                          <button className="add-cart-btn1" onClick={()=>{addCount(item.id)}}>Add</button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
          </div>
          <img src={right_btn} className="right-btn d-none d-md-block d-lg-none" onClick={()=>{handelScroll(ITEM_WIDTH)}} />
        </div>
        <div className="mt-4">
          <ul className="d-none d-md-flex d-lg-none d-xl-none gap-3 align-items-center justify-content-center list-unstyled m-0">
            <li className={timeCount===1 ? "orange-dot" : "black-dot"}></li>
            <li className={timeCount===2 ? "orange-dot" : "black-dot"}></li>
            <li className={timeCount===3 ? "orange-dot" : "black-dot"}></li>
            <li className={timeCount===4 ? "orange-dot" : "black-dot"}></li>
          </ul>
        </div>
      </div>
    </>
  )
}


export default Popular;