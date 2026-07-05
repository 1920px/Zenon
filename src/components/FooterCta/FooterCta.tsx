import { motion } from 'framer-motion';
import { Bot, MessagesSquare, ExternalLink } from 'lucide-react';

export function FooterCta() {
  return (
    <div className="bg-gradient-to-b from-transparent via-violet-950/30 to-black pt-20 pb-16">
      <div className="max-w-screen-2xl mx-auto px-8 text-center">
        <div className="max-w-md mx-auto">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-fuchsia-400 to-violet-600 rounded-3xl flex items-center justify-center mb-8">
            <Bot className="w-9 h-9" />
          </div>

          <h2 className="text-5xl font-semibold tracking-tight mb-6">
            Invite Bot ke Server Kamu!
          </h2>
          <p className="text-zinc-400 mb-10">
            Gratis. Open source. Dibuat khusus untuk komunitas FiveM Indonesia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={() =>
                window.open(
                  `https://discord.com/oauth2/authorize?client_id=${import.meta.env.VITE_DISCORD_CLIENT_ID}&scope=bot%20applications.commands&permissions=0`,
                  '_blank',
                )
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-x-3 px-10 py-6 bg-white text-black rounded-3xl font-semibold text-lg hover:shadow-2xl hover:shadow-violet-500/30 transition"
              aria-label="Invite bot ke server Discord"
            >
              <MessagesSquare className="w-6 h-6" />
              INVITE BOT SEKARANG
            </motion.button>

            <motion.a
              href="https://github.com/1920px/Zenon-5M"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-x-3 border border-white/60 hover:bg-white/5 px-10 py-6 rounded-3xl font-medium transition"
            >
              <ExternalLink className="w-6 h-6" />
              Lihat Source Code
            </motion.a>
          </div>

          <div className="text-xs text-zinc-500 mt-12">
            Made for the Indonesian FiveM community • MIT License
          </div>
        </div>
      </div>
    </div>
  );
}
