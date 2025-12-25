export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Smart Management Dashboard
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Total Data</p>
          <p className="text-2xl font-bold">128</p>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Laporan Masuk</p>
          <p className="text-2xl font-bold">32</p>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Diproses</p>
          <p className="text-2xl font-bold">18</p>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Selesai</p>
          <p className="text-2xl font-bold">10</p>
        </div>
      </div>
    </main>
  );
}
