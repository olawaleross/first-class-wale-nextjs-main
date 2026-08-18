"use client";
import React, { useContext, useState } from "react";
import Header from "@/components/layout/header";
import Link from "next/link";
import { appContext } from "@/context/appContext";
import CartRow from "@/components/features/CartRow";
import Checkout from "@/components/features/Checkout";

const Page = () => {
  const { cart } = useContext(appContext);
  const [isCheckout, setIsCheckout] = useState(false);

  const prices = cart.map((item) => item.price * item.quantity);

  const totalprice =
    prices.length > 0 && prices.reduce((acc, price) => acc + price);

  return (
    <div className="bg-orange-50 font-mono gap-4 flex flex-col h-dvh text-gray-900 p-4 text-xl ">
      <Header />

      {isCheckout && <Checkout totalprice={totalprice} />}
      <main className="flex-1 flex items-center justify-center">
        {cart && cart.length === 0 ? (
          <div className=" w-full flex gap-5 flex-col items-center justify-center max-w-120 h-50">
            <h1 className="text-3xl font-semibold">Your cart is Empty</h1>
            <Link href={"/"}>
              <button className="bg-orange-500 cursor-pointer text-white hover:bg-orange-600 p-2 w-30 text-sm rounded-md h-10">
                Go To Store
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex-1 p-2 flex flex-col gap-2 border w-full h-full overflow-y-auto">
            <div className="flex-1 overflow-y-auto flex flex-col gap-2 ">
              {cart.map((item) => {
                return <CartRow key={item.id} item={item} />;
              })}
            </div>

            <p className="my-2 text-right">
              total price: ${totalprice.toLocaleString()}
            </p>
            <button
              className="border py-2 capitalize cursor-pointer hover:bg-orange-600 bg-orange-500 font-semibold text-2xl text-white "
              onClick={() => setIsCheckout(true)}
            >
              Checkout
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Page;
