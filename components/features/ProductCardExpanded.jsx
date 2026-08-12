import React, { useState } from "react";

const ProductCardExpanded = ({ setExpanded, expanded, product }) => {
  const [current, setCurrent] = useState(0);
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
            <img src={product.images[current]} alt="" />
          </div>
        </div>
        <div className="w-1/2"></div>
      </div>
    </div>
  );
};

export default ProductCardExpanded;
