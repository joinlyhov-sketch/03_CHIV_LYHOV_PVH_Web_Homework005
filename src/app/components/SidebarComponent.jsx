import React from "react";

export const SidebarComponent = () => {
  return (
    <>
      <div className="mt-3 ml-2 w-57.5 h-132.5 bg-zinc-950 px-3.5 rounded-xl text-white p-2 text-[0.8rem] outline-1 outline-zinc-800">
        <h1 className="text-sm">Menu</h1>
        <div className="mt-2 flex flex-col gap-1">
          <div className="bg-zinc-800 px-1 py-1.5 rounded-md cursor-pointer hover:bg-zinc-700">
            <p className="ml-2">Overview</p>
          </div>
          <div className="bg-zinc-800 px-1 py-1.5 rounded-md cursor-pointer hover:bg-zinc-700">
            <p className="ml-2">Items</p>
          </div>
          <div className="bg-zinc-800 px-1 py-1.5 rounded-md cursor-pointer hover:bg-zinc-700">
            <p className="ml-2">Orders</p>
          </div>
          <div className="bg-zinc-800 px-1 py-1.5 rounded-md cursor-pointer hover:bg-zinc-700">
            <p className="ml-2">Customers</p>
          </div>
          <div className="bg-zinc-800 px-1 py-1.5 rounded-md cursor-pointer hover:bg-zinc-700">
            <p className="ml-2">Settings</p>
          </div>
        </div>
      </div>
    </>
  );
};
