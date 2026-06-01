// Handling click event in react.
import profilePic from "./assets/ProfilePicture.png";
function ProfilePicture() {
  const handleClick = (e) => (e.target.style.display = "none");
  return <img onClick={(e) => handleClick(e)} src={profilePic}></img>;
}
export default ProfilePicture;
