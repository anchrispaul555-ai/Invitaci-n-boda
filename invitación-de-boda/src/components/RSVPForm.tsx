/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle, Utensils, Mail, Phone, Users, UserPlus } from "lucide-react";
import { RSVP, Companion } from "../types";

interface RSVPFormProps {
  onRSVPSubmitted: () => void;
}

export default function RSVPForm(props: RSVPFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState<boolean | null>(null);
  const [guestsCount, setGuestsCount] = useState(1);
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [dietaryRestrictions, setDietaryRestrictions] = useState("Ninguna");
  const [otherDietary, setOtherDietary] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleConfirmedChange = (status: boolean) => {
    setConfirmed(status);
    if (!status) {
      setGuestsCount(1);
      setCompanions([]);
    } else {
      updateCompanionsList(guestsCount);
    }
  };

  const handleGuestsCountChange = (count: number) => {
    setGuestsCount(count);
    updateCompanionsList(count);
  };

  const updateCompanionsList = (count: number) => {
    // If count is 3, we need 2 companions (excluding the main guest)
    const companionsNeeded = Math.max(0, count - 1);
    const newCompanions = [...companions];
    
    if (newCompanions.length < companionsNeeded) {
      // Add placeholders
      while (newCompanions.length < companionsNeeded) {
        newCompanions.push({ name: "", dietary: "Ninguna" });
      }
    } else if (newCompanions.length > companionsNeeded) {
      // Truncate list
      newCompanions.splice(companionsNeeded);
    }
    
    setCompanions(newCompanions);
  };

  const handleCompanionChange = (index: number, field: keyof Companion, value: string) => {
    const updated = [...companions];
    updated[index] = { ...updated[index], [field]: value };
    setCompanions(updated);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Por favor, ingresa tu nombre completo.");
      return;
    }
    if (confirmed === null) {
      setErrorMsg("Por favor, selecciona si asistirás o no.");
      return;
    }

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      const newRSVP: RSVP = {
        id: "rsvp_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        name: name.trim(),
        email: email.trim() || "No proporcionado",
        phone: phone.trim() || "No proporcionado",
        confirmed,
        guestsCount: confirmed ? guestsCount : 0,
        companions: confirmed ? companions.filter(c => c.name.trim() !== "") : [],
        dietaryRestrictions: confirmed ? dietaryRestrictions : "Ninguna",
        otherDietary: confirmed && dietaryRestrictions === "Otro" ? otherDietary.trim() : "",
        customMessage: customMessage.trim(),
        createdAt: new Date().toISOString(),
      };

      try {
        // Fetch current RSVPs from localStorage
        const stored = localStorage.getItem("wedding_rsvps");
        const currentRSVPs = stored ? JSON.parse(stored) : [];
        currentRSVPs.push(newRSVP);
        localStorage.setItem("wedding_rsvps", JSON.stringify(currentRSVPs));

        setIsSubmitting(false);
        setIsSuccess(true);
        props.onRSVPSubmitted();

        // Reset form
        setName("");
        setEmail("");
        setPhone("");
        setConfirmed(null);
        setGuestsCount(1);
        setCompanions([]);
        setDietaryRestrictions("Ninguna");
        setOtherDietary("");
        setCustomMessage("");
      } catch (err) {
        console.error("Local Storage Error:", err);
        setErrorMsg("Hubo un problema al guardar tu confirmación. Inténtalo de nuevo.");
        setIsSubmitting(false);
      }
    }, 1200);
  };

  return (
    <section
      id="rsvp"
      className="py-24 bg-white text-stone-800 px-6 border-b border-stone-200/40 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#E5DCCB]/40 blur-3xl -translate-y-1/2" />
      </div>

      <div className="max-w-3xl mx-auto flex flex-col items-center">
        {/* Title */}
        <div className="text-center mb-12 flex flex-col items-center">
          <span className="text-[#C49E7A] text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            Confirmar Asistencia
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-normal">
            ¿Nos acompañas en nuestro gran día?
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C49E7A] mt-4" />
        </div>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-xl bg-[#FAF9F5] border border-stone-200/60 rounded-3xl p-8 text-center flex flex-col items-center gap-6 shadow-sm"
            >
              <div className="p-4 bg-emerald-50 rounded-full text-emerald-600">
                <CheckCircle className="w-12 h-12" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-stone-900 mb-2">¡Muchas Gracias!</h3>
                <p className="text-stone-600 text-sm md:text-base leading-relaxed font-light">
                  Tu confirmación ha sido guardada de manera segura. Nos hace muy felices compartir este momento tan importante de nuestras vidas contigo.
                </p>
              </div>
              <button
                onClick={() => setIsSuccess(false)}
                className="mt-4 font-semibold text-xs uppercase tracking-wider text-[#C49E7A] hover:text-[#b0875e] hover:underline cursor-pointer"
              >
                Enviar otra confirmación
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="rsvp-form"
              onSubmit={handleSubmit}
              className="w-full max-w-2xl bg-[#FCFBF8] border border-stone-200/50 p-6 md:p-10 rounded-3xl shadow-sm flex flex-col gap-6"
            >
              {/* Field 1: Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="rsvp-name" className="text-xs uppercase tracking-wider text-stone-500 font-semibold flex items-center gap-1.5">
                  Nombre Completo <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    placeholder="Escribe tu nombre y apellido"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-4 py-3 text-sm text-stone-800 outline-none transition-all placeholder:text-stone-400"
                  />
                </div>
              </div>

              {/* Field 2 & 3: Email & Phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="rsvp-email" className="text-xs uppercase tracking-wider text-stone-500 font-semibold flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-stone-400" /> Correo Electrónico
                  </label>
                  <input
                    id="rsvp-email"
                    type="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-4 py-3 text-sm text-stone-800 outline-none transition-all placeholder:text-stone-400"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="rsvp-phone" className="text-xs uppercase tracking-wider text-stone-500 font-semibold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-stone-400" /> WhatsApp / Teléfono
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    placeholder="10 dígitos"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-4 py-3 text-sm text-stone-800 outline-none transition-all placeholder:text-stone-400"
                  />
                </div>
              </div>

              {/* Field 4: Attendance Confirmation Buttons */}
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold">
                  ¿Asistirás al evento? <span className="text-red-500">*</span>
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleConfirmedChange(true)}
                    className={`p-4 rounded-2xl border-2 font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      confirmed === true
                        ? "bg-stone-800 text-white border-stone-800"
                        : "bg-white border-stone-200 hover:border-[#C49E7A] text-stone-700"
                    }`}
                  >
                    <span>🎉 Sí, asistiré</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleConfirmedChange(false)}
                    className={`p-4 rounded-2xl border-2 font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      confirmed === false
                        ? "bg-stone-800 text-white border-stone-800"
                        : "bg-white border-stone-200 hover:border-[#C49E7A] text-stone-700"
                    }`}
                  >
                    <span>😔 No podré asistir</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Sections if confirmed */}
              <AnimatePresence>
                {confirmed === true && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col gap-6 overflow-hidden"
                  >
                    {/* Guest Selector */}
                    <div className="flex flex-col gap-2 pt-2 border-t border-stone-200/50">
                      <label htmlFor="rsvp-guests" className="text-xs uppercase tracking-wider text-stone-500 font-semibold flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-stone-400" /> ¿Cuántos pases confirmas? (Incluyéndote)
                      </label>
                      <select
                        id="rsvp-guests"
                        value={guestsCount}
                        onChange={(e) => handleGuestsCountChange(parseInt(e.target.value))}
                        className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-4 py-3 text-sm text-stone-800 outline-none transition-all"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Pase" : "Pases"}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Companion Names (spawns depending on guestsCount) */}
                    {companions.length > 0 && (
                      <div className="flex flex-col gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-200/60">
                        <p className="text-xs uppercase tracking-wider text-stone-600 font-bold flex items-center gap-1.5">
                          <UserPlus className="w-3.5 h-3.5 text-stone-400" /> Nombres de tus Acompañantes
                        </p>
                        {companions.map((comp, idx) => (
                          <div key={idx} className="grid sm:grid-cols-2 gap-3 items-center">
                            <input
                              type="text"
                              required
                              placeholder={`Nombre de acompañante #${idx + 1}`}
                              value={comp.name}
                              onChange={(e) => handleCompanionChange(idx, "name", e.target.value)}
                              className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-3 py-2 text-sm outline-none transition-all"
                            />
                            <select
                              value={comp.dietary}
                              onChange={(e) => handleCompanionChange(idx, "dietary", e.target.value)}
                              className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-3 py-2 text-sm outline-none transition-all"
                            >
                              <option value="Ninguna">Sin restricción</option>
                              <option value="Vegetariana">Vegetariana</option>
                              <option value="Vegana">Vegana</option>
                              <option value="Sin Gluten">Sin Gluten</option>
                              <option value="Sin Nueces">Sin Alérgenos</option>
                              <option value="Otro">Otro menú especial</option>
                            </select>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Dietary Restrictions (for main guest) */}
                    <div className="flex flex-col gap-2 pt-2 border-t border-stone-200/50">
                      <label htmlFor="rsvp-dietary" className="text-xs uppercase tracking-wider text-stone-500 font-semibold flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-stone-400" /> Tu Menú / Restricciones Alimenticias
                      </label>
                      <select
                        id="rsvp-dietary"
                        value={dietaryRestrictions}
                        onChange={(e) => setDietaryRestrictions(e.target.value)}
                        className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-4 py-3 text-sm text-stone-800 outline-none transition-all"
                      >
                        <option value="Ninguna">Ninguna / Como de todo</option>
                        <option value="Vegetariana">Vegetariana</option>
                        <option value="Vegana">Vegana</option>
                        <option value="Sin Gluten">Sin Gluten / Celíaco</option>
                        <option value="Sin Lactosa">Sin Lactosa</option>
                        <option value="Sin Nueces">Alergia alimentaria grave</option>
                        <option value="Otro">Otro menú especial (especificar abajo)</option>
                      </select>
                    </div>

                    {dietaryRestrictions === "Otro" && (
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="rsvp-dietary-detail" className="text-xs text-stone-500 font-medium">Especifica tus alergias o restricciones:</label>
                        <input
                          id="rsvp-dietary-detail"
                          type="text"
                          required
                          placeholder="Ej. Alergia a los mariscos"
                          value={otherDietary}
                          onChange={(e) => setOtherDietary(e.target.value)}
                          className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                        />
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Congratulations Message Area */}
              <div className="flex flex-col gap-2 pt-2 border-t border-stone-200/50">
                <label htmlFor="rsvp-message" className="text-xs uppercase tracking-wider text-stone-500 font-semibold">
                  {confirmed === false ? "Escríbeles un mensaje de felicitación" : "Mensaje para los novios (Opcional)"}
                </label>
                <textarea
                  id="rsvp-message"
                  rows={4}
                  placeholder={
                    confirmed === false
                      ? "¡Felicidades en su boda! Que su amor dure por siempre..."
                      : "¡Qué emoción compartir su boda! Estamos listos para festejar..."
                  }
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full bg-white border border-stone-200 focus:border-[#C49E7A] rounded-xl px-4 py-3 text-sm text-stone-800 outline-none transition-all placeholder:text-stone-400 resize-none"
                />
              </div>

              {/* Error Box */}
              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-4 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-900 disabled:bg-stone-400 text-stone-100 hover:text-white font-medium text-sm px-6 py-4 rounded-xl cursor-pointer transition-all shadow-sm hover:shadow active:scale-[0.99] disabled:scale-100 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Guardando confirmación...
                  </span>
                ) : (
                  <>
                    <span>Enviar confirmación</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
