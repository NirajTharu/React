import proptypes from "prop-types";
function UserGreeting({ isLoggedIn = false, username = "Guest" }) {
  // using if else
  //   if (props.isLogedIn) {
  //     return <h2>Welcome{props.username}</h2>;
  //   } else {
  //     return <h2>Please login and continue.</h2>;
  //   }
  //   *** using ternary opearator

  //  Using ternary Opearator
  //   return props.isLogedIn ? (
  //     <h2 className="welcome-message">Welcome {props.name}</h2>
  //   ) : (
  //     <h2 className="login-prompt">Please log in to continue.</h2>
  //   );

  const welcomeMessage = (
    <h2 className="welcome-message">Welcome {username}</h2>
  );
  const loginMessage = (
    <h2 className="login-prompt">Please log in to continue.</h2>
  );
  return isLoggedIn ? welcomeMessage : loginMessage;
}
UserGreeting.propTypes = {
  isLogedIn: proptypes.bool,
  username: proptypes.string,
};
export default UserGreeting;
