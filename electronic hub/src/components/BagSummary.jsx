import { useSelector } from "react-redux";

const BagSummary = () => {
  const bagItemIds = useSelector((state) => state.bag);
  const items = useSelector((state) => state.items);
  const finalItems = items.filter((item) => {
    const itemIndex = bagItemIds.indexOf(item.id);
    return itemIndex >= 0;
  });

  const CONVENIENCE_FEES = 99;
  let totalItem = bagItemIds.length;
  let totalMRP = 0;
  let totalDiscount = 0;

  finalItems.forEach((bagItem) => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price;
  });

  let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-4">
      {/* Header */}
      <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
        Price Details ({totalItem} Items)
      </h2>

      {/* Items */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Total MRP</span>
          <span className="font-medium text-gray-800">₹{totalMRP}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Discount on MRP</span>
          <span className="font-medium text-green-600">-₹{totalDiscount}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Convenience Fee</span>
          <span className="font-medium text-gray-800">₹99</span>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-200" />

      {/* Footer */}
      <div className="flex justify-between text-base font-semibold">
        <span>Total Amount</span>
        <span className="text-gray-900">₹{finalPayment}</span>
      </div>

      {/* Button */}
      <button className="w-full bg-pink-600 text-white font-medium py-3 rounded-xl shadow hover:bg-pink-700 transition duration-200">
        PLACE ORDER
      </button>
    </div>
  );
};

export default BagSummary;
