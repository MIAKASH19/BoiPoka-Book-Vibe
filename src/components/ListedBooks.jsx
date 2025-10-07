import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoreBook } from "../utility/addToDB";
import BookHorizontalCard from "./BookHorizontalCard";

const ListedBooks = () => {
  const [sort, setSort] = useState("");
  const [readlist, setReadlist] = useState([]);
  const data = useLoaderData();

  useEffect(() => {
    const storedBookData = getStoreBook();
    const convertedStoredBook = storedBookData.map((id) => parseInt(id));
    const myreadlist = data.filter((book) =>
      convertedStoredBook.includes(book.bookId)
    );
    setReadlist(myreadlist);
  }, []);

  const handleSort = (type) => {
    setSort(type);
    if (type === "Page") {
      const sortedByPage = readlist.sort((a, b) => a.totalPages - b.totalPages);
      setReadlist(sortedByPage);
    } else {
      const sortedByPage = readlist.sort((a, b) => b.rating - a.rating);
      setReadlist(sortedByPage);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center  p-10 mt-22">
      <div className="w-full h-20 mb-10 flex items-center justify-center text-4xl bg-zinc-100 rounded-lg">
        <h1>All Listed Books</h1>
      </div>
      <div className="dropdown dropdown-hover">
        <div
          tabIndex={0}
          role="button"
          className="btn m-1 bg-lime-400 text-white font-normal"
        >
          Sort By : {sort ? sort : ""}
        </div>
        <ul
          tabIndex={0}
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li onClick={() => handleSort("Page")}>
            <a>Page</a>
          </li>
          <li onClick={() => handleSort("Rating")}>
            <a>Rating</a>
          </li>
        </ul>
      </div>
      {/* name of each tab group should be unique */}
      <div className="tabs tabs-lift w-full">
        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Read Books"
          defaultChecked
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="flex flex-col items-center justify-center w-full gap-4">
            {readlist.map((book) => (
              <BookHorizontalCard book={book} />
            ))}
          </div>
        </div>

        <input
          type="radio"
          name="my_tabs_3"
          className="tab"
          aria-label="Wishlist Books"
        />
        <div className="tab-content bg-base-100 border-base-300 p-6">
          Wishlists not build yet.
        </div>
      </div>
    </div>
  );
};

export default ListedBooks;
