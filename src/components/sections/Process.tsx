import { motion } from 'framer-motion';
import { GradientText } from '../ui/GradientText';

const steps = [
  { num: '01', title: 'Strategy', desc: 'We analyze your goals and define the AI integrations needed.' },
  { num: '02', title: 'Design', desc: 'Crafting premium 3D interfaces and user experiences.' },
  { num: '03', title: 'Development', desc: 'Building scalable architecture with React & Node.js.' },
  { num: '04', title: 'AI Integration', desc: 'Implementing custom LLMs, chatbots, and automations.' },
  { num: '05', title: 'Launch', desc: 'Final testing, optimization, and deploying to production.' },
];

export function Process() {
  return (
    <section id="process" className="py-32 relative bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 max-w-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <GradientText>Process</GradientText>
          </h2>
          <p className="text-gray-400 text-lg">A streamlined approach from conceptualization to deployment, ensuring premium quality at every step.</p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 flex justify-start md:justify-end">
                  {i % 2 === 0 ? (
                    <div className="md:text-left md:pl-12">
                      <div className="text-5xl font-bold text-white/5 mb-4">{step.num}</div>
                      <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                      <p className="text-gray-400">{step.desc}</p>
                    </div>
                  ) : (
                    <div className="md:text-right md:pr-12 w-full">
                      <div className="text-5xl font-bold text-white/5 mb-4">{step.num}</div>
                      <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                      <p className="text-gray-400">{step.desc}</p>
                    </div>
                  )}
                </div>

                {/* Node */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass items-center justify-center border-primary/50 shadow-[0_0_15px_rgba(112,0,255,0.5)] z-10">
                  <div className="w-4 h-4 bg-secondary rounded-full" />
                </div>

                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
