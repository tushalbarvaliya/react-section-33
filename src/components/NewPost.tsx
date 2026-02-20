import type React from "react";
import classes from "./NewPost.module.css";

const NewPost: React.FC = () => {
  const handelChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ): void => {
    console.log(event.target.value);
  };

  return (
    <form className={classes.form}>
      <p>
        <label htmlFor="body">Text</label>
        <textarea id="body" required rows={3} onChange={handelChange} />
      </p>
      <p>
        <label htmlFor="name">Your name</label>
        <input type="text" id="name" required />
      </p>
    </form>
  );
};

export default NewPost;
