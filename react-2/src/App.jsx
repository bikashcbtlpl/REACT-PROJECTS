import React from "react";
import ProfileCard from "../components/ProfileCard";
import profileImage from "./assets/profile.jpg";

function App() {
  return (
    <div>
      <ProfileCard
        name="Bikash"
        age={21}
        image={profileImage}
      />
    </div>
  );
}

export default App;