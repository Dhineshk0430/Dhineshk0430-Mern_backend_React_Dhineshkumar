import { useEffect, useState } from "react";

export default function Task1() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count value:", count);
  }, [count]);

  return (
    <div className="task-widget">
      <p className="count-display">
        Count: <strong>{count}</strong>
      </p>
      <button
        type="button"
        className="btn-primary"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
}
