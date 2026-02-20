import React from "react";
import Post from "./Post";
import classes from "./PostsList.module.css";
import NewPost from "./NewPost";
const PostsList: React.FC = () => {
  return (
    <>
      <NewPost />
      <div className={classes.posts}>
        <Post author="Max" body="React Is awesome." />
        <Post author="Khushi" body="Next Is Better than react." />
      </div>
    </>
  );
};

export default PostsList;
