import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateBlog() {
  const [destination, setDestination] = useState("");
  const [description, setDescription] = useState("");
  const [travelCost, setTravelCost] = useState("");
  const [image, setImage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/blogs", { destination, description, travelCost, image });
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "2rem" }}>Add a Travel Blog</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Destination" value={destination} onChange={e => setDestination(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
        <input type="number" placeholder="Travel Cost" value={travelCost} onChange={e => setTravelCost(e.target.value)} required />
        <input placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} />
        <button type="submit">Add Blog</button>
      </form>
    </div>
  );
}

export default CreateBlog;
