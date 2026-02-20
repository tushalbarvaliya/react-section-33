import React from "react";

const names: string[] = ["Max", "React Js Is Awesome."];

const Post: React.FC = () => {
  // eslint-disable-next-line react-hooks/purity
  const chosen: string = Math.random() > 0.5 ? names[0] : names[1];
  return (
    <div>
      <p>{chosen}</p>
    </div>
  );
};

export default Post;
