/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MapPin, Clock, Calendar, ExternalLink, Compass } from "lucide-react";
import { WEDDING_CONFIG } from "../config";

export default function EventDetails() {
  const events = [
    {
      type: "ceremony",
      title: WEDDING_CONFIG.ceremony.title,
      time: WEDDING_CONFIG.ceremony.time,
      venue: WEDDING_CONFIG.ceremony.venue,
      address: WEDDING_CONFIG.ceremony.address,
      mapUrl: WEDDING_CONFIG.ceremony.mapUrl,
      iconColor: "text-[#C49E7A]",
      bgColor: "bg-white",
    },
    {
      type: "reception",
      title: WEDDING_CONFIG.reception.title,
      time: WEDDING_CONFIG.reception.time,
      venue: WEDDING_CONFIG.reception.venue,
      address: WEDDING_CONFIG.reception.address,
      mapUrl: WEDDING_CONFIG.reception.mapUrl,
      iconColor: "text-amber-800",
      bgColor: "bg-[#FAF7F1]",
    },
  ];

  return (
    <section
      id="detalles"
      className="py-24 bg-[#FAF9F5] text-stone-800 px-6 border-b border-stone-200/40 relative overflow-hidden"
    >
      {/* Absolute decorative design elements */}
      <div className="absolute top-0 right-0 w-64 h-64 border-r-2 border-t-2 border-[#E2DCD0]/30 -translate-y-12 translate-x-12 pointer-events-none rounded-tr-[40px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 border-l-2 border-b-2 border-[#E2DCD0]/30 translate-y-12 -translate-x-12 pointer-events-none rounded-bl-[40px]" />

      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <span className="text-[#C49E7A] text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            Dónde & Cuándo
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-normal">
            Detalles de la Celebración
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C49E7A] mt-4" />
        </motion.div>

        {/* Two-Column Event Cards */}
        <div className="grid md:grid-cols-2 gap-8 w-full">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`${event.bgColor} border border-stone-200/70 p-8 md:p-10 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between`}
            >
              <div className="flex flex-col gap-6">
                {/* Event Type / Monogram */}
                <div className="flex items-center justify-between">
                  <span className="uppercase tracking-[0.2em] text-[11px] font-bold text-stone-400">
                    {event.type === "ceremony" ? "La Ceremonia" : "La Fiesta"}
                  </span>
                  <div className={`p-3 rounded-full ${event.type === "ceremony" ? "bg-stone-100" : "bg-[#F3EDE2]"} ${event.iconColor}`}>
                    {event.type === "ceremony" ? (
                      <Compass className="w-5 h-5" />
                    ) : (
                      <MapPin className="w-5 h-5" />
                    )}
                  </div>
                </div>

                {/* Event Title */}
                <div>
                  <h3 className="font-serif text-2xl font-normal text-stone-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-[#C49E7A] text-sm font-semibold tracking-wide flex items-center gap-1.5 mt-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {WEDDING_CONFIG.displayDate}
                  </p>
                </div>

                {/* Time & Venue */}
                <div className="flex flex-col gap-3 pt-4 border-t border-stone-200/50">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#C49E7A] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-stone-400 uppercase font-bold tracking-wider">Hora</p>
                      <p className="text-stone-700 text-sm font-medium">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C49E7A] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-stone-400 uppercase font-bold tracking-wider">Recinto</p>
                      <p className="text-stone-800 text-sm font-semibold">{event.venue}</p>
                    </div>
                  </div>
                </div>

                {/* Full Address */}
                <div className="bg-stone-50/50 rounded-xl p-4 border border-stone-100 text-stone-600 text-sm mt-2 leading-relaxed">
                  {event.address}
                </div>
              </div>

              {/* Maps Button */}
              <div className="mt-8 pt-4">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-900 text-stone-100 hover:text-white font-medium text-sm px-6 py-3.5 rounded-xl transition-all shadow-sm hover:shadow active:scale-[0.98]"
                >
                  <span>Ver ubicación en Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
