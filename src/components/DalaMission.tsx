import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Rocket, Users, Award } from 'lucide-react';

export const DalaMission: React.FC = () => {
  return (
    <section className="py-24 bg-black px-4 border-t border-zinc-900">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              The <span className="text-orange-500">Gebeya</span> Story
            </h2>
            
            <p className="text-lg text-zinc-400 leading-relaxed">
              Gebeya Inc. started with a vision: to unlock Africa's technical potential. 
              As a leading talent marketplace, we've connected thousands of skilled professionals 
              with global opportunities.
            </p>
            
            <p className="text-lg text-zinc-400 leading-relaxed font-semibold text-white">
              Now, we are evolving. 
            </p>
            
            <p className="text-lg text-zinc-400 leading-relaxed">
              With Dala Studio, we are moving from connecting talent to <span className="text-orange-500 italic">amplifying talent through AI</span>. 
              We believe every African entrepreneur should have the tools to build, deploy, and monetize their ideas without technical barriers.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div className="flex flex-col gap-2">
                <span className="text-3xl font-bold text-orange-500">10k+</span>
                <span className="text-sm text-zinc-500 uppercase tracking-wider">Talent Network</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-3xl font-bold text-orange-500">30+</span>
                <span className="text-sm text-zinc-500 uppercase tracking-wider">African Countries</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-orange-500/10 blur-2xl rounded-3xl" />
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-zinc-800">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/46c8e35b-56aa-4129-a142-70af630efab3/idea-to-income-journey-5b273e46-1783592342426.webp" 
                alt="Idea to Income Journey" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 space-y-4">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-black/80 backdrop-blur border border-white/10">
                  <div className="size-10 rounded-full bg-orange-500 flex items-center justify-center text-white shrink-0">
                    <Rocket className="size-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Vibe Coding for Africa</p>
                    <p className="text-zinc-500 text-xs text-balance">The next generation of African entrepreneurship starts here.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
