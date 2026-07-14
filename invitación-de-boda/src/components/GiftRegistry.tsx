/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Gift, Copy, Check, CreditCard, User, ExternalLink, Landmark } from "lucide-react";
import { WEDDING_CONFIG } from "../config";

export default function GiftRegistry() {
  const [copiedClabeIndex, setCopiedClabeIndex] = useState<number | null>(null);

  const copyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedClabeIndex(index);
      setTimeout(() => setCopiedClabeIndex(null), 2500);
    });
  };

  return (
    <section
      id="mesa-regalos"
      className="py-24 bg-[#FCFBF8] text-stone-800 px-6 border-b border-stone-200/40 relative overflow-hidden"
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
            Obsequios
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-normal">
            Mesa de Regalos
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C49E7A] mt-4" />
        </motion.div>

        {/* Introduction */}
        <p className="max-w-2xl text-center text-stone-600 font-light text-sm md:text-base leading-relaxed mb-12">
          {WEDDING_CONFIG.giftRegistry.message}
        </p>

        <div className="grid md:grid-cols-2 gap-8 w-full">
          {/* Department Stores Registries */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white border border-stone-200/50 p-8 rounded-3xl flex flex-col justify-between"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-stone-100 rounded-full text-[#C49E7A]">
                  <Gift className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-normal text-stone-900">Mesa de Regalos</h3>
                  <p className="text-xs text-stone-400 font-bold uppercase tracking-wider">Tiendas Departamentales</p>
                </div>
              </div>

              <p className="text-stone-500 text-sm leading-relaxed font-light">
                Puedes buscar nuestras mesas de regalos directamente en las siguientes plataformas utilizando nuestros nombres o haciendo clic en los accesos directos:
              </p>

              <div className="flex flex-col gap-3 mt-2">
                <a
                  href={WEDDING_CONFIG.giftRegistry.liverpoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-pink-50/30 hover:bg-pink-50/70 border border-pink-100 text-pink-900 transition-colors font-medium text-sm group"
                >
                  <span className="flex items-center gap-2">
                    🛍️ Liverpool
                  </span>
                  <span className="flex items-center gap-1 text-xs text-pink-700 font-semibold group-hover:underline">
                    Ver mesa <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href={WEDDING_CONFIG.giftRegistry.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-amber-50/20 hover:bg-amber-50/50 border border-amber-100 text-amber-950 transition-colors font-medium text-sm group"
                >
                  <span className="flex items-center gap-2">
                    📦 Amazon México
                  </span>
                  <span className="flex items-center gap-1 text-xs text-amber-800 font-semibold group-hover:underline">
                    Ver mesa <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>

            <p className="text-[11px] text-stone-400 font-medium italic mt-8 border-t border-stone-100 pt-4">
              *Nota: Los números de evento estarán disponibles al buscar en cajas o en los sitios web oficiales con los nombres de los novios.
            </p>
          </motion.div>

          {/* Direct Bank Accounts */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white border border-stone-200/50 p-8 rounded-3xl flex flex-col justify-between"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#FAF7F1] rounded-full text-amber-800">
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-normal text-stone-900">Transferencia Bancaria</h3>
                  <p className="text-xs text-stone-400 font-bold uppercase tracking-wider">Aportaciones Colectivas</p>
                </div>
              </div>

              <p className="text-stone-500 text-sm leading-relaxed font-light">
                Si prefieres obsequiarnos una aportación económica en efectivo para nuestra luna de miel, te compartimos nuestras cuentas bancarias:
              </p>

              <div className="flex flex-col gap-4 mt-1">
                {WEDDING_CONFIG.giftRegistry.accounts.map((account, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-stone-50 border border-stone-200/60 relative flex flex-col gap-2 shadow-sm hover:border-stone-300 transition-colors"
                  >
                    <div className="flex items-center justify-between border-b border-stone-200/40 pb-2 mb-1">
                      <span className="font-serif text-sm font-semibold text-stone-800">
                        {account.bankName}
                      </span>
                      <span className="text-[10px] bg-stone-200/60 text-stone-600 font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                        {account.currency}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1 text-xs text-stone-600">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-stone-400" />
                        <span className="font-medium text-stone-700">{account.holderName}</span>
                      </div>

                      {account.cardNumber && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <CreditCard className="w-3.5 h-3.5 text-stone-400" />
                            <span>Tarjeta: <span className="font-mono text-stone-700 font-medium">{account.cardNumber}</span></span>
                          </div>
                          <button
                            onClick={() => copyText(account.cardNumber!, 100 + index)}
                            className="text-stone-400 hover:text-[#C49E7A] p-1 rounded-md hover:bg-stone-200/50 cursor-pointer transition-all"
                            title="Copiar Tarjeta"
                          >
                            {copiedClabeIndex === 100 + index ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Landmark className="w-3.5 h-3.5 text-stone-400" />
                          <span>CLABE: <span className="font-mono text-stone-700 font-semibold">{account.clabe}</span></span>
                        </div>
                        <button
                          onClick={() => copyText(account.clabe, index)}
                          className="text-stone-400 hover:text-[#C49E7A] p-1 rounded-md hover:bg-stone-200/50 cursor-pointer transition-all"
                          title="Copiar CLABE"
                        >
                          {copiedClabeIndex === index ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {copiedClabeIndex !== null && (
              <p className="text-[10px] text-emerald-600 font-semibold mt-4 text-center animate-pulse">
                ¡Dato bancario copiado con éxito!
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
