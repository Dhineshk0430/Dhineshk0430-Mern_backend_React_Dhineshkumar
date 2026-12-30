import { useEffect, useState } from "react";

export default function Task3() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return (
    <div className="task-widget">
      <h1 className="timer-heading">{count}</h1>
      <span className="pill-live">Interval Running (1000ms)</span>
    </div>
  );
}
