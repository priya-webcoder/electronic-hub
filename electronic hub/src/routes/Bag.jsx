import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";
import { useSelector } from "react-redux";

const Bag = () => {
  const bagItems = useSelector((state) => state.bag);
  const items = useSelector((state) => state.items);
  const finalItems = items.filter((item) => {
    const itemIndex = bagItems.indexOf(item.id);
    return itemIndex >= 0;
  });

  return (
    <div className="container mx-auto my-10 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left side: Bag Items */}
        <div className="lg:col-span-2 space-y-6">
          {finalItems.map((item) => (
            <BagItem item={item} />
          ))}

          {/* You can render multiple BagItems here if needed */}
        </div>

        {/* Right side: Bag Summary */}
        <div className="lg:col-span-1">
          <BagSummary />
        </div>
      </div>
    </div>
  );
};

export default Bag;
