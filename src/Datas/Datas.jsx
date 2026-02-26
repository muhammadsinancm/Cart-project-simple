import React, { useEffect, useReducer, useState } from "react";
import "./Datas.css";
import "./Text.css";
import Cart from "../Cart/Cart";
import { ContextUse } from "../UseContext";
import RouterPath from "../RouterPath/RouterPath";

function fun(previos, action) {
  if (action.type === "first") {
    return [...previos, action.payload];
  }
}

function Datas() {
  const [cart, setCart] = useState(null);
  const [state, dispatch] = useReducer(fun, []);

  const Data = [
    { name: "js", number: 10 },
    { name: "python", number: 20 },
    { name: "java", number: 30 },
  ];

  return (
    <div>
      {Data.map((collections, index) => {
        return (
          <div
            key={index}
            onClick={() => {
              setCart(1 + cart);
              dispatch({ type: "first", payload: collections });
            }}
          >
            <div className="Datas">
              <h1 className="Text">{collections.name}</h1>
              <h1 className="Text">{collections.number}$</h1>
            </div>
          </div>
        );
      })}

      {state.map((single) => {

        return (
          <div>
            {/* <RouterPath value={single}/> */}
            <h1>{single.name}</h1>
            <h1>{single.number}</h1>
          </div>
          
        );
        
      })} 
      <ContextUse.Provider value={[cart, state]}>
        <Cart/>
        
      </ContextUse.Provider>

      {useEffect(() => {
        console.log("one time");
      }, [cart])}
      
    </div>
  );
}

export default Datas;
