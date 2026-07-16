import React from "react";
import Item from "./Item";

export default function ItemsList({ items }) {
  return (
    <ul className="items">
      {items.map((item, i) => (
        <Item key={i} {...item} />
      ))}
    </ul>
  );
}
