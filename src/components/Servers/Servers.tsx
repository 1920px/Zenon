import { Zap } from 'lucide-react';
import { serversData } from '@/data/servers';
import { statsData } from '@/data/stats';
import { AnimatedSection } from '@/components/AnimatedSection';

export function Servers() {
  return (
    <section id="servers" className="bg-zinc-950 py-28 border-y border-white/5">
      <div className="max-w-screen-2xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="uppercase tracking-[3px] text-cyan-400 text-sm font-medium mb-3">
            SERVER SUPPORT
          </div>
          <h2 className="text-5xl font-semibold tracking-tight mb-4">
            Terintegrasi dengan Server FiveM Terpopuler
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Zenon-5M mendukung multi-server monitoring. Pantau beberapa server FiveM favoritmu dalam
            satu bot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {serversData.map((server, index) => (
            <AnimatedSection
              key={server.id}
              delay={index * 0.1}
              className={`bg-zinc-900 border border-white/10 rounded-3xl p-8 hover:${server.hoverColor} transition-all`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${server.gradientFrom} ${server.gradientTo} flex items-center justify-center text-xl font-bold`}
                  >
                    {server.initials}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{server.name}</div>
                    <div className="text-xs text-zinc-500 font-mono">CFX: {server.cfxCode}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-xs text-emerald-400 font-mono">LIVE</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Status</span>
                  <span className="text-emerald-400 font-medium">Online</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Players</span>
                  <span className="text-white font-mono">
                    {server.players}/{server.maxPlayers}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Watching</span>
                  <span className="text-violet-400 font-mono">{server.watching} users</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${server.gradientFrom} ${server.gradientTo} w-[${server.capacityPercent}%]`}
                  ></div>
                </div>
                <div className="text-xs text-zinc-500 mt-2 text-right">
                  {server.capacityPercent}% Capacity
                </div>
              </div>
            </AnimatedSection>
          ))}

          {/* Add Custom Server Card */}
          <AnimatedSection
            delay={0.2}
            className="bg-zinc-950 border border-dashed border-white/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center hover:border-violet-500/40 transition-all group"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-violet-500/10 transition-colors">
              <Zap className="w-8 h-8 text-zinc-400 group-hover:text-violet-400 transition-colors" />
            </div>
            <div className="font-bold text-lg text-zinc-300 group-hover:text-white transition-colors">
              Tambah Server
            </div>
            <div className="text-sm text-zinc-500 mt-2">
              Dukungan untuk server FiveM lainnya via CFX API atau Direct Endpoint
            </div>
            <div className="mt-4 text-xs text-violet-400 font-mono">Multi-Server Ready</div>
          </AnimatedSection>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {statsData.map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 text-center"
            >
              <div className={`text-3xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
