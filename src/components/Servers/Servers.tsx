import { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import { serversData } from '@/data/servers';
import { statsData } from '@/data/stats';
import { useServerLiveData } from '@/hooks/useServerLiveData';

function AnimatedBlurredCount({ count }: { count: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (count === 0) {
      setDisplay(0);
      return;
    }
    let frame = 0;
    const totalFrames = 30;
    const interval = setInterval(() => {
      frame++;
      setDisplay(Math.floor(Math.random() * 99));
      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplay(count);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [count]);

  const isBlurred = display === count;

  return (
    <span
      className={`font-mono transition-all duration-500 ${isBlurred ? 'blur-sm select-none' : ''} text-violet-400`}
    >
      {display} users
    </span>
  );
}

const borderColors: Record<string, string> = {
  ime: 'hover:border-violet-500/40 border-white/10',
  garuda: 'hover:border-cyan-500/40 border-white/10',
  indopride: 'hover:border-emerald-500/40 border-white/10',
  satumimpi: 'hover:border-rose-500/40 border-white/10',
  cerita: 'hover:border-orange-500/40 border-white/10',
};

export function Servers() {
  const { serverStates, refreshing } = useServerLiveData(serversData);

  return (
    <section id="servers" className="bg-zinc-950 py-28 border-y border-white/5">
      <div className="max-w-screen-2xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="uppercase tracking-[3px] text-cyan-400 text-sm font-medium mb-3">
            SERVER SUPPORT
          </div>
          <h2 className="text-5xl font-semibold tracking-tight mb-4">
            Terintegrasi dengan Server FiveM Populer
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Zenon-5M mendukung multi-server monitoring. Pantau beberapa server FiveM favoritmu dalam
            satu bot.
          </p>
        </div>

        <div className="text-center mb-6 min-h-[1.5rem]">
          {refreshing && (
            <span className="text-xs text-zinc-500 font-mono animate-pulse">Memperbarui data...</span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {serverStates.map((server) => {
            const { liveData, loading } = server;
            const capacity =
              liveData.maxPlayers > 0
                ? Math.round((liveData.players / liveData.maxPlayers) * 100)
                : 0;
            const borderCls = borderColors[server.id] ?? 'border-white/10';

            return (
              <div
                key={server.id}
                className={`bg-zinc-900 border rounded-3xl p-8 transition-all ${borderCls}`}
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
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {loading ? (
                      <div className="w-2 h-2 rounded-full bg-zinc-600 animate-pulse"></div>
                    ) : liveData.online ? (
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    )}
                    <span className="text-xs font-mono text-zinc-400">
                      {loading ? '...' : liveData.online ? 'LIVE' : 'OFFLINE'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Status</span>
                    <span
                      className={`font-medium ${loading ? 'text-zinc-500' : liveData.online ? 'text-emerald-400' : 'text-red-400'}`}
                    >
                      {loading ? 'Loading...' : liveData.online ? 'Online' : 'Offline'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Players</span>
                    <span className="text-white font-mono">
                      {loading ? '...' : `${liveData.players}/${liveData.maxPlayers}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Watching</span>
                    <AnimatedBlurredCount
                      count={server.id === 'ime' ? 17 : server.id === 'garuda' ? 9 : 0}
                    />
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${server.gradientFrom} ${server.gradientTo} rounded-full transition-all duration-500`}
                      style={{ width: `${loading ? 0 : capacity}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-zinc-500 mt-2 text-right">
                    {loading ? '...' : `${capacity}% Capacity`}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add Custom Server Card */}
          <div className="bg-zinc-950 border border-dashed border-white/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center hover:border-violet-500/40 transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-violet-500/10 transition-colors">
              <Zap className="w-8 h-8 text-zinc-400 group-hover:text-violet-400 transition-colors" />
            </div>
            <div className="font-bold text-lg text-zinc-300 group-hover:text-white transition-colors">
              Tambah Server
            </div>
            <div className="text-sm text-zinc-500 mt-2 max-w-xs">
              Ada saran server untuk ditambahkan?
            </div>
            <a
              href={import.meta.env.VITE_DISCORD_SUPPORT_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl font-medium text-sm transition-all active:scale-95"
            >
              Join Support Server
            </a>
          </div>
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
