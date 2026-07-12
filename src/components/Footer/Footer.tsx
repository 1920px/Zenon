export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
      <div className="max-w-screen-2xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-y-4">
        <div>© 2026 Zenon 5M. All rights reserved.</div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href="#/privacy" className="hover:text-white transition">
            Privacy Policy
          </a>
          <a href="#/terms" className="hover:text-white transition">
            Terms of Service
          </a>
          <a
            href={import.meta.env.VITE_DISCORD_SUPPORT_INVITE}
            className="hover:text-white transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            Support Server
          </a>
        </div>
        <div className="font-mono">v2.4.1 • discord.js@14.18</div>
      </div>
    </footer>
  );
}
