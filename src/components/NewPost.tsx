import type React from "react";
import classes from "./NewPost.module.css";
import { useState } from "react";

const NewPost: React.FC<{
  onClose: () => void;
  onAdd: ({ author, body }: { author: string; body: string }) => void;
}> = (props) => {
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");

  const handelBodyChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ): void => {
    setBody(event.target.value);
  };

  const handelAuthorChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    setAuthor(event.target.value);
  };

  const handelSubmit = (): void => {
    const newData = {
      author: author,
      body: body,
    };
    props.onAdd(newData);
    props.onClose();
  };
  return (
    <form className={classes.form} onSubmit={handelSubmit}>
      <p>
        <label htmlFor="body">Text</label>
        <textarea id="body" required rows={3} onChange={handelBodyChange} />
      </p>
      <p>
        <label htmlFor="name">Your name</label>
        <input type="text" id="name" required onChange={handelAuthorChange} />
      </p>
      <p className={classes.actions}>
        <button type="button" onClick={props.onClose}>
          Cancel
        </button>
        <button>Submit</button>
      </p>
    </form>
  );
};



export default NewPost;

