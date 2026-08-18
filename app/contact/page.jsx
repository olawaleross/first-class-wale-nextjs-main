"use client"
import React from "react";
import Header from "@/components/layout/header";
import Link from "next/link";

const Page = () => {
  return (
    <div className="flex flex-col bg-orange-50 font-mono gap-4 h-dvh text-gray-900 p-4 text-xl ">
      <Header />

      <main className="flex-1 flex items-center flex-col text-blue-700  justify-center gap-5 text-4xl font-bold">
        <Link href="https://github.com/olawaleross" className="underline">
          Built By Wale
        </Link>
        <p className="text-2xl no-underline text-black">Under Guidance of</p>
        <Link
          href={"https://github.com/paul-chukwuemeka "}
          className="underline"
        >
          Paul Chukwuemeka
        </Link>
      </main>
    </div>
  );
};

export default Page;
