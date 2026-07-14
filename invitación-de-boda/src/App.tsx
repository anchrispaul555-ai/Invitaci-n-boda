/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, MouseEvent, CSSProperties } from "react";

const DESTINO = "https://anchrispaul555.wixstudio.com/bodasilvyychris";

// Import user-provided base assets
import couplePhoto from "./assets/fondo.jpg";
import envelopeSeal from "./assets/invitacion.png";
import monogramLogo from "./assets/logo.png";

// Dynamic font scaling helper for the guest name to ensure it never overflows or cuts off
const getFontSizeForName = (name: string) => {
  const len = name.length;
  if (len <= 12) return "clamp(1.5rem, 5.2vw, 2.1rem)";
  if (len <= 18) return "clamp(1.2rem, 4.5vw, 1.7rem)";
  if (len <= 26) return "clamp(1.0rem, 3.8vw, 1.4rem)";
  return "clamp(0.85rem, 3.2vw, 1.1rem)";
};

export default function App() {
  const [nombre, setNombre] = useState("Familia Ramos Endara");
  const [lugares, setLugares] = useState(2);
  const [abierto, setAbierto] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [envelopeStyle, setEnvelopeStyle] = useState<CSSProperties>({});
  
  // Splash Screen stages
  const [splashActive, setSplashActive] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const [outroActive, setOutroActive] = useState(false);

  // Initialize and synchronize parameters from the URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nameParam = params.get("nombre") || params.get("name");
    const placesParam = params.get("lugares") || params.get("guests");

    if (nameParam && nameParam.trim() !== "") {
      setNombre(nameParam.trim());
    }
    if (placesParam) {
      const parsed = parseInt(placesParam, 10);
      if (!isNaN(parsed) && parsed > 0) {
        setLugares(parsed);
      }
    }

    // Handlers for Splash Screen fading
    const fadeTimer = setTimeout(() => {
      setSplashFading(true);
    }, 2200);

    const activeTimer = setTimeout(() => {
      setSplashActive(false);
    }, 3200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(activeTimer);
    };
  }, []);

  /* ANIMACIÓN Y REDIRECCIÓN DEL SOBRE */
  const handleOpenEnvelope = () => {
    if (abierto) return;
    setAbierto(true);

    // Efecto levantar y brillo inicial (translateY y escala)
    setEnvelopeStyle({
      transition: "all 0.9s ease",
      transform: "translateY(-35px) scale(1.08)",
      filter: "drop-shadow(0 0 30px rgba(255,255,255,0.65))",
    });

    // Vibración háptica en dispositivos que lo soporten
    if (navigator.vibrate) {
      navigator.vibrate(25);
    }

    // Efecto de asentamiento del sobre
    setTimeout(() => {
      setEnvelopeStyle({
        transition: "all 0.9s ease",
        transform: "translateY(-15px) scale(0.98)",
        filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.5))",
      });
    }, 350);

    // Desvanecimiento suave (fade out) y activación del splash final
    setTimeout(() => {
      setIsFadingOut(true);
      setOutroActive(true);
    }, 900);

    // Redirección con parámetros a Wix Studio
    setTimeout(() => {
      const updatedDestino = `${DESTINO}?nombre=${encodeURIComponent(nombre)}&lugares=${lugares}&name=${encodeURIComponent(nombre)}&guests=${lugares}`;
      window.location.href = updatedDestino;
    }, 2400);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden overflow-y-auto bg-black text-white font-sans select-none">
      
      {/* =========================
          SPLASH SCREEN
         ========================= */}
      {splashActive && (
        <div
          id="splash"
          className={`fixed inset-0 bg-black flex justify-center items-center z-[9999] transition-opacity duration-1000 ${
            splashFading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <img
            src={monogramLogo}
            className="w-[180px] md:w-[220px] animate-splash-logo"
            alt="Logo Monograma CS"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {/* =========================
          OUTRO SPLASH SCREEN
         ========================= */}
      <div
        id="outro-splash"
        className={`fixed inset-0 bg-black flex justify-center items-center z-[9999] transition-opacity duration-1000 ${
          outroActive ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <img
          src={monogramLogo}
          className={`w-[180px] md:w-[220px] ${outroActive ? "animate-splash-logo" : ""}`}
          alt="Logo Monograma CS"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* =========================
          FONDO Y OVERLAY
         ========================= */}
      <div
        className="fixed inset-0 bg-cover bg-center animate-bg-zoom"
        style={{ backgroundImage: `url(${couplePhoto})` }}
      />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.20),rgba(0,0,0,0.70))] backdrop-blur-[3px]" />

      {/* =========================
          LANDING CONTENT
         ========================= */}
      <div
        className={`transition-opacity duration-800 ${
          isFadingOut ? "opacity-0" : "opacity-100"
        }`}
      >
        <main
          id="landing"
          className="relative z-10 w-full max-w-[500px] md:max-w-[520px] mx-auto min-h-[100dvh] flex flex-col justify-between py-[3.5vh] md:py-[5vh] px-[35px] md:px-[40px] text-center"
        >
          
          {/* Hero Section */}
          <section className="hero relative animate-fade-up w-full flex flex-col items-center justify-center text-center" style={{ animationDelay: "0.3s", paddingLeft: "0px" }}>
            <p className="relative z-10 font-serif text-[clamp(10px,2.5vw,13px)] tracking-[3px] text-[#E8C768] uppercase mb-4 text-center w-full whitespace-nowrap overflow-hidden" style={{ marginTop: "15px", marginBottom: "3px", fontWeight: "bold", lineHeight: "25px" }}>
              Invitación Boda Eclesiástica
            </p>
            <h1 className="relative z-10 font-cursive font-normal text-white leading-[0.95] mt-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] text-center w-full whitespace-nowrap overflow-hidden" style={{ fontSize: "46.272px", height: "57.2062px", marginTop: "0px", paddingTop: "10px", paddingBottom: "10px", marginBottom: "10px" }}>
              Chris & Silvy
            </h1>
          </section>

          {/* Fecha Section */}
          <section className="date-section animate-fade-up flex justify-center mt-[2vh] md:mt-[3vh]" style={{ animationDelay: "0.6s" }}>
            <div className="flex items-center justify-center gap-1 w-full max-w-[340px]" style={{ height: "65px" }}>
              
              {/* SÁBADO */}
              <div className="flex-1 flex justify-end pr-1.5">
                <span className="tracking-[4px] font-medium text-white uppercase text-[13px] md:text-[15px] whitespace-nowrap" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
                  SÁBADO
                </span>
              </div>

              {/* CENTER GROUP WITH LINES */}
              <div className="flex items-center justify-center gap-2 md:gap-3">
                {/* Vertical line left */}
                <div className="h-[40px] w-[1px] bg-white/30" />

                {/* CENTER DATE */}
                <div className="flex flex-col items-center min-w-[100px] md:min-w-[120px]">
                  <p className="tracking-[4px] text-[13px] md:text-[15px] text-[#E8C768] font-semibold uppercase leading-none whitespace-nowrap" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
                    OCTUBRE
                  </p>
                  <h2 className="text-[68px] md:text-[84px] font-semibold leading-none text-[#E8C768] my-[-4px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] whitespace-nowrap" style={{ fontFamily: "system-ui" }}>
                    10
                  </h2>
                  <p className="tracking-[4px] text-[20px] text-[#E8C768] font-semibold uppercase leading-none whitespace-nowrap" style={{ fontFamily: "'Times New Roman', Times, serif", marginTop: "5px" }}>
                    2026
                  </p>
                </div>

                {/* Vertical line right */}
                <div className="h-[40px] w-[1px] bg-white/30" />
              </div>

              {/* 15H30 */}
              <div className="flex-1 flex justify-start pl-1.5">
                <span className="tracking-[4px] font-bold text-white uppercase text-[20px] whitespace-nowrap" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
                  15H30
                </span>
              </div>

            </div>
          </section>

          {/* Sobre Section */}
          <section className="envelope-section animate-fade-up mt-[2.5vh] md:mt-[3.5vh] flex justify-center" style={{ animationDelay: "0.9s" }}>
            <div
              id="envelope"
              onClick={handleOpenEnvelope}
              style={envelopeStyle}
              className="relative w-[82vw] max-w-[420px] md:max-w-[470px] cursor-pointer transition-all duration-[0.45s] hover:scale-[1.02] active:scale-[0.98] animate-float-envelope envelope-tap"
            >
              {/* Destello Dorado Glow - Matched with Reference Image Halo */}
              {/* Backglow layer 1: Concentrated soft golden glow */}
              <div className="absolute inset-[-5%] rounded-[30px] bg-[#E8C768]/25 blur-[20px] animate-glow-pulse z-0 pointer-events-none" />
              {/* Backglow layer 2: Broad delicate halo */}
              <div className="absolute inset-[-15%] rounded-full bg-[radial-gradient(rgba(232,199,104,0.45),rgba(232,199,104,0.15),transparent_75%)] blur-[35px] animate-glow-pulse z-0 pointer-events-none" style={{ animationDelay: "0.5s" }} />

              {/* Imagen del sobre */}
              <img
                src={envelopeSeal}
                className="relative z-[2] w-full block select-none pointer-events-none drop-shadow-[0_25px_35px_rgba(0,0,0,0.45)]"
                alt="Invitación"
                referrerPolicy="no-referrer"
              />

              {/* Brillo dinámico en el sobre */}
              <div className="absolute inset-0 rounded-[18px] overflow-hidden pointer-events-none shine-overlay z-[5]" />

              {/* Nombre del Invitado - High-positioned (top-[18%]), auto-scaling font size with safety margins */}
              <div
                id="guestName"
                style={{
                  width: "75%",
                  top: "18%",
                  paddingLeft: "16px",
                  paddingRight: "16px",
                  fontSize: getFontSizeForName(nombre),
                }}
                className="absolute z-10 left-1/2 -translate-x-1/2 font-cursive font-normal text-[#6B4C35] text-center leading-[1.1] flex items-center justify-center select-none"
              >
                <h2 id="nameField" className="text-center whitespace-normal break-words max-w-full font-cursive font-normal">
                  {nombre}
                </h2>
              </div>

            </div>
          </section>

          {/* CTA Section - placed closely below the envelope, raised by 50px */}
          <section className="cta animate-fade-up flex justify-center" style={{ animationDelay: "1.2s", transform: "translateY(-60px)", marginBottom: "-11px" }}>
            <p className="font-serif text-[16px] md:text-[20px] font-light tracking-[1px] text-white text-center animate-text-glow select-none whitespace-nowrap" style={{ paddingTop: "0px", marginLeft: "0px", marginTop: "-20px" }}>
              -Toca para abrir la invitación-
            </p>
          </section>

          {/* Invitados Section */}
          <section className="reservation animate-fade-up mt-[3vh] md:mt-[4vh] flex flex-col items-center gap-[10px]" style={{ animationDelay: "1.5s" }}>
            <p className="reservation-title font-sans text-[13px] md:text-[15px] tracking-[1px] text-white/90 whitespace-nowrap">
              Número de invitados:
            </p>

            <div
              className="number-box w-[90px] h-[75px] md:w-[105px] md:h-[85px] rounded-[18px] flex justify-center items-center relative overflow-hidden bg-white/5 backdrop-blur-xl border-2 border-[#E8C768] shadow-[0_0_25px_rgba(232,199,104,0.65),inset_0_0_12px_rgba(232,199,104,0.45),inset_0_1px_2px_rgba(255,255,255,0.25)] select-none"
            >
              {/* Subtle background glow */}
              <div className="absolute w-[160%] h-[160%] bg-[radial-gradient(rgba(235,200,105,0.1),transparent_70%)] animate-number-glow pointer-events-none" />

              <span className="relative z-10 text-[42px] md:text-[50px] font-bold text-white leading-none flex items-center justify-center gap-1">
                {lugares}
              </span>
            </div>

            <p className="reservation-footer font-sans text-[13px] md:text-[15px] text-white/92 tracking-[1px] whitespace-nowrap">
              Lugares reservados
            </p>

            {/* Hidden fallback elements requested for exact script & DOM scraping compatibility */}
            <p className="hidden">Pases: <span id="guestsField">{lugares}</span></p>
          </section>

        </main>
      </div>
    </div>
  );
}
