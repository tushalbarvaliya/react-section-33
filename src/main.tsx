import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { action, loader } from "./helper/http.ts";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./routes/RootLayout.tsx";
import NewPost from "./components/NewPost.tsx";
import PostDetails from "./components/PostDetails.tsx";

const route = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "post",
        element: <App />,
        loader: loader,
        children: [
          {
            path: "create-post",
            element: <NewPost />,
            action: action,
          },
          {
            path: ":id",
            element: <PostDetails />,
            loader: async ({ params }) => {
              const url = "http://localhost:8080/posts/" + params.id;
              const response = await fetch(url);
              const data = await response.json();
              return data;
            },
          },
        ],

        id: "post",
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={route}></RouterProvider>
  </StrictMode>,
);
