export default function Footer({ restaurant }) {
  return (
    <footer className="border-t border-orange-400 mt-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-5">
        <div className="flex flex-col justify-between items-center gap-3">
          <div className="text-center ">
            <h1 className="font-bold text-xl  mb-1 text-red-500">
              {restaurant.name}
            </h1>

            <p className="text-xs text-gray-500 ">{restaurant.tagline}</p>
            <p className="flex items-center gap-2 text-sm text-gray-600">
              {restaurant.location}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
