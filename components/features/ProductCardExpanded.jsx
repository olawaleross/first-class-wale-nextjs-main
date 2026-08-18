import React, { useContext, useState } from "react";
import { ShoppingCartIcon} from "lucide-react";
import { appContext } from "@/context/appContext";
import Quantity from "../ui/quantity";

const ProductCardExpanded = ({ setExpanded, expanded, product }) => {
  const [current, setCurrent] = useState(0);
  const { setCart, cart } = useContext(appContext);

  const inCart = cart.find((item) => item.id === product.id) ?? null;


  return (
    <div
      className="absolute p-10 bg-black/10 flex items-center justify-center top-0 left-0 w-full border h-dvh"
      onClick={(event) => {
        event.stopPropagation();
        setExpanded(false);
      }}
    >
      <div
        className={`w-full flex bg-orange-50 duration-300 max-w-200 h-100 `}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="w-1/2 relative overflow-hidden flex">
          <button
            className="bg-white rounded-full active:scale-95 cursor-pointer duration-300 w-10 h-10 absolute top-5/11 right-2"
            onClick={() => {
              if (current < product.images.length - 1) {
                setCurrent(current + 1);
              } else {
                setCurrent(0);
              }
            }}
          >
            &gt;
          </button>
          <button
            className=" bg-white rounded-full active:scale-95 cursor-pointer duration-300 w-10 h-10 absolute top-5/11  left-2"
            onClick={() => {
              if (current > 0) {
                setCurrent(current - 1);
              } else {
                setCurrent(product.images.length - 1);
              }
            }}
          >
            &lt;
          </button>
          <div className="w-full flex">
            <img src={product.images[current]} alt={product.title} />
          </div>
        </div>
        <div className=" flex flex-col flex-1 p-8 gap-2">
          <div className=" text-2xl"> {product.title} </div>
          <div className="text-xs flex-1 font-normal ">
            {product.description}
          </div>

          <div className="text-2xl items-center flex justify-between font-bold ">
            <p>${product.price}</p>
            {inCart ? (
              <div className="flex items-center gap-2">
                <button
                  className="text-xs bg-red-500 hover:bg-red-600 px-3 py-3 text-white rounded-md "
                  onClick={() => {
                    setCart((prev) => {
                      return prev.filter((item) => item.id != product.id);
                    });
                  }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                className="bg-orange-500 text-xs flex items-center gap-2 text-white cursor-pointer py-2 px-4 rounded-md hover:bg-orange-600 transition-colors"
                onClick={() => {
                  setCart((prev) => [...prev, { ...product, quantity: 1 }]);
                }}
              >
                <ShoppingCartIcon width={15} /> Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardExpanded;
