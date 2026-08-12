"use client";

import Image from "next/image";
import { useState } from "react";

//props
// props are used to pass data from parent component to child component
// props are read-only

const Dropdown = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <button
      className="flex gap-1 relative items-center"
      onClick={() => setIsOpen(!isOpen)}
      onBlur={() => setIsOpen(false)}
    >
      <span>{data.label}</span>
      <Image
        src={"/chevron down.png"}
        width={15}
        height={15}
        alt="chevron"
        className={` translate-y-px duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
      />

      <div className={`flex flex-col absolute top-8 bg-orange-100/20 -right-2 shadow-lg text-lg w-45 duration-300  gap-2 ${isOpen ? "rounded-none" : "hidden rounded-full w-0 h-0 p-0"}`}>
        {data.children.map((child, i) => (
          <a
            key={i}
            className="w-full justify-between cursor-pointer hover:bg-orange-100/60 p-2 flex items-center gap-4 text-nowrap"
          >
            {child.label}{" "}
            <Image
              src={"/chevron down.png"}
              width={15}
              height={15}
              alt="chevron"
              className={` -rotate-90 translate-y-px`}
            />
          </a>
        ))}
      </div>
    </button>
  );
};

export default Dropdown;
