import { useContext } from "react";
import { Link } from "react-router-dom";
import BlogContext from "../context/BlogContext";

function Home() {
  const { blogs } = useContext(BlogContext);

  return (
    <div className="page">
      <h2>Blogs</h2>

      {blogs.length === 0 && <p>No blogs yet</p>}

      {blogs.map((blog) => (
        <div key={blog.id} className="card">
          <h3>{blog.title}</h3>
          <p>{blog.content.slice(0, 50)}...</p>
          <Link to={`/blog/${blog.id}`}>Read More</Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
