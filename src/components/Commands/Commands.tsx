import { useState } from 'react';
import { motion } from 'framer-motion';
import { commandsAll, commandsWhitelist } from '@/data/commands';

type SimpleTab = 'all' | 'whitelist';

export function Commands() {
  const [activeTab, setActiveTab] = useState<SimpleTab>('all');

  const commands = activeTab === 'all' ? commandsAll : commandsWhitelist;

  const tabs: { key: SimpleTab; label: string }[] = [
    { key: 'all', label: 'Public' },
    { key: 'whitelist', label: 'Whitelist' },
  ];

  const tabClass = (key: SimpleTab) => {
    if (activeTab !== key) return 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/10';
    return key === 'all' ? 'bg-violet-600 text-white' : 'bg-amber-500 text-black';
  };

  const badgeClass = (tag: string) => {
    switch (tag) {
      case 'WHITELIST':
        return 'bg-amber-400 text-black';
      default:
        return 'bg-zinc-800 text-zinc-400';
    }
  };

  return (
    <section id="commands" className="max-w-screen-2xl mx-auto px-4 sm:px-8 py-16 sm:py-28">
      <div className="grid md:grid-cols-12 gap-8 md:gap-16">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-24">
            <div className="text-violet-400 font-mono text-xs sm:text-sm mb-2">SLASH COMMANDS</div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-2px] leading-none mb-6 md:mb-8">
              Powerful.
              <br />
              Simple.
              <br />
              Intuitive.
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              Semua command menggunakan Discord Slash Commands dengan autocomplete untuk server.
            </p>

            <div className="mt-6 md:mt-8 flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-5 py-2 rounded-2xl text-sm font-medium transition-all ${tabClass(tab.key)}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="space-y-3 sm:space-y-4">
            {commands.map((command, i) => (
              <motion.div
                key={command.cmd}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-zinc-900 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-7 flex flex-col sm:flex-row gap-3 sm:gap-6 items-start group hover:border-violet-500/40 transition-colors"
              >
                <div className="font-mono text-violet-400 text-xs sm:text-sm bg-black px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl border border-violet-500/30 whitespace-nowrap overflow-x-auto max-w-full">
                  {command.cmd}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base sm:text-lg break-words">{command.desc}</div>
                  <div
                    className={`inline-block mt-2 sm:mt-4 text-[10px] px-3 py-1 rounded-full ${badgeClass(command.tag)}`}
                  >
                    {command.tag}
                  </div>
                </div>
                <div className="hidden sm:block text-emerald-400 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 shrink-0">
                  →
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 bg-zinc-900 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6">
            <div className="text-xs sm:text-sm text-zinc-400 mb-3">
              🎮 Tombol navigasi interaktif saat <code className="text-violet-400">/5m players</code>
              :
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2 text-xs font-mono">
              {[
                '◀️ Prev',
                '📋 1/8',
                'Next ▶️',
                '🔍 Cari',
                '🔄 Refresh',
                '🔙 Kembali',
              ].map((btn) => (
                <span
                  key={btn}
                  className={`px-3 py-1.5 ${btn === '📋 1/8' ? 'bg-violet-600 text-white font-bold' : 'bg-zinc-800 text-slate-300'} rounded-xl border border-white/10`}
                >
                  {btn}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
