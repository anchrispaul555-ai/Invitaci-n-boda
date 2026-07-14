/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Shirt, Sparkles, Check, HelpCircle } from "lucide-react";
import { WEDDING_CONFIG } from "../config";

export default function DressCode() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (hex: string, index: number) => {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  return (
    <section
      id="codigo-vestimenta"
      className="py-24 bg-white text-stone-800 px-6 border-b border-stone-200/40 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 flex flex-col items-center"
        >
          <span className="text-[#C49E7A] text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            Cómo Vestir
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-normal">
            Código de Vestimenta
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C49E7A] mt-4" />
        </motion.div>

        {/* Content Box */}
        <div className="grid md:grid-cols-12 gap-8 items-center w-full mt-6">
          {/* Dress code textual guide */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 bg-[#FCFBF8] border border-stone-200/50 p-8 rounded-3xl flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-stone-100 rounded-full text-[#C49E7A]">
                <Shirt className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-normal text-stone-900">
                  {WEDDING_CONFIG.dressCode.style}
                </h3>
                <p className="text-xs text-stone-400 font-bold uppercase tracking-wider">Atuendo Recomendado</p>
              </div>
            </div>

            <p className="text-stone-600 text-sm md:text-base leading-relaxed font-light">
              {WEDDING_CONFIG.dressCode.description}
            </p>

            {/* Prohibited Alert */}
            <div className="bg-amber-50/50 border border-amber-200/40 rounded-2xl p-4 flex gap-3 text-amber-950 text-xs md:text-sm">
              <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed font-medium text-stone-600">
                <span className="text-amber-800 font-bold">Importante:</span> {WEDDING_CONFIG.dressCode.prohibitedNote}
              </p>
            </div>
          </motion.div>

          {/* Interactive palette guide */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 flex flex-col items-center gap-6"
          >
            <div className="text-center md:text-left">
              <h4 className="font-serif text-lg font-normal text-stone-900 mb-1 flex items-center justify-center md:justify-start gap-1.5">
                Paleta de Inspiración
              </h4>
              <p className="text-xs text-stone-400 font-medium">
                Sugerencias de colores para coordinar tu vestido o accesorios (haz clic para copiar el color hex):
              </p>
            </div>

            {/* Colors circle layout */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {WEDDING_CONFIG.dressCode.palette.map((color, index) => (
                <div key={index} className="flex flex-col items-center gap-1">
                  <button
                    onClick={() => copyToClipboard(color.hex, index)}
                    style={{ backgroundColor: color.hex }}
                    className="w-14 h-14 rounded-full border-4 border-white shadow-md cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 flex items-center justify-center relative group"
                    title={`Copiar código de color: ${color.hex}`}
                    aria-label={`Copiar color ${color.name}`}
                  >
                    <span className="absolute inset-0 rounded-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px]">
                      {copiedIndex === index ? <Check className="w-5 h-5 text-white" /> : "Copiar"}
                    </span>
                  </button>
                  <span className="text-[10px] md:text-xs font-semibold text-stone-500 mt-1">
                    {color.name}
                  </span>
                </div>
              ))}
            </div>

            {copiedIndex !== null && (
              <p className="text-[10px] text-emerald-600 font-semibold animate-fade-in">
                ¡Código de color copiado al portapapeles!
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
