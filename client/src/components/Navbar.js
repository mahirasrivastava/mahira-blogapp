import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ padding: 20, background: "#eee" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/create">Create Post</Link> |{" "}
      <Link to="/login">Login</Link>
    </div>
  );
}

export default Navbar;
