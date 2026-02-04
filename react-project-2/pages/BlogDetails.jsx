import { useParams } from "react-router-dom";
import { useContext } from "react";
import BlogContext from "../context/BlogContext";

function BlogDetails() {
  const { id } = useParams();
  const { blogs } = useContext(BlogContext);

  const blog = blogs.find((b) => b.id === id);

  if (!blog) return <p>Blog not found</p>;

  return (
    <div className="page">
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
    </div>
  );
}

export default BlogDetails;
