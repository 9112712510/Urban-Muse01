/*import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';


const Cart = () => {

  const {products, currency, cartItems} =  useContext(ShopContext);

const [cartData, setCartData] = useState([]);

useEffect(()=>{
  const tempData = [];
  for(const items in cartItems){
    for(const item in cartItems[items]){
      if(cartItems[items][item] > 0) {
        tempData.push({
          _id : items,
          size: item,
          quantity:cartItems[items][item]
        })
      }
    }
  }
  setCartData(tempData);
  
},[cartItems])


  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'}/>
      </div>
      <div>
        {
          cartData.map((item,index)=>{
            const productData = products.find((product)=>product._id === item._id);

            return(
              <div key={index} className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                <div className=' flex items-start gap-6'>
                  <img className='w-16 sm:w-20' src={productData.image[0]} alt=''/>
                  <div>
                    <p className='text-xs sm:text-lg font-medium'>{productData.name}</p>

                  </div>
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Cart*/

import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";

const Cart = () => {
  const { products, currency, cartItems, removeFromCart, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const temp = [];
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        if (cartItems[productId][size] > 0) {
          temp.push({
            _id: productId,
            size,
            quantity: cartItems[productId][size],
          });
        }
      }
    }
    setCartData(temp);
  }, [cartItems]);

  const subtotal = cartData.reduce((acc, item) => {
    const p = products.find((prod) => prod._id === item._id);
    return acc + p.price * item.quantity;
  }, 0);
  const shipping = 10;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50">
     
     

      {/* -------- CART CONTENT -------- */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-10 tracking-tight">
          Your <span className="text-pink-500">Cart</span>
        </h2>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-12">
          {/* -------- LEFT: ITEMS -------- */}
          <div className="space-y-6">
            {cartData.map((item, index) => {
              const product = products.find((p) => p._id === item._id);
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border border-gray-100"
                >
                  {/* product image + info */}
                  <div className="flex items-center gap-6">
                    <img
                      src={product.image[0]}
                      alt={product.name}
                      className="w-28 h-32 object-cover rounded-lg"
                    />
                    <div>
                      <p className="text-lg font-semibold text-gray-800">{product.name}</p>
                      <p className="text-gray-500 mt-1">{currency}{product.price}</p>
                      <p className="text-sm text-gray-400 mt-1">Size: {item.size}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {/* quantity box */}
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      readOnly
                      className="w-20 border border-gray-300 rounded-md text-center py-2 text-gray-700"
                    />

                    {/* delete button */}
                    <button
                      onClick={() => removeFromCart(item._id, item.size)}
                      className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-600 transition"
                      aria-label="Remove item"
                    >
                      <i className="fa fa-trash text-lg"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* -------- RIGHT: TOTALS -------- */}
          <aside className="bg-white rounded-xl shadow-md p-8 h-fit border border-gray-100">
            <h3 className="text-2xl font-semibold mb-6">Cart Totals</h3>

            <div className="space-y-4 text-gray-700">
              <div className="flex justify-between border-b pb-2">
                <span>Subtotal</span>
                <span>{currency}{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Shipping Fee</span>
                <span>{currency}{shipping}</span>
              </div>
              <div className="flex justify-between font-bold text-xl pt-2">
                <span>Total</span>
                <span>{currency}{total.toFixed(2)}</span>
              </div>
            </div>

            <button onClick={()=>navigate('/place-order')} className="w-full mt-8 bg-black text-white py-4 rounded-md font-medium uppercase tracking-wide hover:bg-gray-800">
              Proceed To Checkout
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Cart;

