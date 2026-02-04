function ProfileCard({ name, age, image }) {
  return (
    <div className="card">
      <img src={image} alt="profile" />
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

export default ProfileCard;