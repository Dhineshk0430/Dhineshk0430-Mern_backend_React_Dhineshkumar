import { useEffect, useState } from "react";

export default function Task5() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    console.log("Count value:", count);
  }, [count]);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="task-widget">
      <p className="count-display">
        Count: <strong>{count}</strong>
      </p>
      <button type="button" className="btn-primary" onClick={handleClick}>
        Increment
      </button>
    </div>
  );
}
