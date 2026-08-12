"use client";

import React, { useState, useEffect } from "react";
import Sidedrop from "../ui/sidedrop";

const navItems = [
  {
    label: "Corporate Wear",
    href: "/corporate",
    children: [
      { label: "Suits", href: "/corporate/suits" },
      { label: "Shirts", href: "/corporate/shirts" },
      { label: "Trousrs", href: "/corporate/trousers" },
      { label: "Ties", href: "/corporate/ties" },
      { label: "Shoes", href: "/corporate/shoes" },
    ],
  },
  {
    label: "Occasion Wear",
    href: "/occasion-wear",
    children: [
      { label: "Agbada", href: "/occasion-wear/agbada" },
      { label: "Caftans", href: "/occasion-wear/caftans" },
      { label: "Aso-Ebi", href: "/occasion-wear/aso-ebi" },
      { label: "Wedding Guest", href: "/occasion-wear/wedding-guest" },
    ],
  },
  {
    label: "Traditional Attire",
    href: "/traditional-attire",
    children: [
      { label: "Agbada Sets", href: "/traditional-attire/agbada-sets" },
      { label: "Buba & Iro", href: "/traditional-attire/buba-iro" },
      { label: "Senator Wear", href: "/traditional-attire/senator" },
    ],
  },
  { label: "Lookbook", href: "/lookbook" },
];

const categoriesUrl = "https://api.escuelajs.co/api/v1/categories";

const Sidebar = () => {
  const [categories, setCategories] = useState(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch(categoriesUrl);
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
            <a key={i}
            href={`/category/${item.slug}`}
            className="cursor-pointer capitalize">
              {item.name}
            </a>
          );
        })}
      </ul>
    </div>
  );
};

export default Sidebar;
