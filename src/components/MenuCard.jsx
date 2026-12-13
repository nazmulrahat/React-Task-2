import Badge from "./Badge";

export default function MenuCard({ menuitem }) {
  return (
    <div className="min-w-72 hover:bg-amber-200  duration-500 hover:cursor-pointer max-w-md border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row items-center text-center gap-4 bg-white shadow-sm">
      <img
        className="w-44 h-44 object-cover rounded-2xl"
        src={menuitem.img}
        alt=""
      />
      <div className="flex flex-col justify-center gap-1 min-w-0">
        <p className="text-lg sm:text-xl font-bold text-gray-800 ">
          {menuitem.name}
        </p>

        <p className="text-sm text-gray-500">{menuitem.category}</p>

        <p className="text-base sm:text-lg font-semibold text-orange-600">
          {menuitem.price} TK
        </p>
        <div className="flex items-center flex-wrap gap-4">
          {menuitem.isSpicy && <Badge label="Spicy" />}
          {menuitem.isAvailable ? (
            <Badge label="Available" />
          ) : (
            <Badge label="Sold Out" />
          )}
        </div>
      </div>
    </div>
  );
}
