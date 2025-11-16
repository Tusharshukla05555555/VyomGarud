"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Certified for military and defense applications with rigorous quality assurance",
  "Advanced AI autonomy with real-time adaptive decision-making capabilities",
  "Proven reliability in extreme conditions with 99.9% operational uptime",
];

export default function Highlights() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Why <span className="text-orange">VyomGarud</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex items-start gap-4 p-6 bg-charcoal/50 border border-white/10 rounded-lg hover:border-orange/30 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-orange/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-orange" />
              </div>
              <p className="text-lg text-gray-300 flex-1 pt-1">{highlight}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

