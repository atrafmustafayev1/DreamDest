import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/blogs")
      .then(res => setBlogs(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "2rem 0" }}>Travel Blogs</h1>
      <div className="blog-grid">
        {blogs.length === 0 && <p>No blogs yet!</p>}
        {blogs.map(blog => (
          <div key={blog._id} className="blog-card">
            {blog.image && <img src={blog.image} alt={blog.destination} />}
            <div className="content">
              <h2>{blog.destination}</h2>
              <p>{blog.description}</p>
              <p><strong>Travel Cost:</strong> ${blog.travelCost}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
