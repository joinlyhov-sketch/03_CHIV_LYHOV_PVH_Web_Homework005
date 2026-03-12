import React from "react";

export default function BackButtonComponent({ onClick }) {
  return (
    <>
      <button
        onClick={onClick}
        className="bg-white px-2 text-black rounded-2xl"
      >
        Back
      </button>
    </>
  );
}
