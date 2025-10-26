import React from 'react';

const NewsCard = ({ element }) => {
  // Destructure properties from the news object for easier access
  const {
    author,
    title,
    thumbnail_url,
    details,
    rating,
    total_view,
    published_date, // Add published_date to destructuring
  } = element;

  // Format the date if available
  const formattedDate = author?.published_date
    ? new Date(author.published_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "No Date Available";

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      {/* Header Section */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full mr-3 object-cover"
          />
          <div>
            <h4 className="text-sm font-semibold text-gray-800">
              {author?.name || "Unknown Author"}
            </h4>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 text-gray-500">
          {/* <FaBookmark className="cursor-pointer hover:text-gray-700" />
          <FaShareAlt className="cursor-pointer hover:text-gray-700" /> */}
        </div>
      </div>

      {/* News Content Section */}
      <div className="p-4">
        <h2 className="text-xl font-bold mb-3 leading-tight text-gray-900">
          {title}
        </h2>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-auto rounded-md mb-4 object-cover"
        />
        <p className="text-gray-700 leading-relaxed">
          {details.length > 200 ? `${details.substring(0, 200)}...` : details}
          {details.length > 200 && (
            <button className="text-orange-500 hover:underline ml-1 font-semibold">
              Read More
            </button>
          )}
        </p>
      </div>

      {/* Footer Section */}
      <div className="flex items-center justify-between p-4 border-t border-gray-200">
        {/* <div className="flex items-center text-yellow-500">
          {[...Array(5)].map((_, i) => (
            // <FaStar
            //   key={i}
            //   className={
            //     i < Math.floor(rating?.number || 0)
            //       ? "text-yellow-500"
            //       : "text-gray-300"
            //   }
            // />
          ))}
          <span className="ml-2 text-gray-700 text-sm font-medium">
            {rating?.number?.toFixed(1) || "0.0"}
          </span>
        </div> */}
        <div className="flex items-center text-gray-600">
          {/* <FaEye className="mr-2" /> */}
          <span className="text-sm">{total_view || "0"}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;