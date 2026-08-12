import React, { useState } from "react";
import ProductCardExpanded from "./ProductCardExpanded";

const ProductCard = ({ product }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="border cursor-pointer border-gray-200 w-50 h-65"
      onClick={() => {
        setExpanded(true);
 
      }}
    >
      <img
        src={product.images[0]}
        width={100}
        className="w-full object-center"
        height={100}
      />
      <div className="p-1">
        <p className="text-xs">{product.title}</p>
        <p className="text-sm">${product.price}</p>
      </div>

      {expanded && <ProductCardExpanded product={product} setExpanded={setExpanded} expanded={expanded} />}
    </div>
  );
};

export default ProductCard;
