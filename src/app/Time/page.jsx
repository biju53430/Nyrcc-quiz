"use client";

import { useState, useEffect } from "react";
import "./Time.css";

const TARGET_SECONDS = 60; // Stops at 01:00 (60s)

export default function TimePage() {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    if (elapsedSeconds >= TARGET_SECONDS) {
      setIsRunning(false);
      setIsCompleted(true);
      return;
    }

    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, elapsedSeconds]);

  const handleStart = () => {
    if (elapsedSeconds >= TARGET_SECONDS) {
      setElapsedSeconds(0);
      setIsCompleted(false);
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsCompleted(false);
    setElapsedSeconds(0);
  };

  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(elapsedSeconds % 60).padStart(2, "0");
  const progress = (elapsedSeconds / TARGET_SECONDS) * 100;

  return (
    <div className="stopwatch-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="card stopwatch-card">
              <div className="stopwatch-card-header text-center">
                <span className="badge bg-light text-dark mb-2">
                  Count-Up Timer
                </span>
                <h4 className="mb-0 fw-bold">00:00 to 01:00</h4>
              </div>

              <div className="card-body p-4 text-center">
                <div
                  className={`stopwatch-display-box mb-4 ${
                    isRunning ? "active" : ""
                  } ${isCompleted ? "completed" : ""}`}
                >
                  <div className="small text-uppercase fw-semibold text-muted mb-1">
                    {isCompleted
                      ? "1 Minute Reached!"
                      : isRunning
                      ? "Counting up..."
                      : "Press Start Timer"}
                  </div>
                  <div className="stopwatch-clock">
                    {minutes}:{seconds}
                  </div>
                </div>

                <div className="progress mb-4" style={{ height: "8px" }}>
                  <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{ width: `${progress}%` }}
                    aria-valuenow={elapsedSeconds}
                    aria-valuemin="0"
                    aria-valuemax={TARGET_SECONDS}
                  />
                </div>

                <div className="d-flex justify-content-center flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleStart}
                    disabled={isRunning}
                    className="btn btn-start"
                  >
                    {isCompleted
                      ? "Start Again"
                      : isRunning
                      ? "Running..."
                      : "Start Timer"}
                  </button>

                  <button
                    type="button"
                    onClick={handlePause}
                    disabled={!isRunning}
                    className="btn btn-outline-primary px-3 rounded-3"
                  >
                    Pause
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn btn-outline-secondary px-3 rounded-3"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}