import { createBrowserRouter } from "react-router";
import Home from "../components/Home";
import App from "../App";
import ListedBooks from "../components/ListedBooks";
import { PagesToRead } from "../components/PagesToRead";
import BookDetails from "../components/BookDetails";
import ErrorPage from "../components/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage></ErrorPage>,
    Component: App,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
        loader: ()=> fetch("/data/booksData.json")
      },
      {
        index: true,
        path: "/listed-books",
        Component: ListedBooks,
        loader:()=> fetch("/data/booksData.json"),
      },
      {
        index: true,
        path: "/pages-to-read",
        Component: PagesToRead,
      },
      {
        index: true,
        path: "/bookDetails/:id",
        Component: BookDetails,
        loader:()=> fetch("/data/booksData.json")
      },
    ],
  },
]);
