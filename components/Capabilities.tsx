"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Target, Eye } from "lucide-react";

const capabilities = [
  {
    icon: Shield,
    title: "Military-Grade Security",
    description: "Advanced encryption and secure communication protocols for mission-critical operations.",
  },
  {
    icon: Zap,
    title: "High-Performance Autonomy",
    description: "AI-powered flight systems with real-time decision-making and obstacle avoidance.",
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Advanced sensor suites and targeting systems for accurate mission execution.",
  },
  {
    icon: Eye,
    title: "Advanced Surveillance",
    description: "Multi-spectral imaging and real-time intelligence gathering capabilities.",
  },
];

export default function Capabilities() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Our <span className="text-orange">Capabilities</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cutting-edge solutions designed for the most demanding operational requirements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-black/40 border border-white/10 rounded-lg p-8 hover:border-orange/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-orange/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange/30 transition-colors">
                  <capability.icon className="w-7 h-7 text-orange" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-orange transition-colors">
                  {capability.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {capability.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

