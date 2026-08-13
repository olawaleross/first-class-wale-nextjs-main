"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "../features/ProductCard";

const productsBaseUrl = "https://api.escuelajs.co/api/v1/products";

async function getProducts(skip, limit) {
  const response = await fetch(
    `${productsBaseUrl}?offset=${skip}&limit=${limit}`,
  );

  const data = await response.json();

  return data;
}

const Main = () => {
  const [products, setProducts] = useState(null);


  useEffect(() => {
    const load = async () => {
      const data = await getProducts(0, 30);
      setProducts(data);
      console.log(data);
    };

    load();
  }, []);

  return (
    <div className="border-none p-4 overflow-y-scroll shadow font-bold text-lg row-span-1 col-span-1">
      <h1 className="text-xl mb-4"> Products</h1>

      {products && (
        <div className="flex gap-4 flex-wrap justify-evenly">
          {products.map((product) => {
            return (
             <ProductCard key={product.id} product={product}/>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Main;
