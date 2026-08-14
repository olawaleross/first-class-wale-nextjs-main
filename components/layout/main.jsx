"use client";
import React, { useEffect, useState, useContext } from "react";
import ProductCard from "../features/ProductCard";
import { appContext } from "@/context/appContext";

const productsBaseUrl = "https://api.escuelajs.co/api/v1/products";

const Main = () => {
  const [products, setProducts] = useState(null);
  const { setLoading } = useContext(appContext);

  async function getProducts(skip, limit) {
    const response = await fetch(
      `${productsBaseUrl}?offset=${skip}&limit=${limit}`,
    );

    const data = await response.json();

    return data;
  }
  useEffect(() => {
    const load = async () => {
      try {
        setLoading((prev) => prev + 1);
        const data = await getProducts(0, 30);
        setProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading((prev) => prev - 1);
      }
    };

    load();
  }, [setLoading]);

  return (
    <div className="border-none p-4 overflow-y-scroll shadow font-bold text-lg row-span-1 col-span-1">
      <h1 className="text-xl mb-4"> Products</h1>

      {products && (
        <div className="flex gap-4 flex-wrap justify-evenly">
          {products.map((product) => {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
      )}
    </div>
  );
};

export default Main;
