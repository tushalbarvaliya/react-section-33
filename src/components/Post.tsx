import React from "react";
import classes from './Post.module.css'
const Post: React.FC<{ author: string; body: string }> = (props) => {
  return (
    <div className={classes.post}>
      <p className={classes.author}>{props.author}</p>
      <p className={classes.text}>{props.body}</p>
    </div>
  );
};

export default Post;
