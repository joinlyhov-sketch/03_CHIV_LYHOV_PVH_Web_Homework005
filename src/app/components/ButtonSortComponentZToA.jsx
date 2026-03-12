import { ArrowUpZA } from "lucide-react";
import React from "react";

export const ButtonSortComponentZToA = ({ onClick }) => {
  return (
    <>
      <button
        onClick={onClick}
        className="hover:text-yellow-300 font-semibold cursor-pointer"
      >
        <ArrowUpZA />
      </button>
    </>
  );
};
