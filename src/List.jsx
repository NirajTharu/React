import PropTypes from "prop-types";
function List({ category = "Category", items = [] }) {
  //   const fruits = [
  //     { id: 1, name: "Apple", calories: 95 },
  //     { id: 2, name: "Orange", calories: 45 },
  //     { id: 3, name: "Banana", calories: 105 },
  //   ];
  //   fruits.sort((a, b) => a.name.localeCompare(b.name)); //For alphabetical order
  //   fruits.sort((a, b) => b.name.localeCompare(a.name)); //For reverse Alphabetical order
  //   fruits.sort((a, b) => a.calories - b.calories); //Numeric order
  //   fruits.sort((a, b) => b.calories - a.calories); //Reverse Numeric order
  //   const lowCalFruits = fruits.filter((fruits) => fruits.calories < 100); //lowCalories fruits
  //   const highCalFruits = fruits.filter((fruits) => fruits.calories > 100); //highCalories fruits

  //   const listItems = fruits.map((fruit) => (
  //     <li key={fruits.id}>
  //       {fruit.name}: &nbsp;<b>{fruit.calories}</b>
  //     </li>
  //   ));
  //   return <ol>{listItems} </ol>;

  const listItems = items.map((item) => (
    <li key={item.id}>
      {item.name}:&nbsp;
      <b>{item.calories}</b>
    </li>
  ));
  return (
    <>
      <h3 className="list-category">{category}</h3>
      <ol className="list-items">{listItems}</ol>
    </>
  );
}
List.propTypes = {
  category: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      calories: PropTypes.number,
    }),
  ),
};
export default List;
