import React from "react";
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
const Sidebar = () => {
  return (
    <div className="border-none shadow font-bold text-lg p-4">
        <ul className=" gap-2 flex flex-col w-full text-sm flex-1">
          {navItems.map((item, i) => {
            return (
              <li key={i} className="cursor-pointer w-full font-normal">
                {!item.children ? (
                  <a href={item.href}>{item.label}</a>
                ) : (
                  <Sidedrop data={item} />
                )}
              </li>
            );
          })}
        </ul>
      </div>
  );
};

export default Sidebar;
