import { motion } from 'framer-motion';
import { Play, ArrowRight, Star, ExternalLink, Bell } from 'lucide-react';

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

            <motion.a
              href="https://github.com/1920px/Zenon-5M"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-x-3 border border-white/30 hover:border-white/60 px-8 py-4 rounded-3xl font-medium transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
              REPO GITHUB
            </motion.a>
          </div>

          <div className="flex items-center gap-x-8 text-sm pt-4">
            <div className="flex items-center gap-x-3">
              <div className="flex -space-x-4">
                <div className="w-7 h-7 bg-zinc-800 border-2 border-[#0a0a0f] rounded-full flex items-center justify-center text-[10px]">
                  🇮🇩
                </div>
                <div className="w-7 h-7 bg-violet-500 border-2 border-[#0a0a0f] rounded-full"></div>
              </div>
              <div>
                <div className="font-mono text-emerald-400">98.4%</div>
                <div className="text-xs text-zinc-500">UPTIME</div>
              </div>
            </div>

            <div className="h-8 w-px bg-white/10"></div>

            <div className="flex items-center gap-x-6 text-xs uppercase tracking-widest">
              <div className="flex items-center gap-x-2">
                <Star className="w-4 h-4 text-yellow-400" /> 4.98
              </div>
              <div>POWERED BY DISCORD.JS v14</div>
              <div>NODE.JS</div>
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
                <div className="font-mono text-zinc-400">iMe RP</div>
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

      <div className="absolute bottom-12 left-1/2 flex flex-col items-center gap-y-1 text-xs opacity-40">
        <div>SCROLL TO EXPLORE</div>
        <ArrowRight className="rotate-90 w-4" />
      </div>
    </div>
  );
}
