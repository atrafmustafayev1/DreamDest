import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreateBlog from "./pages/CreateBlog";

function App() {
  return (
    <BrowserRouter>
      <nav style={{
        padding: "1rem",
        backgroundColor: "#4CAF50",
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap", 
        gap: "1.5rem"
      }}>
        <Link to="/"
          style={{
            marginRight: "1rem",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.5rem", // bigger font
            textDecoration: "none",
          }}>Home</Link>
        <Link to="/create"
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: "1.5rem", // bigger font
            textDecoration: "none",
          }}>Add Blog</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateBlog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
