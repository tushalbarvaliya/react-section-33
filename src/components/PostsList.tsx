import React from "react";

import Post from "./Post";
import classes from "./PostsList.module.css";
import { useRouteLoaderData } from "react-router-dom";

type Post = {
  author: string;
  body: string;
};

const PostsList: React.FC = () => {
  const data = useRouteLoaderData("post");
  const posts = data.posts;
  return (
    <>
      {posts && posts.length > 0 && (
        <ul className={classes.posts}>
          {posts.map((item:{author:string,body:string,id:string}) => (
            <Post key={item.id} author={item.author} body={item.body} id={item.id}></Post>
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
