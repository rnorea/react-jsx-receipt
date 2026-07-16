import React from "react";

export default function Item({ name, qty, price }) {
  const lineTotal = (qty * price).toFixed(2);

  return (
    <li className="item">
      <span className="item-name">{name} <span>x{qty}</span></span>
      <span className="item-price">${lineTotal}</span>
    </li>
  );
}
