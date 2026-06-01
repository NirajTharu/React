// useState() => Re-renders the component when the state value change.

// useRef() => "use Refrence" Does not cause re-renders when its value changes. When you want a component to "remember" some information,
// But you don't want that information to trigger new renders.

// 1.Accessing/Interacting with DOM Elements
// 2.Handaling Focus, Animation and transitions
// 3.Managing Timers and intervals

import { useEffect, useRef } from "react";
function UseRefrence() {
  const inputRef = useRef(null);
  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  useEffect(() => {
    console.log("Component renders. ");
  });
  function handleClick() {
    inputRef.current.focus();
    inputRef.current.style.backgroundColor = "magenta";
    inputRef.current.style.backgroundColor = "";
    inputRef.current.style.backgroundColor = "";
  }
  function handleClick1() {
    inputRef1.current.focus();
    inputRef1.current.style.backgroundColor = "";
    inputRef1.current.style.backgroundColor = "yellow";
    inputRef.current.style.backgroundColor = "";
  }
  function handleClick2() {
    inputRef2.current.focus();
    inputRef2.current.style.backgroundColor = "";
    inputRef2.current.style.backgroundColor = "green";
    inputRef.current.style.backgroundColor = "";
  }
  return (
    <>
      <button onClick={handleClick}>Click Me</button>
      <input ref={inputRef} />
      <button onClick={handleClick1}>Click Me1</button>
      <input ref={inputRef1} />
      <button onClick={handleClick2}>Click Me2</button>
      <input ref={inputRef2} />
    </>
  );
}
export default UseRefrence;
