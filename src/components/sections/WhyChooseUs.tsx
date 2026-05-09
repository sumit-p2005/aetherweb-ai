import { motion } from 'framer-motion';
import { GradientText } from '../ui/GradientText';
import { GlassCard } from '../ui/GlassCard';
import { Zap, Bot, Paintbrush, Search, Smartphone, Layers } from 'lucide-react';

const reasons = [
  { icon: Zap, title: 'Fast Delivery', desc: 'Rapid prototyping and agile development cycles.' },
  { icon: Bot, title: 'AI Automation', desc: 'Integrate the latest LLMs and AI tools natively.' },
  { icon: Paintbrush, title: 'Premium UI/UX', desc: 'Award-winning designs that captivate users.' },
  { icon: Search, title: 'SEO Ready', desc: 'Built-in best practices for maximum visibility.' },
  { icon: Smartphone, title: 'Mobile Optimized', desc: 'Flawless responsive design on all devices.' },
  { icon: Layers, title: 'Scalable Architecture', desc: 'Future-proof tech stack ready for growth.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function WhyChooseUs() {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Why Choose <GradientText>AetherWeb</GradientText>
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason, i) => (
            <motion.div key={i} variants={itemVariants}>
              <GlassCard className="flex items-start gap-4 p-6 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all shrink-0">
                  <reason.icon size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{reason.title}</h3>
                  <p className="text-gray-400 text-sm">{reason.desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
