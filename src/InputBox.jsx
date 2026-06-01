// onchange: event handler used primarily with form elements ex. <input> <textarea>,<select>,<redio>
// Triggers a value every time the value of input changes

import { useState } from "react";

function InputBox() {
  const [name, setName] = useState("Guest");
  const [number, setNumber] = useState(0);
  const [comment, setComment] = useState("");
  const [payment, setPayment] = useState("Slect payment getway");
  const [shipping, setShipping] = useState();

  function handleNumberChange(event) {
    setNumber(event.target.value);
  }
  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleCommentChange(event) {
    setComment(event.target.value);
  }
  function handlePaymentChange(event) {
    setPayment(event.target.value);
  }
  function handleShipping(event) {
    setShipping(event.target.value);
  }

  return (
    <>
      <div>
        <input type="text" value={name} onChange={handleNameChange} />
        <p>Name: {name}</p>

        <p>Number: {number}</p>
        <input type="number" value={number} onChange={handleNumberChange} />

        <p>Comment: {comment}</p>
        <textarea
          name="comment"
          onChange={handleCommentChange}
          placeholder="Leave a comment."
        />

        <p>Payment Method:{payment}</p>
        <select
          name="payment-Method"
          value={payment}
          onChange={handlePaymentChange}
        >
          <option value="">select a payment getway</option>
          <option value="Visa Card">Visa Card</option>
          <option value="Master Card">Master Card</option>
          <option value="Paypal">Paypal</option>
        </select>

        <p>Shipping:{shipping} </p>
        <label>
          <input
            type="radio"
            value="Pick Up"
            checked={shipping === "Pick Up"}
            onChange={handleShipping}
          />
          Pick Up
        </label>

        <br />

        <label>
          <input
            type="radio"
            value="Delevery"
            checked={shipping === "Delevery"}
            onChange={handleShipping}
          />
          Delevery
        </label>
      </div>
    </>
  );
}
export default InputBox;
