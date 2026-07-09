import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly is Dala Studio?",
    answer: "Dala Studio is an AI-powered 'vibe coding' platform designed for the African context. It allows users to build functional applications by simply describing their ideas in natural language, including local African languages."
  },
  {
    question: "Do I need technical skills to use Dala?",
    answer: "No. Dala is built for entrepreneurs, creative minds, and business owners. If you can send a message on WhatsApp, you can build an app with Dala."
  },
  {
    question: "Which African languages are supported?",
    answer: "We currently support Amharic, Swahili, Arabic, Oromo, Zulu, and English. We are continuously expanding our models to include more regional dialects and languages."
  },
  {
    question: "How does the 'Idea to Income' process work?",
    answer: "Dala integrates local payment gateways (like M-Pesa, TeleBirr, and Stripe) directly into your apps. This means you can launch a product and start receiving payments from day one."
  },
  {
    question: "Can I deploy my apps to social platforms?",
    answer: "Yes! Dala apps can be deployed as PWAs, or integrated directly into WhatsApp and Telegram as bots or mini-apps, meeting your users where they already spend their time."
  }
];

export const DalaFAQ: React.FC = () => {
  return (
    <section className="py-24 bg-black px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Frequently Asked <span className="text-orange-500">Questions</span>
          </h2>
          <p className="text-zinc-500">
            Everything you need to know about starting your journey with Dala Gebeya.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-zinc-800">
                <AccordionTrigger className="text-white hover:text-orange-500 text-left text-lg py-6 decoration-transparent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
