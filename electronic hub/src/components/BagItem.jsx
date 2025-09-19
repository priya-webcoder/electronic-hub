import { useDispatch } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { MdDeleteForever } from "react-icons/md";

const BagItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleRemoveItem = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };
  return (
    <div className="relative flex items-start gap-6 bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200 w-[96%] max-w-2xl mx-auto min-h-[200px]">
      {/* Left: Image */}
      <div className="w-40 h-40 flex-shrink-0">
        <img
          src={item.image}
          alt={item.item_name}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      {/* Right: Item Details */}
      <div className="flex-1 space-y-3">
        {/* Company & Name */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {item.company}
          </h3>
          <p className="text-base text-gray-600">{item.item_name}</p>
        </div>

        {/* Price Section */}
        <div className="flex items-center gap-3 text-lg">
          <span className="font-semibold text-gray-900">
            ₹{item.current_price}
          </span>
          <span className="line-through text-gray-400">
            ₹{item.original_price}
          </span>
          <span className="text-green-600 font-medium">
            ({item.discount_percentage}% OFF)
          </span>
        </div>

        {/* Return Period */}
        <div className="text-sm text-gray-500">
          <span className="font-medium text-gray-700">
            {item.return_period} days
          </span>{" "}
          return available
        </div>

        {/* Delivery Details */}
        <div className="text-sm text-gray-500">
          Delivery by{" "}
          <span className="font-medium text-gray-700">
            {item.delivery_date}
          </span>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemoveItem}
        className="absolute top-4 right-4 text-gray-400 hover:text-red-500 font-bold text-xl transition"
      >
        <MdDeleteForever />
      </button>
    </div>
  );
};

export default BagItem;
