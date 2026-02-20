import { redirect } from "react-router-dom";

export async function loader() {
  const response = await fetch("http://localhost:8080/posts");
  const data = await response.json();
  return data;
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const author = formData.get("name") as string;
  const body = formData.get("body") as string;
  const response = await fetch("http://localhost:8080/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ author, body }),
  });
  if (!response.ok) {
    throw new Response("Failed to create post", { status: 500 });
  }

  return redirect("/post");
}
