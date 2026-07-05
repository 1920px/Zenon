import { useState } from 'react';
import { motion } from 'framer-motion';
import { commandsAll, commandsWhitelist, commandsOwner } from '@/data/commands';
import type { CommandTab } from '@/types';

export function Commands() {
  const [activeTab, setActiveTab] = useState<CommandTab>('all');

  const commands =
    activeTab === 'all' ? commandsAll : activeTab === 'whitelist' ? commandsWhitelist : commandsOwner;

  const tabs: { key: CommandTab; label: string }[] = [
    { key: 'all', label: 'Public' },
    { key: 'whitelist', label: 'Whitelist' },
    { key: 'owner', label: 'Owner' },
  ];

  const tabClass = (key: CommandTab) => {
    if (activeTab !== key) return 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/10';
    switch (key) {
      case 'all':
        return 'bg-violet-600 text-white';
      case 'whitelist':
        return 'bg-amber-500 text-black';
      case 'owner':
        return 'bg-red-500 text-white';
    }
  };

  const badgeClass = (tag: string) => {
    switch (tag) {
      case 'WHITELIST':
        return 'bg-amber-400 text-black';
      case 'OWNER':
        return 'bg-red-400 text-white';
      default:
        return 'bg-zinc-800 text-zinc-400';
    }
  };

  return (
    <section id="commands" className="max-w-screen-2xl mx-auto px-8 py-28">
      <div className="grid md:grid-cols-12 gap-16">
        <div className="md:col-span-5">
          <div className="sticky top-24">
            <div className="text-violet-400 font-mono text-sm mb-2">SLASH COMMANDS</div>
            <h2 className="text-6xl font-semibold tracking-[-2px] leading-none mb-8">
              Powerful.
              <br />
              Simple.
              <br />
              Intuitive.
            </h2>
            <p className="text-zinc-400 text-lg">
              Semua command menggunakan Discord Slash Commands dengan autocomplete untuk server.
            </p>

            <div className="mt-12 flex items-center gap-4 text-sm">
              <div className="px-4 py-2 bg-white/5 rounded-2xl border border-white/10">
                ALL USERS
              </div>
              <div className="px-4 py-2 bg-amber-400/10 text-amber-400 rounded-2xl border border-amber-400/30">
                WHITELIST ONLY
              </div>
              <div className="px-4 py-2 bg-red-400/10 text-red-400 rounded-2xl border border-red-400/30">
                OWNER
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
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
          <div className="space-y-4">
            {commands.map((command, i) => (
              <motion.div
                key={command.cmd}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-zinc-900 border border-white/10 rounded-3xl p-7 flex gap-6 items-start group hover:border-violet-500/40 transition-colors"
              >
                <div className="font-mono text-violet-400 text-sm bg-black px-4 py-2.5 rounded-2xl border border-violet-500/30 mt-0.5 whitespace-nowrap">
                  {command.cmd}
                </div>
                <div className="flex-1">
                  <div className="text-lg">{command.desc}</div>
                  <div
                    className={`inline-block mt-4 text-[10px] px-3 py-1 rounded-full ${badgeClass(command.tag)}`}
                  >
                    {command.tag}
                  </div>
                </div>
                <div className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                  →
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 bg-zinc-900 border border-white/10 rounded-3xl p-6">
            <div className="text-sm text-zinc-400 mb-3">
              🎮 Tombol navigasi interaktif saat <code className="text-violet-400">/5m players</code>
              :
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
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
