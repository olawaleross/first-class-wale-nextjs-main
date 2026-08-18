import React from "react";
import Quantity from "../ui/quantity";
import { useContext } from "react";
import { appContext } from "@/context/appContext";

const CartRow = ({ item }) => {
  const { setCart } = useContext(appContext);

  const total = item.quantity * item.price;

  return (
    <div key={item.id} className="border h-15 flex items-center gap-5 px-5">
      <img src={item.images[0]} width={50} height={50} alt="" />
      <p className="flex-1">{item.title}</p>
      <p className="text-sm font-semibold"> ${total.toLocaleString()}</p>
      <Quantity inCart={item} />
      <button
        onClick={() => {
          setCart((prev) => prev.filter((c) => c.id !== item.id));
        }}
      >
        Remove
      </button>
    </div>
  );
};

export default CartRow;
