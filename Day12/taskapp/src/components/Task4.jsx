import { useEffect, useState } from "react";

export default function Task4() {
  const [fired, setFired] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      console.log("One-time message after 3 seconds");
      setFired(true);
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="task-widget">
      <p className="status-text">
        {fired
          ? 'Logged: "One-time message after 3 seconds"'
          : "Waiting 3 seconds before logging (unmount cancels timeout)..."}
      </p>
      <span className={fired ? "pill-done" : "pill-wait"}>
        {fired ? "Timeout Fired" : "Timer Active (3000ms)"}
      </span>
    </div>
  );
}
