export default function Header() {
  return (
    <div className="flex items-center justify-between border-b border-gray-800 px-6 py-4">
      <h1 className="text-2xl font-bold">
        🚀 MultiMind AI
      </h1>

      <button className="rounded-lg bg-gray-800 px-4 py-2 hover:bg-gray-700">
        Settings
      </button>
    </div>
  );
}