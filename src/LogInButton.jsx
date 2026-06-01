// Click event: An interaction when user clicks on a specific element. We can respond the click by passing a callback to the on click event handler.

function LogInButton() {
  let count = 0;
  const handleClick = (name) => {
    if (count < 3) {
      count++;
      console.log(`You are logged in ${name}`);
    } else {
      console.log(`${name} Stop clicking this button.`);
    }
  };
  // For the event parameter
  const handleClick1 = (e) => (e.target.textContent = "Hi there");
  return (
    <>
      <button onClick={() => handleClick("Niraj")}>Log In 🥰</button>
      {/* For the event parameter */}
      <button onDoubleClick={(e) => handleClick1(e)}>
        Event Parameter Button
      </button>
    </>
  );
}
export default LogInButton;
