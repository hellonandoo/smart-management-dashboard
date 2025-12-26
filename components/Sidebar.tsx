import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r">
      <div className="p-6 font-bold text-xl">
        Smart Dashboard
      </div>

      <nav className="px-4 space-y-2">
        <Link
          href="/dashboard"
          className="block px-4 py-2 rounded hover:bg-gray-100"
        >
          Dashboard
        </Link>

        <span className="block px-4 py-2 rounded text-gray-500 hover:bg-gray-100 cursor-pointer">
          Data
        </span>

        <span className="block px-4 py-2 rounded text-gray-500 hover:bg-gray-100 cursor-pointer">
          Laporan
        </span>
      </nav>
    </aside>
  );
}
