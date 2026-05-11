export function TempleMap() {
    return (
      <section className="mt-16 rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-950/20 to-black/40 p-6 shadow-[0_0_40px_-12px_rgba(249,115,22,0.25)]">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-widest text-orange-300/70">
            Smart Navigation
          </p>
  
          <h2 className="mt-2 text-3xl font-bold text-orange-100">
            Temple Crowd Visualization Map
          </h2>
  
          <p className="mt-2 max-w-2xl text-stone-400">
            Real-time smart crowd monitoring with heat zones,
            parking guidance, emergency services, and pilgrim navigation.
          </p>
        </div>
  
        <div className="relative overflow-hidden rounded-3xl border border-orange-500/20 bg-black/40 p-8">
          <div className="relative h-[500px] w-full rounded-2xl bg-gradient-to-br from-stone-900 to-orange-950/30">
  
            {/* Temple */}
            <div className="absolute left-[42%] top-[38%] rounded-2xl border border-yellow-400/40 bg-yellow-500/20 px-6 py-5 text-center shadow-lg">
              <p className="text-lg font-bold text-yellow-200">
                🛕 Main Temple
              </p>
            </div>
  
            {/* Entry Gates */}
            <div className="absolute left-[12%] top-[40%] rounded-xl bg-green-500/20 px-4 py-3 text-sm font-semibold text-green-300">
              Gate A
            </div>
  
            <div className="absolute right-[12%] top-[40%] rounded-xl bg-green-500/20 px-4 py-3 text-sm font-semibold text-green-300">
              Gate B
            </div>
  
            {/* Parking */}
            <div className="absolute bottom-[12%] left-[18%] rounded-xl bg-blue-500/20 px-5 py-4 text-center">
              <p className="font-bold text-blue-300">
                🅿 Parking
              </p>
  
              <p className="mt-1 text-sm text-stone-300">
                120 slots available
              </p>
            </div>
  
            {/* Washroom */}
            <div className="absolute top-[15%] right-[20%] rounded-xl bg-cyan-500/20 px-4 py-3 text-sm font-semibold text-cyan-300">
              🚻 Washrooms
            </div>
  
            {/* Medical */}
            <div className="absolute bottom-[18%] right-[18%] rounded-xl bg-red-500/20 px-4 py-3 text-sm font-semibold text-red-300">
              🏥 Medical Help
            </div>
  
            {/* Heat Zones */}
            <div className="absolute left-[35%] top-[22%] h-24 w-24 rounded-full bg-red-500/40 blur-2xl"></div>
  
            <div className="absolute right-[28%] bottom-[28%] h-20 w-20 rounded-full bg-orange-500/30 blur-2xl"></div>
  
            <div className="absolute left-[20%] bottom-[25%] h-16 w-16 rounded-full bg-yellow-500/30 blur-2xl"></div>
  
            {/* Legend */}
            <div className="absolute bottom-4 left-4 rounded-xl border border-orange-500/20 bg-black/50 p-4 backdrop-blur-lg">
              <p className="mb-3 font-semibold text-orange-200">
                Crowd Heat Zones
              </p>
  
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <span className="text-stone-300">
                    High Crowd Density
                  </span>
                </div>
  
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-orange-500"></div>
                  <span className="text-stone-300">
                    Moderate Crowd
                  </span>
                </div>
  
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                  <span className="text-stone-300">
                    Safe Zone
                  </span>
                </div>
              </div>
            </div>
  
          </div>
        </div>
      </section>
    );
  }