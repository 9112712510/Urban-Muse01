/*import { createContext, useEffect, useState } from "react";
import {products} from "../assets/assets";
import { toast } from "react-toastify";

export const ShopContext = createContext();


const ShopContextProvider = (props)=>{

const currency = '₹';
const delivery_Fee = 10;
const [search, setSearch] = useState('');
const [showSearch, setShowsearch] = useState(false);
const [cartItems, setCartitems] = useState({});

const addToCart= async (ItemID,size) =>{

  if (!size) {
    toast.error('Select Product Size');
    return;
  }
  let cartData = structuredClone(cartItems);

  if (cartData[ItemID]) {
    if (cartData[ItemID][size]) {
      cartData[ItemID][size] += 1;
    }
    else{
      cartData[ItemID][size] = 1;
    }
  }
  else{
    cartData[ItemID ]= {};
    cartData[ItemID][size] = 1;
  }
  setCartitems(cartData);
}


const getCartCount = () =>{
  let totalCount = 0;
   for(const items in cartItems){
    for (const item in cartItems[items]){
      try {
        if(cartItems[items][item] > 0) {
          totalCount += cartItems[items][item];
        }
      } catch (error) {
        
      }
    }
    }
    return totalCount;
  }
      
      
      
      const value = {
     products, currency, delivery_Fee,
     search, setSearch, showSearch, setShowsearch,cartItems,addToCart,
     getCartCount
  }

  return(
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider;*/



import { createContext, useState } from "react"; 
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

  const currency = '₹';
  const delivery_Fee = 10;
  const [search, setSearch] = useState('');
  const [showSearch, setShowsearch] = useState(false);
  const [cartItems, setCartitems] = useState({});
  const navigate = useNavigate();

  // ➡ Add to cart
  const addToCart = (ItemID, size) => {
    if (!size) {
      toast.error('Select Product Size');
      return;
    }
    let cartData = structuredClone(cartItems);

    if (cartData[ItemID]) {
      if (cartData[ItemID][size]) {
        cartData[ItemID][size] += 1;
      } else {
        cartData[ItemID][size] = 1;
      }
    } else {
      cartData[ItemID] = {};
      cartData[ItemID][size] = 1;
    }
    setCartitems(cartData);
  };

  // ✅ New: Remove item from cart completely for a given size
  const removeFromCart = (ItemID, size) => {
    setCartitems(prev => {
      const updated = structuredClone(prev);

      if (updated[ItemID] && updated[ItemID][size]) {
        // remove the size completely
        delete updated[ItemID][size];

        // if no sizes left for this product, remove the product key
        if (Object.keys(updated[ItemID]).length === 0) {
          delete updated[ItemID];
        }
      }
      return updated;
    });
  };

  // total count
  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (error) {}
      }
    }
    return totalCount;
  };

  const value = {
    products,
    currency,
    delivery_Fee,
    search,
    setSearch,
    showSearch,
    setShowsearch,
    cartItems,
    addToCart,
    removeFromCart,   // ✅ export the new function
    getCartCount,
    navigate
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
