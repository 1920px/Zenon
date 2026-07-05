import { Bot, MessagesSquare, ExternalLink } from 'lucide-react';
import { navLinks } from '@/data/navLinks';

export function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl"
      aria-label="Navigasi utama"
    >
      <div className="max-w-screen-2xl mx-auto px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-x-3">
          <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-2xl tracking-tighter">ZENON</div>
            <div className="text-[10px] text-zinc-500 -mt-1">5M PLAYER MONITOR</div>
          </div>
        </div>

        <div className="flex items-center gap-x-8 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-violet-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/1920px/Zenon-lp"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-x-2 px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all active:scale-95"
            aria-label="Buka repositori GitHub"
          >
            <ExternalLink className="w-4 h-4 text-slate-400" />
            <span className="font-medium">GitHub</span>
          </a>
          <button
            onClick={() =>
              window.open(
                `https://discord.com/oauth2/authorize?client_id=${import.meta.env.VITE_DISCORD_CLIENT_ID}&scope=bot%20applications.commands&permissions=0`,
                '_blank',
              )
            }
            className="flex items-center gap-x-2 bg-violet-600 hover:bg-violet-500 px-7 py-2.5 rounded-2xl font-semibold transition-all active:scale-95"
            aria-label="Invite bot ke server Discord"
          >
            <MessagesSquare className="w-4 h-4" />
            Invite Bot
          </button>
        </div>
      </div>
    </nav>
  );
}
