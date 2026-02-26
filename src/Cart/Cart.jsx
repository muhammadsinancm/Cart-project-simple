import React, { useContext, useState } from "react";
import "./Cart.css";
import { ContextUse } from "../UseContext";
import './Carts.css'
import { useNavigate } from "react-router-dom";
function Cart() {

 const navigate = useNavigate();

    const [Data, saved] = useContext(ContextUse)
    const [cart, setCart] = useState(false);
console.log(saved);

    const Passing = ()=> {
      navigate('/First', {
        state:{
          datass:saved
        }
      })

    }
    
    
  return (
    <div>
      <div>
        <h1 className="Cart">{Data}cart</h1>
        <button onClick={()=>{setCart(false == cart)}} onClickCapture={Passing} className="Cart"> {Data}Cart</button>
        
      </div>
      
    </div>
  );
}

export default Cart;
