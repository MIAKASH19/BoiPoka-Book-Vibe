import React from "react";
import { NavLink } from "react-router";

const BookHorizontalCard = ({ book }) => {
  const {
    bookId,
    bookName,
    author,
    image,
    category,
    rating,
    totalPages,
    tags,
    publisher,
  } = book;

  return (
    <NavLink
      to={`/bookDetails/${bookId}`}
      className="bg-base-100 w-full flex items-center justify-start h-50 p-5 gap-5 rounded-lg border shadow-lg border-zinc-200"
    >
      <div className="bg-red-500 h-40 w-30 shadow-2xl rounded-lg">
        <img src={image} className="h-full w-full object-cover" />
      </div>
      <div className="w-full">
        <h1 className="text-2xl font-semibold">{bookName}</h1>
        <h3 className="text-sm mb-2">By {author}</h3>
        <div className="flex flex-wrap gap-3 mb-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3 items-center text-sm">
          <h1 className="text-sm">Publisher: {publisher}</h1>
          <p className="text-sm">Page: {totalPages}</p>
        </div>
        <hr className="opacity-30 my-2" />
        <ul className="text-gray-700  flex items-center gap-3 text-sm">
          <li className="bg-blue-300 text-blue-600 px-3 rounded-full py-1">
            Category: {category}
          </li>
          <li className="bg-yellow-200 text-yellow-500 px-3 rounded-full py-1">
            Rating: {rating}
          </li>
          <li className="bg-lime-500 text-white px-3 rounded-full py-1">
            Language: English
          </li>
        </ul>
      </div>
    </NavLink>
  );
};

export default BookHorizontalCard;
