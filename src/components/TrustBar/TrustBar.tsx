import { trustBarServers } from '@/data/trustBar';

export function TrustBar() {
  return (
    <div className="border-y border-white/5 py-6 bg-black/40">
      <div className="max-w-screen-2xl mx-auto px-8 flex items-center justify-center gap-x-16 text-xs opacity-50">
        <div className="flex items-center gap-x-8">
          {trustBarServers.map((server, index) => (
            <span key={server.name}>
              {server.name}
              {index < trustBarServers.length - 1 && (
                <>
                  <span className="w-px h-3 bg-white/30 mx-8" aria-hidden="true" />
                </>
              )}
            </span>
          ))}
        </div>
        <div className="text-zinc-500 font-mono text-[10px]">
          SUPPORTED BY {trustBarServers.length}+ INDONESIAN FIVEM SERVERS
        </div>
      </div>
    </div>
  );
}
