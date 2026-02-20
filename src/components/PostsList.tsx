import React, { useState } from "react";
import Post from "./Post";
import classes from "./PostsList.module.css";
import NewPost from "./NewPost";
import Modal from "./Modal";
const PostsList: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(true);
  const showModal = (): void => {
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
  };
  return (
    <>
      {modalOpen && (
        <Modal onOpen={showModal} onClose={closeModal}>
          <NewPost />
        </Modal>
      )}
      <ul className={classes.posts}>
        <Post author="Max" body="React Is awesome." />
        <Post author="Khushi" body="Next Is Better than react." />
      </ul>
    </>
  );
};

export default PostsList;
