import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';

export const DalaHero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-black py-20 px-4">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-medium mb-6">
            <Sparkles className="size-4" />
            <span>African Technical Sovereignty</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Dala Studio:<br />
            <span className="text-orange-500">From Idea to Income</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-zinc-400 mb-8 max-w-xl">
            The first AI-powered app builder designed specifically for the African context. 
            Build mobile-first, multilingual apps that integrate with local payments—no code required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white border-none h-14 px-8 text-lg font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(249,115,22,0.3)]">
              Start Building Now
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold text-white border-zinc-800 hover:bg-zinc-900 transition-all hover:scale-105 active:scale-95">
              Watch Demo
            </Button>
          </div>
          
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="size-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-xs font-bold text-white overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" />
                </div>
              ))}
            </div>
            <p className="text-sm text-zinc-500">
              <span className="text-white font-medium">500+ builders</span> already creating in Africa
            </p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-300 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/46c8e35b-56aa-4129-a142-70af630efab3/dala-hero-image-7d980c67-1783592341517.webp" 
              alt="Dala Studio AI Builder" 
              className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
            />
            {/* Overlay UI elements */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-orange-500 flex items-center justify-center text-white">
                  <Sparkles className="size-6" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">AI Builder Active</p>
                  <p className="text-zinc-400 text-xs">Processing prompt in Amharic...</p>
                </div>
              </div>
              <div className="px-3 py-1 rounded bg-green-500/20 text-green-500 text-[10px] font-bold uppercase tracking-wider">
                Live
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
