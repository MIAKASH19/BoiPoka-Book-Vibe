import React, { useEffect } from "react";
import { useLoaderData, useParams, useNavigate } from "react-router";
import { addToStoreDB } from "../utility/addToDB";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();
  const singlebookId = parseInt(id);
  const singleBook = data.find((book) => book.bookId === singlebookId);

  const {
    bookId,
    bookName,
    author,
    image,
    category,
    rating,
    review,
    totalPages,
    tags,
    price,
    numberOfReviews,
    publisher,
    yearOfPublishing,
  } = singleBook;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleMarkAsRead = (id) => {

    MySwal.fire({
      title: "Good job!",
      text: "You Added A Book to the List",
      icon: "success",
    });
    addToStoreDB(id);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-50 border border-zinc-300 rounded-lg shadow-md my-32">
      <button
        onClick={() => navigate(-1)}
        className="btn bg-lime-400 mb-6 text-white hover:bg-white hover:border-lime-400 hover:text-lime-400 font-medium flex items-center gap-2"
      >
        ← Back
      </button>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Book Cover */}
        <div className="flex-shrink-0">
          <img
            src={image}
            alt={bookName}
            className="w-full md:w-64 h-auto rounded-lg shadow-lg object-cover"
          />
        </div>

        {/* Book Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {bookName}
            </h1>
            <p className="text-gray-700 mb-4">by {author}</p>

            <div className="flex items-center mb-4">
              <span className="text-yellow-500 font-bold mr-2">{rating}★</span>
              <span className="text-gray-600">({numberOfReviews} reviews)</span>
            </div>

            <p className="text-gray-800 mb-4">
              {review.split(" ").splice(0, 50).join(" ")}...
            </p>

            <div className="flex flex-wrap gap-3 mb-4">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <h1 className="text-yellow-500 font-semibold text-xl">
            Price: {price}$
          </h1>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button
              onClick={() => handleMarkAsRead(id)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition cursor-pointer"
            >
              Mark as Read
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg transition cursor-pointer">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Additional Details */}
      <div className="mt-8 border-t border-gray-300 pt-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Details</h2>
        <ul className="text-gray-700 space-y-2">
          <li>
            <strong>Publisher:</strong> {publisher}
          </li>
          <li>
            <strong>Publication year:</strong> {yearOfPublishing}
          </li>
          <li>
            <strong>Pages:</strong> {totalPages}
          </li>
          <li>
            <strong>Language:</strong> English
          </li>
          <li>
            <strong>Category:</strong> {category}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default BookDetails;
