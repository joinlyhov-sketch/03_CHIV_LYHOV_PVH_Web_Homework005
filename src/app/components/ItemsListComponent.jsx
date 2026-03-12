"use client";
import React, { useState } from "react";
import ArticleBox from "./ArticleBox";
import BackButtonComponent from "./BackButtonComponent";
import BookMarkComponent from "./BookMarkComponent";
import ButtonSortComponent from "./ButtonSortComponent";
import { ButtonSortComponentZToA } from "./ButtonSortComponentZToA";

export default function ItemsListComponent({ items }) {
  const [product, setProduct] = useState(items);
  const [showBookMark, setShowBookMark] = useState(false);

  const toggleSave = (id) => {
    const updated = product.map((i) => {
      if (i.id === id) {
        return { ...i, saved: !i.saved };
      }
      return i;
    });

    setProduct(updated);
  };

  const sortAToZ = () => {
    const sorted = [...product].sort((a, b) =>
      a.item_name.localeCompare(b.item_name),
    );
    setProduct(sorted);
  };

  const sortZToA = () => {
    const sorted = [...product].sort((a, b) =>
      b.item_name.localeCompare(a.item_name),
    );

    setProduct(sorted);
  };
  const displayedItems = showBookMark
    ? product.filter((i) => i.saved)
    : product;
  return (
    <>
      <div className="flex justify-between">
        <BackButtonComponent onClick={() => setShowBookMark(!showBookMark)} />
        <div className="flex gap-1.5 items-center ">
          <BookMarkComponent onClick={() => setShowBookMark(!showBookMark)} />
          <div className="ml-3 flex gap-5">
            <ButtonSortComponent onClick={sortAToZ} />
            <ButtonSortComponentZToA onClick={sortZToA} />
          </div>
        </div>
      </div>
      <div className="mt-4">
        {displayedItems.map((item, index) => (
          <ArticleBox
            key={index}
            imgUrl={item.image}
            productName={item.item_name}
            price={item.item_price}
            desc={item.item_description}
            isSave={item.saved}
            items={items}
            index={item.id}
            toggleSave={toggleSave}
          />
        ))}
      </div>
    </>
  );
}
