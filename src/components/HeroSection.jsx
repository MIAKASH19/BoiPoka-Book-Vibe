import React from "react";
import bookImage from "../../public/books.jpg"

const HeroSection = () => {
  return (
    <div className="hero min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img src={bookImage} className="max-w-sm rounded-lg shadow-2xl" />
        <div>
          <h1 className="text-5xl font-bold w-2/3">
            Book To ReFresh Up Your Bookshelf
          </h1>
          <p className="py-6 w-1/2 ">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <button className="btn bg-lime-400 text-white">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
