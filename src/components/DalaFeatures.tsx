import React from 'react';
import { motion } from 'framer-motion';
import { 
  Languages, 
  Smartphone, 
  Zap, 
  CreditCard, 
  MessageSquare, 
  Globe 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: <Languages className="size-8 text-orange-500" />,
    title: "Multilingual First",
    description: "Support for Amharic, Swahili, Arabic, Oromo, and many more. Dala understands the nuances of local languages."
  },
  {
    icon: <Smartphone className="size-8 text-orange-500" />,
    title: "Mobile Optimized",
    description: "Built for mobile-first users. Light applications that run smoothly on every device across the continent."
  },
  {
    icon: <Zap className="size-8 text-orange-500" />,
    title: "Natural Language Build",
    description: "Describe what you want to build in plain English or local languages, and watch Dala generate the code for you."
  },
  {
    icon: <CreditCard className="size-8 text-orange-500" />,
    title: "Local Payments",
    description: "Pre-integrated with M-Pesa, TeleBirr, Stripe, and Flutterwave. Go from idea to income instantly."
  },
  {
    icon: <MessageSquare className="size-8 text-orange-500" />,
    title: "Social Integration",
    description: "Seamlessly deploy to WhatsApp, Telegram, or as a standalone PWA to meet users where they are."
  },
  {
    icon: <Globe className="size-8 text-orange-500" />,
    title: "Technical Sovereignty",
    description: "Built by Gebeya Inc. to ensure Africa owns its digital future with locally relevant AI models."
  }
];

export const DalaFeatures: React.FC = () => {
  return (
    <section className="py-24 bg-black px-4 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Built for the <span className="text-orange-500">African Digital Future</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 max-w-2xl mx-auto text-lg"
          >
            Traditional app builders are built for Silicon Valley. Dala Studio is built for Lagos, Nairobi, Addis Ababa, and every corner of the continent.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ translateY: -10 }}
              className="group"
            >
              <Card className="bg-zinc-900 border-zinc-800 h-full transition-colors group-hover:border-orange-500/50">
                <CardContent className="p-8">
                  <div className="mb-6 p-3 rounded-2xl bg-black inline-block group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
