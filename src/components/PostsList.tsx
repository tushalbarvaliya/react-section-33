import React, { useState } from "react";

import Post from "./Post";
import classes from "./PostsList.module.css";
import NewPost from "./NewPost";
import Modal from "./Modal";

type Post = {
  author: string;
  body: string;
};

const PostsList: React.FC<{
  modalOpen: boolean;
  showModal: () => void;
  closeModal: () => void;
}> = (props) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const NewPostAdd = ({ author, body }: Post): void => {
    setPosts((prevPost) => [{ author, body }, ...prevPost]);
  };

  return (
    <>
      {props.modalOpen && (
        <Modal onOpen={props.showModal} onClose={props.closeModal}>
          <NewPost onClose={props.closeModal} onAdd={NewPostAdd} />
        </Modal>
      )}
      {posts.length > 0 && (
        <ul className={classes.posts}>
          {posts.map((item, index) => (
            <Post key={index} author={item.author} body={item.body}></Post>
          ))}
        </ul>
      )}
      {posts.length == 0 && (
        <div>
          <h1 style={{ textAlign: "center" }}>No Post Created Yet.</h1>
          <p style={{ textAlign: "center" }}>Please Create One.</p>
        </div>
      )}
    </>
  );
};

export default PostsList;
