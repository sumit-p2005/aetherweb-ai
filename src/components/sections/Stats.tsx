import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GlassCard } from '../ui/GlassCard';

const stats = [
  { label: 'Projects Completed', value: 150, suffix: '+' },
  { label: 'Global Clients', value: 50, suffix: '+' },
  { label: 'Client Satisfaction', value: 99, suffix: '%' },
  { label: 'Performance Score', value: 100, suffix: '' },
];

function Counter({ from, to, suffix, inView }: { from: number, to: number, suffix: string, inView: boolean }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let start = from;
      const end = to;
      const duration = 2000;
      const incrementTime = 20;
      const step = Math.ceil((end - start) / (duration / incrementTime));

      const timer = setInterval(() => {
        start += step;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [inView, from, to]);

  return <span className="text-5xl md:text-6xl font-bold text-white tracking-tighter">{count}{suffix}</span>;
}

export function Stats() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <GlassCard className="text-center py-10 hover:border-secondary/50 transition-colors">
                <div className="mb-2">
                  <Counter from={0} to={stat.value} suffix={stat.suffix} inView={inView} />
                </div>
                <div className="text-primary font-medium">{stat.label}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
