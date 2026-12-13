import MenuCard from "./MenuCard";

export default function MenuSection({ category, items }) {
  return (
    <div className="flex mx-auto justify-center items-center flex-col p-10">
      <h2 className="text-2xl font-bold text-gray-800">{category}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
        {items.map((item) => (
          <MenuCard menuitem={item} key={item.id}></MenuCard>
        ))}
      </div>
    </div>
  );
}
