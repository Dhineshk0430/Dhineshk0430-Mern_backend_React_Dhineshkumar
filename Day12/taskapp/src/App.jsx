import { useEffect, useRef, useState } from "react";
import Task1 from "./components/Task1";
import Task2 from "./components/Task2";
import Task3 from "./components/Task3";
import Task4 from "./components/Task4";
import Task5 from "./components/Task5";
import "./App.css";

const TASKS = [
  {
    id: 1,
    title: "Task 1: Log Count Value With a Dependency Array",
    goal: 'Logs "Count value:" when count changes using [count].',
  },
  {
    id: 2,
    title: "Task 2: Effect Behavior Without a Dependency Array",
    goal: "No dependency array — useEffect runs after every render.",
  },
  {
    id: 3,
    title: "Task 3: Timer With setInterval and Cleanup",
    goal: "Increments every 1000ms and clears interval on unmount.",
  },
  {
    id: 4,
    title: "Task 4: One-Time Timeout With setTimeout and Cleanup",
    goal: "Logs once after 3 seconds unless unmounted early.",
  },
  {
    id: 5,
    title: "Task 5: Combined Counter With Conditional Log & Cleanup",
    goal: "Combines [count] console log + 1000ms interval cleanup.",
  },
];

export default function App() {
  const [selectedTask, setSelectedTask] = useState(1);
  const [task3Mounted, setTask3Mounted] = useState(true);
  const [task4Mounted, setTask4Mounted] = useState(true);
  const [task5Mounted, setTask5Mounted] = useState(true);
  const [task4Key, setTask4Key] = useState(0);
  const consoleBoxRef = useRef(null);

  // Mirror console.log directly to DOM ref (no setState) so Task 2 never loops
  useEffect(() => {
    const originalLog = console.log;
    console.log = (...args) => {
      originalLog.apply(console, args);
      const box = consoleBoxRef.current;
      if (!box) return;
      const row = document.createElement("div");
      row.className = "console-line";
      const time = new Date().toLocaleTimeString([], {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const text = args
        .map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a)))
        .join(" ");
      row.textContent = `[${time}] ${text}`;
      box.appendChild(row);
      box.scrollTop = box.scrollHeight;
    };
    return () => {
      console.log = originalLog;
    };
  }, []);

  const clearConsoleView = () => {
    if (consoleBoxRef.current) {
      consoleBoxRef.current.innerHTML = "";
    }
  };

  const activeMeta = TASKS.find((t) => t.id === selectedTask);

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <span className="badge">MERN Backend • React Day 12</span>
          <h1>useEffect, Dependency Arrays &amp; Cleanup</h1>
        </div>
        <p className="subtitle">
          Interactive lab for Tasks 1–5 (open DevTools or watch the live console
          mirror below).
        </p>
      </header>

      <nav className="task-tabs" aria-label="Day 12 Tasks">
        {TASKS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab-btn ${selectedTask === t.id ? "active" : ""}`}
            onClick={() => {
              clearConsoleView();
              setSelectedTask(t.id);
            }}
          >
            Task {t.id}
          </button>
        ))}
      </nav>

      <main className="lab-grid">
        <section className="card">
          <div className="card-head">
            <h2>{activeMeta?.title}</h2>
            <p className="card-goal">{activeMeta?.goal}</p>
          </div>

          <div className="card-body">
            {selectedTask === 1 && <Task1 />}
            {selectedTask === 2 && <Task2 />}

            {selectedTask === 3 && (
              <div className="mount-box">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setTask3Mounted((m) => !m)}
                >
                  {task3Mounted ? "Unmount Timer" : "Mount Timer"}
                </button>
                {task3Mounted ? (
                  <Task3 />
                ) : (
                  <p className="unmounted-msg">
                    Timer unmounted — clearInterval(timerId) cleaned up.
                  </p>
                )}
              </div>
            )}

            {selectedTask === 4 && (
              <div className="mount-box">
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setTask4Mounted((m) => !m)}
                  >
                    {task4Mounted ? "Unmount Component" : "Mount Component"}
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setTask4Mounted(true);
                      setTask4Key((k) => k + 1);
                    }}
                  >
                    Re-mount (Reset 3s)
                  </button>
                </div>
                {task4Mounted ? (
                  <Task4 key={task4Key} />
                ) : (
                  <p className="unmounted-msg">
                    Unmounted before timeout — clearTimeout(timeoutId) canceled
                    pending log.
                  </p>
                )}
              </div>
            )}

            {selectedTask === 5 && (
              <div className="mount-box">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setTask5Mounted((m) => !m)}
                >
                  {task5Mounted ? "Unmount Component" : "Mount Component"}
                </button>
                {task5Mounted ? (
                  <Task5 />
                ) : (
                  <p className="unmounted-msg">
                    Component unmounted — timer cleanup executed.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="console-card">
          <div className="console-head">
            <span>Live Console Output</span>
            <button
              type="button"
              className="btn-clear"
              onClick={clearConsoleView}
            >
              Clear
            </button>
          </div>
          <div ref={consoleBoxRef} className="console-body" />
        </section>
      </main>
    </div>
  );
}
