"use client";
import React, { useContext } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import Main from "@/components/layout/category/main";
import Loading from "@/components/features/Loading";
import { appContext } from "@/context/appContext";

const Page = () => {
  const { id } = useParams();
  const { loading } = useContext(appContext);

  return (
    <div className="bg-orange-50 font-mono gap-4 grid-rows-[50px_1fr] grid grid-cols-[200px_1fr] h-dvh text-gray-900 p-4 text-xl ">
      {loading < 0 ? (
        <Loading />
      ) : (
        <>
          <Header />
          <Sidebar />
          <Main id={id} />
        </>
      )}
    </div>
  );
};

export default Page;
