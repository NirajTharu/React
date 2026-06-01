import { useState } from "react";
function UpdateStateOfArray() {
  const [foods, setFoods] = useState(["Apple", "Orange", "Banana"]);
  function handleAddFood() {
    const newFood = document.getElementById("foodInput").value;
    document.getElementById("foodInput").value = "";
    setFoods((f) => [...f, newFood]);
  }
  function handleRemoveFood(index) {
    setFoods(foods.filter((_, i) => i !== index));
  }
  return (
    <>
      <div>
        <h2>List of foods: </h2>
        <ul>
          {foods.map((Food, index) => (
            <li key={index} onClick={() => handleRemoveFood(index)}>
              {Food}
            </li>
          ))}
        </ul>
        <input type="text" id="foodInput" placeholder="Enter the food item" />
        <button onClick={handleAddFood}>Add Food</button>
      </div>
    </>
  );
}

export default UpdateStateOfArray;
