"use client";
import React, { useState } from "react";

export default function ViewButtonComponent({ id, productName, price, desc }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="bg-indigo-950 px-2 py-1.5 rounded-md active:bg-zinc-700"
        >
          <div className="text-[0.8rem] flex items-center text-center">
            view
          </div>
        </button>
      </div>
      {open && (
        <dialog
          open
          className="w-full h-full flex justify-center backdrop-blur-md items-center absolute inset-0 bg-black/30 p-5 rounded-md"
        >
          <div className="w-125 h-[400] bg-black/20 rounded-3xl p-5 text-[0.8rem] text-white outline-1 outline-zinc-700">
            <div className="flex justify-between items-center">
              <h1 className="text-[1.1rem] font-mono">Item Details</h1>
              <button
                onClick={() => setOpen(!open)}
                className="py-2 px-4 text-white text-sm bg-zinc-950 rounded-lg"
              >
                Close
              </button>
            </div>
            <div className="clear-both">
              <b>ID:</b> {id}
            </div>
            <div className="">
              <b>Name:</b> {productName}
            </div>
            <div className="">
              <b>Price:</b> {price}
            </div>
            <div className="">
              <b>Description:</b> <br />
              {desc}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
