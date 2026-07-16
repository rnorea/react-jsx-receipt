import React from "react";
import ItemsList from "./ItemsList";
import Summary from "./Summary";

export default function Receipt({ store, address, date, items, taxRate }) {
  return (
    <article className="receipt">
      <header>
        <h1>{store}</h1>
        <p>{address}</p>
        <p>{date}</p>
      </header>
      <hr />
      <ItemsList items={items} />
      <hr />
      <Summary items={items} taxRate={taxRate} />
      <footer>
        <p>Thank you for your purchase!</p>
      </footer>
    </article>
  );
}
