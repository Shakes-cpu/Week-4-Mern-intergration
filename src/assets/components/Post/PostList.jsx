import React, { useEffect, useState } from "react";
import AddPost from "./AddPost";

const PostList = () => {
  const [posts, setPosts] = useState([]);

  // Fetch posts from backend
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPosts();
  }, []);

  // Handler for adding a new post
  const handleAddPost = (newPost) => {
    setPosts([...posts, newPost]);
  };

  return (
    <div>
      <h2>Posts</h2>

      {/* AddPost form */}
      <AddPost onAdd={handleAddPost} />

      {/* Display posts */}
      {posts.length === 0 && <p>No posts found</p>}
      <ul>
        {posts.map((post) => (
          <li key={post._id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <p><strong>Category:</strong> {post.category}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostList;
