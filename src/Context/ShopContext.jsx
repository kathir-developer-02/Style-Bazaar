import React, { createContext, useState} from "react";
import all_product from '../Components/Assets/all_product';

export const ShopContext = createContext();

const startNo =()=>{
  let no = {};
  for(let i=0; i<all_product.length+1; i++){
    no[i]=0;
  }
  return no;
}

const ContextProvider = ({children})=>{
  const[itemId, setItemId] = useState(0);
  const[cartItems, setCartItems] = useState([]);

  const[cartCount, setCartCount] = useState(startNo);

  const[timeCount, setTimeCount] = useState(1);

  const addCount =(pid)=>{
    setItemId(pid);
    const cart = all_product.find((item)=> item.id!=pid);
    setCartItems([...cartItems, cart]);
    setCartCount((prev)=>({...prev,[pid]:prev[pid]+1}));
  }

  const getTotalCount=()=>{
    let totalItems = 0;
    for(const item in cartCount){
      if(cartCount[item]>0){
        totalItems+=1;
      }
    }
    return totalItems;
  }

  const DoIncrease = (sign, id) =>{
    if(sign=== "+"){
      setCartCount((prev)=>({...prev,[id]:prev[id]+1}));
    }
  }

  const DoDecrease = (sign, id) =>{
    if(sign=== "-"){
      setCartCount((prev)=>({...prev,[id]:prev[id]-1}));
    }
  }

  const removeCart = (rid)=>{
    setCartCount((prev)=>({...prev,[rid]:prev[rid]=0}));
  }
 


  return(
    <ShopContext.Provider value={{all_product, addCount, itemId, cartItems, cartCount, getTotalCount, removeCart, DoIncrease, DoDecrease, timeCount, setTimeCount}}>
      {children}
    </ShopContext.Provider>
  )

}



export default ContextProvider;