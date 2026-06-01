import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Button from "./Button.jsx";
import Student from "./Student.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";
import LogInButton from "./LogInButton.jsx";
import ProfilePicture from "./ProfilePicture.jsx";
import MyComponent from "./MyComponent.jsx";
import Counter from "./Counter.jsx";
import InputBox from "./InputBox.jsx";
import ColorPicker from "./ColorPicker.jsx";
import UpdateTheStateOfObj from "./UpdateTheStateOfObj.jsx";
import UpdateStateOfArray from "./UpdateStateOfArray.jsx";
import Car from "./Car.jsx";
import ToDoList from "./ToDo.jsx";
import UseEffect from "./UseEffect.jsx";
import WidthAndHeight from "./WidthAndHeight.jsx";
import DigitalClock from "./DigitalClock.jsx";
import ComponentA from "./ComponentA.jsx";
import UseRefrence from "./UseRefrence.jsx";
import StopWatch from "./StopWatch.jsx";

function App() {
  const fruits = [
    { id: 1, name: "Apple", calories: 95 },
    { id: 2, name: "Orange", calories: 45 },
    { id: 3, name: "Banana", calories: 105 },
  ];
  const vegitables = [
    { id: 4, name: "potatoes", calories: 110 },
    { id: 5, name: "carrots", calories: 25 },
    { id: 6, name: "corn", calories: 63 },
  ];
  return (
    <>
      {fruits.length > 0 ? <List items={fruits} category="Fruits" /> : null}
      {vegitables.length > 0 ? (
        <List items={vegitables} category="Vegitables" />
      ) : null}
      {/* shortHand for this 
      {fruits.length > 0 && <List items={fruits} category="Fruits" />} */}
      <Header />
      <Food />
      <StopWatch />
      <ProfilePicture />
      <InputBox />
      <MyComponent />
      <Counter />
      <ComponentA />
      <LogInButton />
      <UpdateTheStateOfObj />
      <UpdateStateOfArray />
      <UseEffect />
      <Student name="Niraj" age={22} isStudent={true} />
      <Student name="Nikhil" age={18} isStudent={true} />
      <Student name="Nabin" age={23} isStudent={true} />
      <Student />
      <ToDoList />
      <UserGreeting isLoggedIn={true} username="Niraj" />
      <Card />
      <Car />
      <ColorPicker />
      <UseRefrence />
      <DigitalClock />
      <WidthAndHeight />
      <Button />
      <Footer />
    </>
  );
}

export default App;
