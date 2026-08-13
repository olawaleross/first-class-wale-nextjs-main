"use client";

import React, { useState, useEffect } from "react";

const categoriesUrl = "https://api.escuelajs.co/api/v1/categories";

const Sidebar = () => {
  const [categories, setCategories] = useState(null);

  useEffect(() => {
    async function fetchCategories(skip = 0, limit = 5) {
      try {
        const response = await fetch(
          `${categoriesUrl}?offset=${skip}&limit=${limit}`,
        );
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchCategories();
  }, []);

  return (
    <div className="border-none shadow font-bold text-lg p-4">
      <h2 className="text-xl font-bold mb-4">Categories</h2>
      <ul className=" gap-3 flex flex-col w-full text-sm font-medium flex-1">
        {categories?.map((item, i) => {
          return (
            <a
              key={i}
              href={`/category/${item.id}?name=${item.slug}`}
              className="cursor-pointer capitalize"
            >
              {item.name}
            </a>
          );
        })}
      </ul>
    </div>
  );
};

export default Sidebar;
