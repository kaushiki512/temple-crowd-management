export default function AdminPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold text-orange-500 mb-10">
        Temple Crowd Management Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Total Bookings</h2>
          <p className="text-4xl font-bold mt-3">1,248</p>
        </div>

        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Active Pilgrims</h2>
          <p className="text-4xl font-bold mt-3">842</p>
        </div>

        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Emergency Alerts</h2>
          <p className="text-4xl font-bold mt-3">3</p>
        </div>

        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Crowd Risk</h2>
          <p className="text-4xl font-bold mt-3">Medium</p>
        </div>
      </div>

      <div className="mt-12 bg-orange-950/20 border border-orange-500 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-orange-400 mb-6">
          Live Temple Monitoring
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between border-b border-orange-800 pb-3">
            <span>Somnath</span>
            <span className="text-green-400">Normal Crowd</span>
          </div>

          <div className="flex justify-between border-b border-orange-800 pb-3">
            <span>Dwarka</span>
            <span className="text-yellow-400">Moderate Crowd</span>
          </div>

          <div className="flex justify-between border-b border-orange-800 pb-3">
            <span>Ambaji</span>
            <span className="text-red-400">Heavy Crowd</span>
          </div>

          <div className="flex justify-between">
            <span>Pavagadh</span>
            <span className="text-green-400">Normal Crowd</span>
          </div>
        </div>
      </div>
    </div>
  );
}