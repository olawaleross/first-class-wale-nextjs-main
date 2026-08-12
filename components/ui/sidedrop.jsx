"use client";

import Image from "next/image";
import { useState } from "react";

const Sidedrop = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <button
      className="flex  flex-col gap-1 w-full items-center"
      onClick={() => setIsOpen(!isOpen)}
      // onBlur={() => setIsOpen(false)}
    >
      <div className=" justify-between flex w-full items-center">
        <span>{data.label}</span>
        <Image
          src={"/chevron down.png"}
          width={15}
          height={15}
          alt="chevron"
          className={` translate-y-px duration-300 ${isOpen ? "rotate-180" : "rotate-270"}`}
        />
      </div>

      {
        isOpen && <div
        className={`flex flex-col text-lg w-45 duration-300  gap-2`}
      >
        {data.children.map((child, i) => (
          <a
            key={i}
            href={child.href}
            className="w-full cursor-pointer justify-between text-start items-start text-sm px-2 gap-4 text-nowrap"
          >
            {child.label}
          </a>
        ))}
      </div>
      }
    </button>
  );
};

export default Sidedrop;
