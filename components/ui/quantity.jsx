import React, { useContext } from "react";
import { Plus, Minus } from "lucide-react";
import { appContext } from "@/context/appContext";

const Quantity = ({ inCart }) => {
  const { cart, setCart } = useContext(appContext);
  
  
  function handleIncrease() {
    const newCart = cart.map((item) => {
      if (item.id === inCart.id) {
        return { ...item, quantity: item.quantity + 1 };
      } else {
        return item;
      }
    });

    setCart(newCart);
  }
  function handleDecrease() {
    const newCart = cart.map((item) => {
      if (item.id === inCart.id) {
        return { ...item, quantity: item.quantity - 1 };
      } else {
        return item;
      }
    });

    setCart(newCart);
  }
  return (
    <div className="flex items-center gap-1 justify-between h-12 w-20">
      <button
        className="border active:scale-95 cursor-pointer disabled:opacity-50 disabled:active:scale-100"
        disabled={inCart.quantity === 1}
        onClick={handleDecrease}
      >
        <Minus />
      </button>
      <p className="text-[18px]">{inCart.quantity}</p>
      <button
        onClick={handleIncrease}
        className="border active:scale-95 cursor-pointer"
      >
        <Plus />
      </button>
    </div>
  );
};

export default Quantity;
