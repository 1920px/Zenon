import { motion } from 'framer-motion';
import { Play, ArrowRight, Bell } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative pt-20 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(at_top,#4f46e510_0%,transparent_70%)]"></div>

      <div className="max-w-screen-2xl mx-auto px-8 pt-16 flex flex-col lg:flex-row items-center gap-16 relative z-10">
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-x-2 px-5 py-1.5 rounded-3xl bg-white/5 border border-white/10 text-xs tracking-[2px] font-mono">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            LIVE FIVE M MONITORING
          </div>

          <h1 className="text-7xl lg:text-[92px] font-black tracking-tighter leading-none">
            PANTAU<br />
            PEMAIN<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400">
              SECARA REAL-TIME
            </span>
          </h1>

          <p className="max-w-lg text-xl text-zinc-400">
            Discord Bot paling canggih untuk FiveM. Multi-server, notifikasi DM otomatis, session
            duration, whitelist system, dan banyak fitur premium lainnya.
          </p>

          <div className="flex items-center gap-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="flex items-center gap-x-3 bg-white text-black px-10 py-4 rounded-3xl font-semibold text-lg group"
              aria-label="Lihat fitur-fitur Zenon 5M"
            >
              LIHAT FITUR
              <Play className="w-5 h-5 group-hover:translate-x-0.5 transition" />
            </motion.button>
          </div>

          <div className="flex items-center gap-x-8 text-sm pt-4">
            <div className="h-8 w-px bg-white/10"></div>

            <div className="flex items-center gap-x-6 text-xs uppercase tracking-widest">
              <div className="flex items-center gap-x-1.5">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-violet-400" aria-hidden="true">
                  <path d="M19.73 4.87a18.2 18.2 0 0 0-4.6-1.44c-.21.4-.4.8-.58 1.21-1.69-.25-3.4-.25-5.1 0-.18-.41-.37-.82-.59-1.21-1.6.27-3.14.82-4.6 1.44A19.04 19.04 0 0 0 .96 17.7a18.43 18.43 0 0 0 5.63 2.87c.46-.62.86-1.28 1.2-1.98-.65-.25-1.29-.55-1.9-.92.17-.12.32-.24.47-.37 3.58 1.64 7.7 1.64 11.28 0 .15.13.3.25.47.37-.6.36-1.25.66-1.9.92.34.7.74 1.36 1.2 1.98 2.07-.63 3.95-1.6 5.63-2.87.38-5.24-1.28-10.31-3.31-12.83M8.3 15.12c-1.1 0-2-.98-2-2.17s.88-2.17 2-2.17c1.1 0 2 .98 2 2.17s-.88 2.17-2 2.17m7.4 0c-1.1 0-2-.98-2-2.17s.88-2.17 2-2.17c1.1 0 2 .98 2 2.17s-.88 2.17-2 2.17"/>
                </svg>
                POWERED BY DISCORD.JS v14
              </div>
              <div className="flex items-center gap-x-1.5">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-emerald-400" aria-hidden="true">
                  <path d="M12.001 1.5a1.7 1.7 0 0 0-.734.166l-8.36 4.16a1.6 1.6 0 0 0-.906 1.45v8.96a1.6 1.6 0 0 0 .906 1.45l8.36 4.16a1.7 1.7 0 0 0 1.468 0l8.36-4.16a1.6 1.6 0 0 0 .906-1.45V7.276a1.6 1.6 0 0 0-.906-1.45l-8.36-4.16A1.7 1.7 0 0 0 12 1.5m.002 1.924a.06.06 0 0 1 .03.007l7.64 3.802a.05.05 0 0 1 .027.044v7.452c0 .04-.03.07-.07.07a.06.06 0 0 1-.03-.007l-3.38-1.68a.45.45 0 0 1-.23-.38V10.42c0-.44-.35-.8-.8-.8h-1.54c-.44 0-.8.36-.8.8v2.05c0 .44.36.8.8.8h.46l-1.17.6a.06.06 0 0 1-.06 0l-3.37-1.68a.05.05 0 0 1-.03-.04v-3.38a.06.06 0 0 1 .03-.05l7.6-3.78a.06.06 0 0 1 .03-.006"/>
                </svg>
                NODE.JS
              </div>
            </div>
          </div>
        </div>

        {/* Discord Embed Preview Card */}
        <div className="flex-1 relative flex justify-center">
          <div className="relative">
            <div className="absolute -inset-20 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 blur-3xl rounded-[6rem]"></div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative bg-zinc-950 border border-white/10 rounded-3xl p-6 shadow-2xl max-w-lg"
            >
              {/* Server Status */}
              <div className="flex justify-between text-xs mb-4">
                <div className="text-emerald-400 font-mono flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-current rounded-full animate-ping"></div>
                  LIVE
                </div>
                <div className="font-mono text-zinc-400">Server Favorit Kamu</div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="h-2.5 bg-white/10 rounded">
                  <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-2.5 rounded w-[68%]"></div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-zinc-900/80 p-4 rounded-2xl">
                    <div className="text-zinc-400">Online</div>
                    <div className="text-4xl font-semibold text-white mt-0.5">142</div>
                    <div className="text-[10px] text-emerald-400">/ 256</div>
                  </div>
                  <div className="bg-zinc-900/80 p-4 rounded-2xl">
                    <div className="text-zinc-400">Watching</div>
                    <div className="text-4xl font-semibold text-violet-400 mt-0.5">17</div>
                    <div className="text-[10px]">players</div>
                  </div>
                </div>
              </div>

              {/* Player List Mini */}
              <div className="bg-zinc-900/60 rounded-2xl p-4 mb-4">
                <div className="text-[10px] text-zinc-500 font-mono mb-3">TOP ONLINE PLAYERS</div>
                <div className="space-y-2.5">
                  {['Kurokami', 'xZaynn', 'RizkyF', 'IlyasGanteng', 'BangJali'].map(
                    (name, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-x-3">
                          <div
                            className="w-5 h-5 bg-zinc-800 rounded-full"
                            aria-hidden="true"
                          ></div>
                          <span className="text-zinc-300">{name}</span>
                        </div>
                        <span className="font-mono text-zinc-500">ID: {100 + idx * 13}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* DM Notification Card */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="text-emerald-400">
                    <Bell className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">IlyasGanteng</span>
                      <span className="text-emerald-400 text-xs font-mono bg-emerald-500/20 px-2 py-0.5 rounded">
                        ONLINE
                      </span>
                    </div>
                    <div className="text-zinc-500 text-xs mt-0.5">
                      iMe RP • ID #142 • DM notification sent
                    </div>
                  </div>
                  <div className="text-emerald-400 text-xs">Just now</div>
                </div>
              </div>

              {/* Buttons Preview */}
              <div className="flex justify-center gap-2 mt-5">
                <div className="px-3 py-1.5 bg-zinc-800 text-xs rounded-xl text-zinc-400">
                  ◀️ Prev
                </div>
                <div className="px-3 py-1.5 bg-violet-600 text-xs rounded-xl text-white font-medium">
                  📋 1/8
                </div>
                <div className="px-3 py-1.5 bg-zinc-800 text-xs rounded-xl text-zinc-400">
                  Next ▶️
                </div>
                <div className="px-3 py-1.5 bg-zinc-800 text-xs rounded-xl text-zinc-400">
                  🔍 Cari
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-y-1 text-xs opacity-40">
        <div>SCROLL TO EXPLORE</div>
        <ArrowRight className="rotate-90 w-4" />
      </div>
    </div>
  );
}
