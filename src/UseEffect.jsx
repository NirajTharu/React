// useEffect() = React hook that tells the react Do Some Code When(pick one):
// This component re-renders
// This component mounts
// The state of a value

//useEffect(function, [dependencies])

// 1.useEffect(() => {}) //Runs after every re-render
// 2.useEffect(() => {}, []) //Runs only in mount
// 3.useEffect(() => {}, [value]) //Runs on mount + when value changes

// USES
// 1.Event listeners
// 2.DOM Manupulations
// 3.Subscriptions(real-time update)
// 4.Fetching data from API
// 5. Clear up when a component unmount

import { useState, useEffect } from "react";
function UseEffect() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("green ");

  useEffect(() => {
    document.title = `Count: ${count} ${color}`;
  }, [count, color]);
  function addCount() {
    setCount((c) => c + 1);
  }
  function subtractCount() {
    setCount((c) => c - 1);
  }
  function changeColor() {
    setColor((c) => (c === "green" ? "red" : "green"));
  }

  return (
    <>
      <p style={{ color: color }}>Count:{count}</p>
      <button onClick={addCount}>Add</button>
      <button onClick={subtractCount}>Subtract</button>
      <br />
      <button onClick={changeColor}>Change Color</button>
    </>
  );
}
export default UseEffect;
