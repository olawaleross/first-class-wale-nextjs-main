import React from "react";
import Header from "@/components/layout/header";
import Link from "next/link";

const Page = () => {
  return (
    <div className="bg-orange-50 font-mono gap-4 flex flex-col h-dvh text-gray-900 p-4 text-xl ">
      <Header />
      <main className="border flex-1 flex items-center justify-center">
        <div className=" w-full flex gap-5 flex-col items-center justify-center max-w-120 h-50">
            <h1 className="text-3xl font-semibold">Your cart is Empty</h1>
            <Link href={"/"}>
            <button className="bg-orange-500 cursor-pointer text-white hover:bg-orange-600 p-2 w-30 text-sm rounded-md h-10">
                Go To Store
            </button>
            </Link>
        </div>
      </main>
    </div>
  );
};

export default Page;
