import React, { useContext } from "react";
import Dropdown from "../ui/dropdown";
import { appContext } from "@/context/appContext";

const navItems = [
  { label: "Home", href: "/" },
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
  {
    label: "Cart",
    href: "/cart",
  },
];

const Header = () => {
  const { cart } = useContext(appContext);


  return (
    <div className="p-2 border-none row-span-1 px-4 flex items-center col-span-2">
      <h1 className="font-bold flex-1 text-2xl font-mono">Shoppper</h1>

      <ul className="flex gap-8 max-w-180 text-sm flex-1 justify-end">
        {navItems.map((item, i) => {
          return (
            <li key={i} className="cursor-pointer font-medium">
              {!item.children ? (
                item.label === "Cart" ? (
                  <a href={item.href}>
                    {item.label}
                    {cart?.length > 0 ? `(${cart.length})` : ""}
                  </a>
                ) : (
                  <a href={item.href}>{item.label}</a>
                )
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
