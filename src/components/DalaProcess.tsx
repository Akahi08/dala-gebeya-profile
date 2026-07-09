import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Cpu, Rocket, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare className="size-6" />,
    title: "Describe",
    description: "Tell Dala what you want to build in your preferred language. No technical jargon needed.",
    color: "bg-blue-500"
  },
  {
    icon: <Cpu className="size-6" />,
    title: "Generate",
    description: "Our African-trained AI models generate the structure, logic, and interface of your app instantly.",
    color: "bg-orange-500"
  },
  {
    icon: <Rocket className="size-6" />,
    title: "Deploy",
    description: "Launch your app to the web, WhatsApp, or Telegram with a single click.",
    color: "bg-green-500"
  },
  {
    icon: <CheckCircle2 className="size-6" />,
    title: "Monetize",
    description: "Accept local payments immediately and turn your idea into a sustainable business.",
    color: "bg-purple-500"
  }
];

export const DalaProcess: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6">How Dala Studio <span className="text-orange-500">Works</span></h2>
          <p className="text-zinc-400 max-w-xl mx-auto">From concept to marketplace in minutes. The streamlined path for the next million African builders.</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-zinc-800 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className={`size-16 rounded-2xl ${step.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed px-4">{step.description}</p>
                
                {/* Step Number */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-6xl font-black text-white/5 pointer-events-none">
                  0{index + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
