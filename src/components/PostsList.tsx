import React from "react";
import Post from "./Post";
import classes from "./PostsList.module.css";
import NewPost from "./NewPost";
import Modal from "./Modal";


const PostsList: React.FC<{
  modalOpen: boolean;
  showModal: () => void;
  closeModal: () => void;
}> = (props) => {
  return (
    <>
      {props.modalOpen && (
        <Modal onOpen={props.showModal} onClose={props.closeModal}>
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
