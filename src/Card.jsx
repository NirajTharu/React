import profilePic from "./assets/ProfilePicture.png";
function Card() {
  return (
    <div className="card">
      <img className="card-image" src={profilePic} alt="profile picture" />
      <h2 className="card-titile">Niraj Chaudhary</h2>
      <p className="card-text">A csit IT student.Currently in the 7th sem.</p>
    </div>
  );
}
export default Card;
