// rules of components
// 1. Components name must start with a capital letter
// 2. Components must return a single parent element
// 3. Components can return multiple elements wrapped in a fragment
// 4. Components can return null or false to render nothing
// 5. Components can return other components

import Header from "../components/layout/header";
import Main from "@/components/layout/main";
import Sidebar from "@/components/layout/sidebar";

export default function Home() {
  // return null; // this will render nothing
  return (
    <div className="bg-orange-50 font-mono gap-4 grid-rows-[50px_1fr] grid grid-cols-[200px_1fr] *:border h-dvh text-gray-900 p-4 text-xl ">
      <Header />
      <Sidebar />
      <Main />

    </div>
  );
}
