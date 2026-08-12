import React from "react";
import Image from "next/image";
import Dropdown from "../ui/dropdown";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "New Arrivals", href: "/shop/new-arrivals" },
      { label: "Men", href: "/shop/men" },
      { label: "Women", href: "/shop/women" },
      { label: "Kids", href: "/shop/kids" },
      { label: "Sale", href: "/shop/sale" },
    ],
  },
  {
    label: "Categories",
    href: "/categories",
    children: [
      { label: "Electronics", href: "/categories/electronics" },
      { label: "Fashion", href: "/categories/fashion" },
      { label: "Home & Living", href: "/categories/home-living" },
      { label: "Beauty", href: "/categories/beauty" },
    ],
  },
  { label: "Deals", href: "/deals" },
  {
    label: "Account",
    href: "/account",
    children: [
      { label: "My Orders", href: "/account/orders" },
      { label: "Wishlist", href: "/account/wishlist" },
      { label: "Settings", href: "/account/settings" },
      { label: "Logout", href: "/logout" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  return (
    <div className="p-2 border-none row-span-1 px-4 flex items-center col-span-2">
      <h1 className="font-bold flex-1 text-2xl font-mono">Shoppper</h1>

      <ul className="flex gap-8 max-w-180 text-sm flex-1 justify-center">
        {navItems.map((item, i) => {
          return (
            <li key={i} className="cursor-pointer font-medium">
              {!item.children ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <Dropdown data={item} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Header;
