import { motion } from 'framer-motion';
import { trustBarServers } from '@/data/trustBar';

export function TrustBar() {
  return (
    <div className="border-y border-white/5 py-6 bg-black/40 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-center gap-y-4 md:gap-x-16 text-xs opacity-60">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6">
          {trustBarServers.map((server, index) => (
            <motion.span
              key={server.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="flex items-center gap-x-4 sm:gap-x-6 whitespace-nowrap"
            >
              {server.name}
              {index < trustBarServers.length - 1 && (
                <span className="hidden sm:inline-block w-px h-3 bg-white/30" aria-hidden="true" />
              )}
            </motion.span>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: trustBarServers.length * 0.1 + 0.2, duration: 0.5 }}
          className="text-zinc-500 font-mono text-[10px] text-center"
        >
          SUPPORTED BY {trustBarServers.length}+ INDONESIAN FIVEM SERVERS
        </motion.div>
      </div>
    </div>
  );
}
