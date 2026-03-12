import React from "react";
import { SearchComponent } from "./SearchComponent";
export const NavbarComponent = () => {
  return (
    <div className="flex justify-between items-center px-2.5 py-1 bg-zinc-900 outline-zinc-700 outline-1">
      <div className="flex gap-2 items-center">
        <div className="h-[55px] bg-[url('/images/profile.png')] bg-cover bg-center w-[55px] cursor-pointer"></div>
        <p className="font-semibold text-md text-white">Dashboard</p>
      </div>
      <div>
        <SearchComponent />
      </div>
    </div>
  );
};
