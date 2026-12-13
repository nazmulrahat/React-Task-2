export default function Header({ restaurant }) {
  return (
    <>
      <div className="flex flex-col sm:flex-row border-b border-gray-300 sticky z-50 top-0 py-1 justify-between items-center bg-white px-5">
        <div className="flex  flex-col items-center sm:items-start">
          <h1 className="font-bold text-xl text-red-500">{restaurant.name}</h1>
          <p className="text-[10px] font-semibold">{restaurant.tagline}</p>
        </div>

        <h3 className="text-sm">{restaurant.location}</h3>
      </div>
    </>
  );
}
