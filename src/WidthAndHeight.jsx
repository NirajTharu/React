import { useState, useEffect } from "react";

function WidthAndHeight() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  function handleResize() {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    console.log("Event Listener Added.");
    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("Event Listener Removed.");
    };
  }, []);
  useEffect(() => {
    document.title = `size: ${width} X ${height}`;
  }, [width, height]);

  return (
    <>
      <p>Window width: {width}px</p>
      <p>Window Height: {height}px</p>
    </>
  );
}
export default WidthAndHeight;
