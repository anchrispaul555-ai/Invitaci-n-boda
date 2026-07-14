/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Heart, Stars, CalendarCheck } from "lucide-react";
import { WEDDING_CONFIG } from "../config";

export default function OurStory() {
  const storyIcons = [Heart, Stars, CalendarCheck];

  return (
    <section
      id="nuestra-historia"
      className="py-24 bg-[#FCFBF8] text-stone-800 px-6 overflow-hidden border-b border-stone-200/40"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <span className="text-[#C49E7A] text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            Nuestra Historia
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-normal">
            El camino hacia el «Sí, acepto»
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C49E7A] mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative w-full">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-[#E2DCD0] transform md:-translate-x-1/2" />

          {WEDDING_CONFIG.story.map((item, index) => {
            const IconComponent = storyIcons[index % storyIcons.length];
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-stretch mb-12 md:mb-16 last:mb-0 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Node / Icon */}
                <div className="absolute left-4 md:left-1/2 top-4 w-9 h-9 rounded-full bg-[#FAF9F5] border-2 border-[#C49E7A] flex items-center justify-center transform -translate-x-1/2 z-10 shadow-sm">
                  <IconComponent className="w-4 h-4 text-[#C49E7A] fill-current fill-[#C49E7A]/10" />
                </div>

                {/* Left/Right content blocker to maintain grid balance */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8" />

                {/* Card content */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 mt-1 md:mt-0">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, type: "spring", damping: 15 }}
                    className="bg-white border border-stone-200/60 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif italic text-[#C49E7A] text-lg font-medium">
                        {item.year}
                      </span>
                      <h3 className="font-serif text-lg font-normal text-stone-900">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-stone-600 text-sm md:text-base leading-relaxed font-light">
                      {item.description}
                    </p>

                    {/* Elegant Image Placeholder */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-stone-100 border border-stone-200/50 flex items-center justify-center group">
                      <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent transition-colors z-10" />
                      <div className="text-center p-4 z-20">
                        <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold group-hover:text-stone-600 transition-colors">
                          📷 Tu Foto Aquí
                        </p>
                        <p className="text-[10px] text-stone-400/80 mt-1 font-normal group-hover:text-stone-500 transition-colors">
                          (Sube tu imagen a /assets/ y reemplaza la ruta en OurStory.tsx)
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing timeline note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mt-16 text-center"
        >
          <p className="font-serif italic text-[#C49E7A] text-lg md:text-xl font-normal">
            Y el siguiente capítulo emocionante comienza contigo a nuestro lado...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
