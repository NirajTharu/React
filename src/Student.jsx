// props: read-only properties that are shared between components. A parent component can send date to the child component.
// <Component key=value/>

// propTypes -> a mechanism that insures that the passed value is of correct data type.
// age: propsTypes.number

// defaultProps -> default values for props in case they are not passed from the parent component
// name: "Guest"

import propTypes from "prop-types";

function Student({ name = "Guest", age = 0, isStudent = false }) {
  return (
    <div className="student">
      <p>Name: {name}</p>
      <p>Age: {age} </p>
      <p>Student: {isStudent ? "Yes" : "No"}</p>
    </div>
  );
}
Student.propTypes = {
  name: propTypes.string,
  age: propTypes.number,
  isStudent: propTypes.bool,
};
export default Student;
