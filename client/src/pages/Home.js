import React from "react";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to Blog App</h1>
      <p>Create and share your posts easily.</p>

      <div style={{ marginTop: "20px" }}>
        <h3>Recent Posts</h3>
        <p>No posts yet. Start by creating one!</p>
      </div>
    </div>
  );
}

export default Home;
