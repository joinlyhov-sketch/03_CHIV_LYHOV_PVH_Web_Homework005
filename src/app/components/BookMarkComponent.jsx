import { BookMarked } from "lucide-react";
import React from "react";

export default function BookMarkComponent({ onClick }) {
  return (
    <>
      <button
        onClick={onClick}
        className="flex gap-2 hover:text-yellow-300 cursor-pointer"
      >
        <div className="text-[0.8rem]">Your Bookmark</div>
        <div>
          <BookMarked />
        </div>
      </button>
    </>
  );
}
