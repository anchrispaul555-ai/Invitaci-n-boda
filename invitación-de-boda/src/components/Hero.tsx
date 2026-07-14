/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, Calendar, ChevronDown, Clock } from "lucide-react";
import { WEDDING_CONFIG } from "../config";

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    eventPassed: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date(WEDDING_CONFIG.weddingDate).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, eventPassed: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, eventPassed: false });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  const scrollToNext = () => {
    const element = document.getElementById("nuestra-historia");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const timerItems = [
    { label: "Días", value: timeLeft.days },
    { label: "Horas", value: timeLeft.hours },
    { label: "Minutos", value: timeLeft.minutes },
    { label: "Segundos", value: timeLeft.seconds },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center bg-radial from-[#FAF9F5] to-[#EFEAE2] text-stone-800 px-4 py-16 text-center overflow-hidden"
    >
      {/* Background soft artistic overlay */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#E5DCCB] blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#DFD6C3] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6">
        {/* Decorative monogram / top icon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="flex items-center gap-2 text-stone-400"
        >
          <span className="h-[1px] w-12 bg-stone-300"></span>
          <Heart className="w-5 h-5 text-[#C49E7A] fill-[#C49E7A]/10 animate-pulse" />
          <span className="h-[1px] w-12 bg-stone-300"></span>
        </motion.div>

        {/* Invitation tag */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="uppercase tracking-[0.25em] text-xs font-semibold text-stone-500"
        >
          Estás Invitado a Nuestra Boda
        </motion.p>

        {/* Names of the couple */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal text-stone-900 tracking-tight leading-none mt-2"
        >
          {WEDDING_CONFIG.brideName}
          <span className="block md:inline text-[#C49E7A] font-serif font-light md:mx-4 my-2 md:my-0">
            &
          </span>
          {WEDDING_CONFIG.groomName}
        </motion.h1>

        {/* Phrase / Quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="max-w-2xl text-stone-600 font-serif italic text-sm md:text-base mt-4 px-6 border-l-2 border-[#C49E7A]/40 line-clamp-3 leading-relaxed"
        >
          {WEDDING_CONFIG.phrase}
        </motion.blockquote>

        {/* Date and Place Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col items-center gap-1 mt-6 text-stone-700 bg-white/60 backdrop-blur-md px-6 py-4 rounded-2xl shadow-sm border border-stone-200/50"
        >
          <div className="flex items-center gap-2 font-medium tracking-wide text-sm md:text-base">
            <Calendar className="w-4 h-4 text-[#C49E7A]" />
            <span>{WEDDING_CONFIG.displayDate}</span>
          </div>
          <p className="text-xs tracking-wider uppercase text-stone-400 mt-1 font-semibold">
            {WEDDING_CONFIG.reception.venue} • {WEDDING_CONFIG.displayTime}
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1.2 }}
          className="w-full max-w-lg mt-8"
        >
          {timeLeft.eventPassed ? (
            <div className="bg-[#FAF8F5]/80 backdrop-blur-md rounded-2xl py-6 px-4 border border-[#E2DCD0] shadow-sm">
              <p className="font-serif italic text-xl md:text-2xl text-[#C49E7A] flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 fill-current text-[#C49E7A]" />
                ¡Hoy comienza nuestra gran aventura juntos!
                <Heart className="w-5 h-5 fill-current text-[#C49E7A]" />
              </p>
            </div>
          ) : (
            <div>
              <p className="text-stone-400 uppercase tracking-widest text-[11px] font-semibold mb-3 flex items-center justify-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C49E7A]" />
                Faltan para el gran día:
              </p>
              <div className="grid grid-cols-4 gap-3 md:gap-4">
                {timerItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm border border-stone-200/50 p-3 md:p-4 rounded-xl md:rounded-2xl shadow-sm transition-transform hover:scale-[1.02]"
                  >
                    <span className="font-serif text-2xl md:text-4xl text-stone-800 font-semibold leading-none">
                      {String(item.value).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] md:text-xs font-semibold tracking-wider text-stone-400 uppercase mt-1.5">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Scroll down button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, delay: 1.5 }}
          onClick={scrollToNext}
          className="absolute bottom-8 cursor-pointer flex flex-col items-center gap-1 group"
          aria-label="Ver detalles"
        >
          <span className="text-[10px] tracking-widest text-stone-400 group-hover:text-stone-600 transition-colors">
            NUESTRA HISTORIA
          </span>
          <ChevronDown className="w-4 h-4 text-stone-400 group-hover:text-[#C49E7A] transition-colors" />
        </motion.button>
      </div>
    </section>
  );
}
