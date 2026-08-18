import { appContext } from "@/context/appContext";
import React, { useContext } from "react";

const Checkout = ({ totalprice }) => {
  const { cart } = useContext(appContext);
  return (
    <div className="absolute z-100 bg-white/50 flex items-center justify-center w-full h-dvh top-0 left-0">
      <div className="bg-white w-full max-w-150 h-fit p-5 ">
        <h1 className="text-3xl font-bold">Shopper</h1>

        <div className="mt-2 flex flex-col">
          {cart &&
            cart.map((item, i) => {
              return (
                <div key={i} className="flex my-1 text-sm items-center gap-2">
                  <p>{item.title}</p>
                  <div className="flex-1 border border-dashed"></div>
                  <p className="flex items-center mr-2">
                    <span className="text-xs">X</span>
                    {item.quantity}
                  </p>
                  <p>${item.price}</p>
                  <p>(${item.price * item.quantity})</p>
                </div>
              );
            })}

          <div className="flex gap-2 items-center">
            <p>Vat</p>
            <div className="flex-1 border border-dashed"></div>
            <p className="my-2 text-right">
              ${((totalprice * 7.5) / 100).toLocaleString()}
            </p>
          </div>
          <div className="flex gap-3 my-1  items-center">
            <p>Total</p>
            <div className="flex-1 border border-dashed"></div>
            <p className="my-2 text-right">
              ${(totalprice + (totalprice * 7.5) / 100).toLocaleString()}
            </p>
          </div>
        </div>

        <p className="text-center">Thanks for shopping with us.</p>
      </div>
    </div>
  );
};

export default Checkout;
