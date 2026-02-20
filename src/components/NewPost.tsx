import type React from "react";
import classes from "./NewPost.module.css";
import Modal from "./Modal";
import { Form, Link } from "react-router-dom";

const NewPost: React.FC = () => {
  return (
    <Modal>
      <Form className={classes.form} method="post">
        <p>
          <label htmlFor="body">Text</label>
          <textarea id="body" name="body" required rows={3} />
        </p>
        <p>
          <label htmlFor="name">Your name</label>
          <input type="text" id="name" name="name" required />
        </p>
        <p className={classes.actions}>
          <button type="button">
            <Link to={"/post"}>Cancel</Link>
          </button>
          <button>Submit</button>
        </p>
      </Form>
    </Modal>
  );
};

export default NewPost;
