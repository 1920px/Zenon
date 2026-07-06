import { Bot, Plus, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks } from '@/data/navLinks';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleInvite = () =>
    window.open(
      `https://discord.com/oauth2/authorize?client_id=${import.meta.env.VITE_DISCORD_CLIENT_ID}&permissions=68608&integration_type=0&scope=bot%20applications.commands`,
      '_blank',
    );

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl"
      aria-label="Navigasi utama"
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#/" className="flex items-center gap-x-3">
          <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-2xl tracking-tighter">ZENON</div>
            <div className="text-[10px] text-zinc-500 -mt-1">5M PLAYER MONITOR</div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-x-8 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-violet-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={handleInvite}
            className="flex items-center gap-x-2 bg-violet-600 hover:bg-violet-500 px-7 py-2.5 rounded-2xl font-semibold transition-all active:scale-95"
            aria-label="Invite bot ke server Discord"
          >
            <Plus className="w-4 h-4" />
            Invite Bot
          </button>
        </div>

        {/* Mobile: icon invite + hamburger */}
        <div className="flex sm:hidden items-center gap-x-2">
          <button
            onClick={handleInvite}
            className="w-10 h-10 flex items-center justify-center bg-violet-600 hover:bg-violet-500 rounded-xl transition-all active:scale-95"
            aria-label="Invite bot ke server Discord"
          >
            <Plus className="w-5 h-5" strokeWidth={3} />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-xl transition-all"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-white/10 bg-[#0a0a0f]/95 backdrop-blur-xl">
          <div className="px-4 py-4 flex flex-col gap-y-3 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="hover:text-violet-400 transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
