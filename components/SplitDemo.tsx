"use client";

import { useState } from "react";
import { splitBill } from "@/lib/work";

const names = ["You", "Asha", "Kabir", "Meera", "Rohan", "Zoya"];
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function SplitDemo() {
  const [total, setTotal] = useState(2450);
  const [people, setPeople] = useState(3);
  return (
    <div className="split">
      <label>
        <span>Bill <output>{rupees(total)}</output></span>
        <input type="range" min={100} max={9999} value={total} onChange={(e) => setTotal(+e.target.value)} />
      </label>
      <label>
        <span>People <output>{people}</output></span>
        <input type="range" min={2} max={6} value={people} onChange={(e) => setPeople(+e.target.value)} />
      </label>
      <ul>
        {splitBill(total, people).map((share, i) => (
          <li key={names[i]}><span>{names[i]}</span><b>{rupees(share)}</b></li>
        ))}
      </ul>
    </div>
  );
}
