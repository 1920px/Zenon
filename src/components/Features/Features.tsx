import { AnimatedSection } from '@/components/AnimatedSection';
import { featuresData } from '@/data/features';

export function Features() {
  return (
    <section id="features" className="max-w-screen-2xl mx-auto px-8 py-28">
      <div className="text-center mb-16">
        <div className="uppercase tracking-[3px] text-violet-400 text-sm font-medium mb-3">
          POWERFUL FEATURES
        </div>
        <h2 className="text-5xl font-semibold tracking-tight">
          Built for serious FiveM communities
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuresData.map((feature, index) => {
          const IconComponent = feature.icon;
          return (
            <AnimatedSection
              key={feature.title}
              delay={index * 0.07}
              className="group bg-zinc-950 border border-white/5 hover:border-violet-500/30 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`${feature.color} mb-6`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-violet-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>

              <div className="mt-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );
}
