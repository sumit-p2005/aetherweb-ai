import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { GradientText } from '../ui/GradientText';
import { BrainCircuit, LayoutDashboard, ShoppingCart, MessageSquare, Briefcase, Settings, PenTool, ChevronRight } from 'lucide-react';

const services = [
  {
    title: 'AI Websites',
    description: 'Next-gen websites with built-in AI capabilities and stunning 3D interfaces.',
    icon: BrainCircuit,
  },
  {
    title: 'Business Dashboards',
    description: 'Custom internal tools and dashboards to visualize your data efficiently.',
    icon: LayoutDashboard,
  },
  {
    title: 'E-Commerce',
    description: 'High-conversion online stores with modern aesthetics and seamless checkout.',
    icon: ShoppingCart,
  },
  {
    title: 'AI Chatbots',
    description: 'Intelligent conversational agents to handle customer support 24/7.',
    icon: MessageSquare,
  },
  {
    title: 'Portfolio Websites',
    description: 'Premium personal brands and portfolios for creatives and agencies.',
    icon: Briefcase,
  },
  {
    title: 'Automation Systems',
    description: 'Streamline your workflows with custom API integrations and automation.',
    icon: Settings,
  },
  {
    title: 'SaaS UI Design',
    description: 'Beautiful, intuitive user interfaces for modern software products.',
    icon: PenTool,
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our <GradientText>Expertise</GradientText>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            We deliver end-to-end digital solutions that combine stunning aesthetics with powerful AI technology.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={index === 0 ? "md:col-span-2 lg:col-span-2" : ""}
            >
              <GlassCard className="h-full flex flex-col items-start p-8 group hover:border-primary/50 transition-colors duration-500">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:bg-primary/20 group-hover:text-primary text-gray-400">
                  <service.icon size={28} />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-gray-400 mb-8 flex-grow">{service.description}</p>
                
                <a href="#" className="inline-flex items-center text-sm font-semibold text-white/50 group-hover:text-secondary transition-colors mt-auto">
                  Learn more <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
