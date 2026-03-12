"use client";
import React, { useState } from "react";
import { ArrowUpAZ } from "lucide-react";

export default function ButtonSortComponent({ onClick }) {
  return (
    <>
      <button
        onClick={onClick}
        className="hover:text-yellow-300 font-semibold cursor-pointer"
      >
        <ArrowUpAZ />
      </button>
    </>
  );
}
