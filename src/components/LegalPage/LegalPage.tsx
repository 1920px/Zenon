import { useEffect, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <a
          href="#/"
          className="inline-flex items-center gap-x-2 text-sm text-zinc-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </a>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight mb-3">{title}</h1>
        <p className="text-zinc-500 text-sm mb-12">Terakhir diperbarui: {lastUpdated}</p>

        <div className="prose-legal space-y-10 text-zinc-300 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
