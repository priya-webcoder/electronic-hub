import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";

const HomeItem = ({ item }) => {
  const dispatch = useDispatch();
  const batItems = useSelector((store) => store.bag);
  const elmentFouond = batItems.indexOf(item.id) >= 0;

  const handleAddToBag = () => {
    dispatch(bagActions.addToBag(item.id));
  };

  const handleRemove = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative h-48 sm:h-56 md:h-64">
        <img
          className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
          src={item.image}
          alt={item.item_name}
        />

        {/* Rating */}
        {item.rating && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-sm">
            <span className="text-yellow-500">{item.rating.stars} ⭐</span>
            <span className="text-gray-600">({item.rating.count})</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-4 space-y-2">
        {/* Company */}
        <p className="text-sm text-gray-500">{item.company}</p>

        {/* Item Name */}
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {item.item_name}
        </h3>

        {/* Price Section */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">
            ₹{item.current_price}
          </span>
          <span className="text-sm text-gray-500 line-through">
            ₹{item.original_price}
          </span>
          <span className="text-sm font-semibold text-green-600">
            ({item.discount_percentage}% OFF)
          </span>
        </div>
        {elmentFouond ? (
          // Remove Button
          <button
            onClick={handleRemove}
            className="w-full mt-3 bg-red-600 text-white py-2 rounded-lg 
             hover:bg-red-700 active:bg-red-800 
             transition duration-200 font-medium flex items-center justify-center gap-2"
          >
            {/* Trash/Delete Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3"
              />
            </svg>
            Remove
          </button>
        ) : (
          // Add to Bag Button
          <button
            onClick={handleAddToBag}
            className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg 
             hover:bg-green-700 active:bg-green-800 
             transition duration-200 font-medium flex items-center justify-center gap-2"
          >
            {/* Shopping Bag Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            Add to Bag
          </button>
        )}
      </div>
    </div>
  );
};

export default HomeItem;
