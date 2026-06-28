import React, { useState, useRef, useEffect } from "react";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(timerRef.current); // cleanup on unmount

    //It ensures the interval timer is cleared if the component is removed from the DOM 
  }, []);

  const formatTime = (time) => {
    const hours = String(Math.floor(time / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, '0');
  
    const seconds = String(time % 60).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;

    /*.padStart(2, '0') ensures the string has at least 2 characters.

If it's only 1 digit (e.g., "5"), it becomes "05".

If it's already 2 digits (e.g., "12"), it stays "12"*/
  };

  const handleStartPause = () => {
    if (isRunning) { //Timer is running → pause it
      clearInterval(timerRef.current);
    } else { // Timer is paused → start it
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    setIsRunning(!isRunning); 
  // Finally, update the isRunning state to the opposite
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setTime(0);
    setIsRunning(false);
    setLaps([]);
  };

  const handleLap = () => {
    if (isRunning && time > 0) {
      setLaps((prevLaps) => [...prevLaps, time]);
    }
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h1>Stopwatch</h1>
      <h2>{formatTime(time)}</h2>
      <button onClick={handleStartPause}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={handleReset} disabled={time === 0}>Reset</button>
      <button onClick={handleLap} disabled={!isRunning || time === 0}>Lap</button>

      <h3>Laps:</h3>
      <ul>
        {laps.map((lapTime, index) => (
          <li key={index}>Lap {index + 1}: {formatTime(lapTime)}</li>
        ))}
      </ul>
    </div>
  );
};

export default Stopwatch;



/*What is useRef?

useRef gives you a mutable object that React does not re-render when it changes.

Its value lives across component re-renders.

You access it using .current.

const timerRef = useRef(null);
// timerRef = { current: null }

🔹 Why useRef is used here?

In your stopwatch, you use:

timerRef.current = setInterval(() => {
  setTime((prevTime) => prevTime + 1);
}, 1000);


When you start the timer, you call setInterval, which returns an interval ID.

You store that ID inside timerRef.current.

Later, when you pause or reset, you can access that exact ID and stop the timer using:

clearInterval(timerRef.current);

🔹 Why not just use useState for interval ID?

If you used useState instead of useRef, then updating it would trigger a re-render unnecessarily.

But an interval ID is just a value you want to store and reuse, not something that affects UI directly.

useRef is perfect for this since it keeps the value between renders but doesn’t cause re-renders when it changes.

🔹 Summary of useRef usage here

Store interval ID returned by setInterval.

Ensure you can clear that specific interval when pausing/resetting.

Avoid unnecessary re-renders (since interval ID doesn’t need to affect UI).

Works like a persistent container for values that need to survive re-renders.

👉 In short:
useRef here acts like a “box” to store the timer ID across renders, so you can reliably start, pause, and reset the stopwatch without losing track of the active interval.
*/


/*this means from where the clearInterval function will call?
ChatGPT said:

Excellent 👌 — you caught the tricky part.
Let’s carefully trace who calls clearInterval and when in your code.

🔹 Where is clearInterval called in your stopwatch?

When you click Pause / Reset

clearInterval(timerRef.current);
*/

/*our code:
useEffect(() => {
  return () => clearInterval(timerRef.current); 
}, []);

🔹 What this useEffect does

useEffect with an empty dependency array [] runs only once when the component is mounted.

If you return a function inside useEffect, that function is a cleanup function.

React calls the cleanup function just before the component unmounts (i.e., when it’s removed from the DOM).

So here:

return () => clearInterval(timerRef.current);


👉 means: “When this stopwatch component is destroyed, stop any running interval.”
*/