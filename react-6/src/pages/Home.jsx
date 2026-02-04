import { useContext } from "react";
import ThemeContext from "../components/ThemeContext";

function Home() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`page ${theme}`}>
      <h2>Home Page</h2>
      <p>Current theme: {theme}</p>
    </div>
  );
}

export default Home;
