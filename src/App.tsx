import type React from "react";
import PostsList from "./components/PostsList";
import MainHeader from "./components/MainHeader";
import { useState } from "react";
const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const showModal = (): void => {
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
  };
  return (
    <>
      {/* App --> PostList */}
      {/* PostList --> NewPost & Post */}
      <MainHeader onCreatePost={showModal} />
      <main>
        <PostsList
          modalOpen={modalOpen}
          closeModal={closeModal}
          showModal={showModal}
        />
      </main>
    </>
  );
};

export default App;
