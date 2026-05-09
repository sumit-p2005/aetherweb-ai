import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GradientText } from '../ui/GradientText';
import { Button } from '../ui/Button';
import { ExternalLink } from 'lucide-react';

const mockups = [
  { id: 1, src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop', title: 'Data Dashboard' },
  { id: 2, src: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2128&auto=format&fit=crop', title: 'AI Platform' },
  { id: 3, src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop', title: 'Analytics App' },
];

export function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="work" ref={containerRef} className="py-32 relative overflow-hidden bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Featured <br />
              <GradientText>Showcase</GradientText>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 mb-8 text-lg"
            >
              Explore our latest premium projects. We blend modern aesthetics with robust functionality to deliver unparalleled user experiences.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Button variant="outline">
                View All Work <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          </div>

          <div className="lg:w-2/3 relative h-[600px] w-full perspective-1000">
            <div className="absolute inset-0 flex items-center justify-center gap-6">
              
              <motion.div 
                style={{ y: y1 }} 
                className="w-1/3 space-y-6 transform rotate-y-[-15deg] rotate-x-[5deg]"
              >
                <div className="rounded-2xl overflow-hidden glass border-white/20 shadow-2xl hover:neon-shadow transition-shadow duration-500">
                  <img src={mockups[0].src} alt={mockups[0].title} className="w-full h-[300px] object-cover opacity-80 hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>

              <motion.div 
                style={{ y: y2 }} 
                className="w-1/3 space-y-6 z-10 transform scale-110"
              >
                <div className="rounded-2xl overflow-hidden glass border-primary/50 shadow-2xl shadow-primary/20 hover:neon-shadow transition-shadow duration-500">
                  <img src={mockups[1].src} alt={mockups[1].title} className="w-full h-[400px] object-cover opacity-90 hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>

              <motion.div 
                style={{ y: y3 }} 
                className="w-1/3 space-y-6 transform rotate-y-[15deg] rotate-x-[5deg]"
              >
                <div className="rounded-2xl overflow-hidden glass border-white/20 shadow-2xl hover:neon-shadow transition-shadow duration-500">
                  <img src={mockups[2].src} alt={mockups[2].title} className="w-full h-[300px] object-cover opacity-80 hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
