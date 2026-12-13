export default function Badge({ label }) {
  return (
    <p className="bg-gray-200 text-gray-700 font-sans text-xs px-2 py-1 rounded">
      {label}
    </p>
  );
}
