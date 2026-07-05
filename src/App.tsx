import { Seo } from '@/components/Seo';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TrustBar } from '@/components/TrustBar';
import { Features } from '@/components/Features';
import { Commands } from '@/components/Commands';
import { Workflow } from '@/components/Workflow';
import { Servers } from '@/components/Servers';
import { FooterCta } from '@/components/FooterCta';
import { Footer } from '@/components/Footer';

export default function App() {
  return (
    <>
      <Seo />
      <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
        <Navbar />
        <Hero />
        <TrustBar />
        <Features />
        <Commands />
        <Workflow />
        <Servers />
        <FooterCta />
        <Footer />
      </div>
    </>
  );
}
