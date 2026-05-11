

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function AdminPage() {
  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("*");

  const totalBookings = bookings?.length || 0;

  const somnathCount =
    bookings?.filter(
      (booking) => booking.temple_name === "Somnath"
    ).length || 0;

  const dwarkaCount =
    bookings?.filter(
      (booking) => booking.temple_name === "Dwarka"
    ).length || 0;

  const ambajiCount =
    bookings?.filter(
      (booking) => booking.temple_name === "Ambaji"
    ).length || 0;

  const pavagadhCount =
    bookings?.filter(
      (booking) => booking.temple_name === "Pavagadh"
    ).length || 0;

  function getCrowdLevel(count: number) {
    if (count > 10) return "High";
    if (count > 5) return "Moderate";
    return "Low";
  }
  function getPrediction(count: number) {
    if (count > 10)
      return "Very High Rush Expected Tomorrow";
  
    if (count > 5)
      return "Moderate Crowd Expected";
  
    return "Normal Pilgrim Flow Expected";
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold text-orange-500 mb-10">
        Temple Crowd Management Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Total Bookings</h2>
          <p className="text-4xl font-bold mt-3">{totalBookings}</p>
        </div>

        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Somnath</h2>
          <p className="text-4xl font-bold mt-3">{somnathCount}</p>
        </div>

        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Dwarka</h2>
          <p className="text-4xl font-bold mt-3">{dwarkaCount}</p>
        </div>

        <div className="bg-orange-900/30 border border-orange-500 rounded-2xl p-6">
          <h2 className="text-xl">Ambaji</h2>
          <p className="text-4xl font-bold mt-3">{ambajiCount}</p>
        </div>
      </div>

      <div className="mt-12 bg-orange-950/20 border border-orange-500 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-orange-400 mb-6">
          Live Temple Monitoring
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between border-b border-orange-800 pb-3">
            <span>Somnath ({somnathCount} bookings)</span>
            <span className="text-green-400">
              {getCrowdLevel(somnathCount)} Crowd
            </span>
          </div>

          <div className="flex justify-between border-b border-orange-800 pb-3">
            <span>Dwarka ({dwarkaCount} bookings)</span>
            <span className="text-yellow-400">
              {getCrowdLevel(dwarkaCount)} Crowd
            </span>
          </div>

          <div className="flex justify-between border-b border-orange-800 pb-3">
            <span>Ambaji ({ambajiCount} bookings)</span>
            <span className="text-red-400">
              {getCrowdLevel(ambajiCount)} Crowd
            </span>
          </div>

          <div className="flex justify-between">
            <span>Pavagadh ({pavagadhCount} bookings)</span>
            <span className="text-green-400">
              {getCrowdLevel(pavagadhCount)} Crowd
            </span>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-orange-950/20 border border-orange-500 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-orange-400 mb-6">
          Recent Bookings
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-orange-700">
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Temple</th>
                <th className="text-left p-3">Date</th>
                <th className="text-left p-3">Devotees</th>
              </tr>
            </thead>

            <tbody>
              {bookings?.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-orange-900"
                >
                  <td className="p-3">{booking.full_name}</td>
                  <td className="p-3">{booking.temple_name}</td>
                  <td className="p-3">{booking.booking_date}</td>
                  <td className="p-3">{booking.devotees}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {error && (
          <p className="text-red-500 mt-4">
            Failed to load bookings
          </p>
        )}
      </div>
      <div className="mt-12 bg-orange-950/20 border border-orange-500 rounded-2xl p-8">
  <h2 className="text-3xl font-bold text-orange-400 mb-6">
    AI Crowd Prediction
  </h2>

  <div className="space-y-4">
    <div className="flex justify-between border-b border-orange-800 pb-3">
      <span>Somnath</span>
      <span>{getPrediction(somnathCount)}</span>
    </div>

    <div className="flex justify-between border-b border-orange-800 pb-3">
      <span>Dwarka</span>
      <span>{getPrediction(dwarkaCount)}</span>
    </div>

    <div className="flex justify-between border-b border-orange-800 pb-3">
      <span>Ambaji</span>
      <span>{getPrediction(ambajiCount)}</span>
    </div>

    <div className="flex justify-between">
      <span>Pavagadh</span>
      <span>{getPrediction(pavagadhCount)}</span>
    </div>
  </div>
</div>
    </div>
  );
}