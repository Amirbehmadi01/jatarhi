import React from "react";
import "../styles/menu.css";

const items = ["معرفی", "خدمات", "نمونه‌کارها", "ارتباط با ما"];

export default function Menu({ onSelect }) {
  return (
  <nav className="menu">
    <ul>
      {items.map((it) => (
          <li key={it}>
          <button onClick={() => onSelect(it)}>{it}</button>
        </li>
      ))}
    </ul>
  </nav>
    
  );
}