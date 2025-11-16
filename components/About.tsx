"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/50">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
            About <span className="text-orange">VyomGarud</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            VyomGarud is at the forefront of unmanned aerial vehicle (UAV) technology, 
            delivering military-grade drone systems engineered for precision, reliability, 
            and advanced autonomous operations. We combine cutting-edge engineering with 
            rigorous quality standards to provide solutions that excel in the most demanding 
            environments. Our mission is to empower defense, security, and critical infrastructure 
            sectors with superior aerial intelligence and operational capabilities.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

