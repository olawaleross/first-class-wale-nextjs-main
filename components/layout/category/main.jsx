import React, { useContext, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/features/ProductCard";
import { appContext } from "@/context/appContext";

const Main = ({ id }) => {
  const url = `https://api.escuelajs.co/api/v1/categories/${id}/products`;
  const params = useSearchParams();
  const name = params.get("name");

  const [products, setProducts] = useState(null);
  const { setLoading } = useContext(appContext);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
      }
    }

    load();
  }, [url]);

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
