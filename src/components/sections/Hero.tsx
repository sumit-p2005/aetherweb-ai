import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Button } from '../ui/Button';
import { GradientText } from '../ui/GradientText';
import { AIGlobe } from '../canvas/AIGlobe';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SplineScene } from '../canvas/SplineScene';

export function Hero() {
  const handleSplineLoad = (app: any) => {
    const objs = app.getAllObjects();
    objs.forEach((obj: any) => {
      const name = obj.name?.toLowerCase() || '';
      if (name.includes('button') || name.includes('touch') || name.includes('get in') || name.includes('cta')) {
        obj.visible = false;
        if (obj.position) {
          obj.position.y = -9999;
        }
      }
    });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <AIGlobe />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Spline 3D Elements (Left & Right) */}
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-[400px] h-[600px] opacity-90 z-0 hidden lg:block pointer-events-auto [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]">
        <SplineScene scene="https://prod.spline.design/nZ5cM67FEuogENrU/scene.splinecode" onLoad={handleSplineLoad} />
      </div>
      
      <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-[400px] h-[600px] opacity-90 z-0 hidden lg:block pointer-events-auto [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]">
        <SplineScene scene="https://prod.spline.design/nZ5cM67FEuogENrU/scene.splinecode" onLoad={handleSplineLoad} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center mt-32 md:mt-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-primary/30"
          >
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-gray-200">Next-Gen Digital Experiences</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight">
            We Build AI-Powered Websites That Feel Like <br className="hidden md:block" />
            <GradientText>The Future</GradientText>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            3D websites, automation, AI integrations, dashboards, and premium digital experiences designed to elevate your brand.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="primary" className="w-full sm:w-auto">
              Book Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              View Projects
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest mb-2">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}
