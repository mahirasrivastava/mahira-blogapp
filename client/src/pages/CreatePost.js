import React, { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Post Created:\nTitle: ${title}\nContent: ${content}`);
  };

  return (
    <div className="container">
      <h1>Create Post</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your post..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="5"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
          required
        />

        <button type="submit">Publish Post</button>
      </form>
    </div>
  );
}

export default CreatePost;
