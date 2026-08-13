import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/features/ProductCard";

const Main = ({ id }) => {
  const url = `https://api.escuelajs.co/api/v1/categories/${id}/products`;
  const params = useSearchParams();
  const name = params.get("name");

  const [products, setProducts] = useState(null);

  console.log(name);
  async function fetchByid() {
    const res = await fetch(url);
    const data = await res.json();

    return data;
  }

  useEffect(() => {
    async function load() {
      const data = await fetchByid();

      setProducts(data);
    }

    load();
  }, []);

  return (
    <div className="border-none p-4 overflow-y-auto shadow font-bold text-lg row-span-1 col-span-1">
      <h1 className="text-xl mb-4 capitalize">{name}</h1>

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
