import React, { useEffect, useState } from "react";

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
  const [isFetching, setIsFetching] = useState(true);
  useEffect(() => {
    fetch("http://localhost:8080/posts")
      .then((response) => response.json())
      .then((data) => {
        setIsFetching(false);
        setPosts(data.posts);
      });
  }, []);
  const NewPostAdd = ({ author, body }: Post): void => {
    fetch("http://localhost:8080/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ author, body }),
    });
    setPosts((prevPost) => [{ author, body }, ...prevPost]);
  };

  return (
    <>
      {props.modalOpen && (
        <Modal onOpen={props.showModal} onClose={props.closeModal}>
          <NewPost onClose={props.closeModal} onAdd={NewPostAdd} />
        </Modal>
      )}
      {!isFetching && posts.length > 0 && (
        <ul className={classes.posts}>
          {posts.map((item, index) => (
            <Post key={index} author={item.author} body={item.body}></Post>
          ))}
        </ul>
      )}
      {!isFetching && posts.length == 0 && (
        <div>
          <h1 style={{ textAlign: "center" }}>No Post Created Yet.</h1>
          <p style={{ textAlign: "center" }}>Please Create One.</p>
        </div>
      )}
      {isFetching && <h1 style={{ textAlign: "center" }}>Loading...</h1>}
    </>
  );
};

export default PostsList;
