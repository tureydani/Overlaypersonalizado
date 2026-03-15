import React, { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [isBumping, setIsBumping] = useState(false);

  useEffect(() => {
    setIsBumping(true);
    const timeoutId = setTimeout(() => setIsBumping(false), 220);
    return () => clearTimeout(timeoutId);
  }, [count]);

  return (
    <button
      className={`neon-counter${isBumping ? " bump" : ""}`}
      onClick={() => setCount(count + 1)}
    >
      Count: {count}
    </button>
  );
}