import React from "react";
import CategoryList from "./components/Category/CategoryList";
import PostList from "./components/Post/PostList";

function App() {
  return (
    <div className="App">
      <h1>MERN Blog</h1>
      <CategoryList />
      <PostList />
    </div>
  );
}

export default App;
