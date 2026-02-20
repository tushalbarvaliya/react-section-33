import type React from "react";
import PostsList from "./components/PostsList";

const App: React.FC = () => {
  return (
    <>
      {/* App --> PostList */}
      {/* PostList --> NewPost & Post */}
      <PostsList />
    </>
  );
};

export default App;
