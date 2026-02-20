import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { action, loader } from "./helper/http.ts";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./routes/RootLayout.tsx";
import NewPost from "./components/NewPost.tsx";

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
