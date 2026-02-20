import type React from "react";
import PostsList from "./components/PostsList";
import { Outlet } from "react-router-dom";
const App: React.FC = () => {
  return (
    <>
      {/* App --> PostList */}
      {/* PostList --> NewPost & Post */}
      {/* <MainHeader onCreatePost={showModal} /> */}
      <main>
        <Outlet></Outlet>
        <PostsList />
      </main>
    </>
  );
};

export default App;
