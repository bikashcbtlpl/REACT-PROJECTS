import { useState, useContext } from "react";
import BlogContext from "../context/BlogContext";

function Admin() {
  const { blogs, addBlog, deleteBlog } = useContext(BlogContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    addBlog({
      id: Date.now().toString(),
      title,
      content
    });

    setTitle("");
    setContent("");
  }

  return (
    <div className="page">
      <h2>Admin Panel</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button>Add Blog</button>
      </form>

      <h3>All Blogs</h3>

      {blogs.map((blog) => (
        <div key={blog.id} className="card">
          <strong>{blog.title}</strong>
          <button onClick={() => deleteBlog(blog.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;
