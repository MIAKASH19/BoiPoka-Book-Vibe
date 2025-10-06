import React from "react";
import { NavLink } from "react-router";

const BookCard = ({ singlebook }) => {
  const {
    bookId,
    bookName,
    author,
    image,
    category,
    rating,
    totalPages,
    yearOfPublishing,
  } = singlebook;
  console.log(singlebook);
  return (
    <NavLink to={`/bookDetails/${bookId}`} className="card bg-base-100 w-80 shadow-xl border border-zinc-200 cursor-pointer">
      <figure className="pt-10 px-0 ">
        <img src={image} alt="Shoes" className="rounded-xl w-50 h-60" />
      </figure>
      <div className="card-body ">
        <h2 className="card-title">{bookName}</h2>
        <div className="flex gap-5 items-center justify-between ">
          <h3>{author}</h3>
          <h3>{rating}</h3>
        </div>
        <div className="flex gap-5 items-center justify-between ">
          <h3 className="font-semibold">{category}</h3>
          <h3 className="p-3 py-1 bg-lime-400 rounded-md">{totalPages}</h3>
        </div>
      </div>
    </NavLink>
  ); 
};

export default BookCard;
