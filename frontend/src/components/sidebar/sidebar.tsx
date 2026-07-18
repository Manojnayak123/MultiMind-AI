export default function Sidebar() {
  return (
    <div className="w-72 bg-[#171717] border-r border-gray-800 p-4 flex flex-col">
      <button className="w-full rounded-lg bg-gray-800 p-3 text-white hover:bg-gray-700 transition">
        + New Chat
      </button>

      <div className="mt-8">
        <h2 className="mb-4 text-gray-400 text-sm font-semibold">
          Chats
        </h2>

        <div className="space-y-2">
          <div className="rounded-lg p-2 hover:bg-gray-800 cursor-pointer">
            Chat 1
          </div>

          <div className="rounded-lg p-2 hover:bg-gray-800 cursor-pointer">
            Chat 2
          </div>

          <div className="rounded-lg p-2 hover:bg-gray-800 cursor-pointer">
            Chat 3
          </div>
        </div>
      </div>
    </div>
  );
}