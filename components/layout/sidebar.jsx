"use client";

import { appContext } from "@/context/appContext";
import React, { useContext } from "react";

const Sidebar = () => {
  const { categories } = useContext(appContext);

  console.log(categories)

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
