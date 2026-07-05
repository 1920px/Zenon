import { motion } from 'framer-motion';
import { workflowSteps, antiSpamFeatures } from '@/data/workflow';

export function Workflow() {
  return (
    <section id="workflow" className="max-w-screen-2xl mx-auto px-8 py-28">
      <div className="text-center mb-16">
        <div className="uppercase tracking-[3px] text-emerald-400 text-sm font-medium mb-3">
          CARA KERJA
        </div>
        <h2 className="text-5xl font-semibold tracking-tight mb-4">
          Alur Notifikasi & Sistem Anti-Spam
        </h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
          Bagaimana Zenon-5M memantau status pemain dan mengirimkan notifikasi via DM secara akurat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {workflowSteps.map((step) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: (step.step - 1) * 0.1 }}
            className={`bg-zinc-950 border border-white/10 rounded-3xl p-8 relative overflow-hidden group hover:${step.borderColor.replace('border-', 'border-').replace('/30', '/40')} transition-all`}
          >
            <div
              className={`absolute top-0 right-0 w-20 h-20 ${step.color.replace('text-', 'bg-').replace('-400', '-500/10')} rounded-bl-full`}
            ></div>
            <div
              className={`w-12 h-12 rounded-2xl ${step.color.replace('text-', 'bg-').replace('-400', '-500/20')} ${step.color} flex items-center justify-center text-xl font-bold mb-6 border ${step.borderColor}`}
            >
              {step.step}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {antiSpamFeatures.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <div
              key={feature.title}
              className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 flex items-center gap-4"
            >
              <div className={`w-10 h-10 rounded-xl ${feature.bgColor} flex items-center justify-center`}>
                <IconComponent className={`w-5 h-5 ${feature.color}`} />
              </div>
              <div>
                <div className="font-bold text-white text-sm">{feature.title}</div>
                <div className="text-xs text-zinc-500">{feature.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
