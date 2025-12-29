"use client";

import { useState } from "react";

export default function Counter({ data }) {
  const [count, setCount] = useState(0);
  console.log(data);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount((count) => count + 1)}>++++</button>
    </div>
  );
}
