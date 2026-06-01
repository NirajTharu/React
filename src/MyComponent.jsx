// React hook: Speical funtion that allow functional components to use React features without writing class components
// (useState, useEffect, useContext, useReducer, useCallback, and more ...)

// useState(): A react hook that allows the creation of a stateful variable And a setter function to update its value in the virtual DOM.
// [name, setName]

import { useState } from "react";

function MyComponent() {
  const [name, setName] = useState("Guest");
  const [age, setAge] = useState(0);
  const [isEmployed, setIsEmployed] = useState(false);

  const updateName = () => {
    setName("Niraj");
  };
  const incrementAge = () => {
    setAge(age + 1);
  };
  const toggleEnployedStatus = () => {
    setIsEmployed(!isEmployed);
  };

  return (
    <div>
      <p>Name: {name}</p>
      <button onClick={updateName}>Set Name</button>
      <p>Age: {age}</p>
      <button onClick={incrementAge}>Increse Age</button>
      <p>IsEmployed: {isEmployed ? "Yes" : "No"}</p>
      <button onClick={toggleEnployedStatus}>Change Employement status</button>
    </div>
  );
}
export default MyComponent;
