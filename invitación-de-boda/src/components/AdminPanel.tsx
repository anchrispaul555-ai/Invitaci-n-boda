/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, KeyRound, Download, Trash2, Search, Filter, MessageSquare, 
  Users, CheckCircle2, XCircle, AlertCircle, RefreshCw, FileText 
} from "lucide-react";
import { RSVP } from "../types";
import { WEDDING_CONFIG } from "../config";

interface AdminPanelProps {
  refreshTrigger: number;
}

export default function AdminPanel(props: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [rsvps, setRSVPs] = useState<RSVP[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "confirmed" | "declined" | "dietary">("all");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    loadRSVPs();
  }, [props.refreshTrigger]);

  const loadRSVPs = () => {
    try {
      const stored = localStorage.getItem("wedding_rsvps");
      if (stored) {
        setRSVPs(JSON.parse(stored));
      } else {
        setRSVPs([]);
      }
    } catch (err) {
      console.error("Error loading RSVPs:", err);
    }
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === WEDDING_CONFIG.adminPasscode) {
      setIsAuthenticated(true);
      setErrorMsg("");
      loadRSVPs();
    } else {
      setErrorMsg("Contraseña incorrecta. Inténtalo de nuevo.");
      setPassword("");
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este registro?")) {
      try {
        const filtered = rsvps.filter((item) => item.id !== id);
        localStorage.setItem("wedding_rsvps", JSON.stringify(filtered));
        setRSVPs(filtered);
      } catch (err) {
        console.error("Error deleting RSVP:", err);
      }
    }
  };

  const handleSeedData = () => {
    const demoData: RSVP[] = [
      {
        id: "demo_1",
        name: "Carlos Mendoza Ramos",
        email: "carlos.mendoza@gmail.com",
        phone: "5512345678",
        confirmed: true,
        guestsCount: 2,
        companions: [{ name: "Laura Gómez Patiño", dietary: "Sin Gluten" }],
        dietaryRestrictions: "Ninguna",
        customMessage: "¡Muchísimas felicidades amigos! Estamos muy emocionados de acompañarlos y bailar toda la noche.",
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      },
      {
        id: "demo_2",
        name: "Ana Sofía Martínez",
        email: "anasofia@hotmail.com",
        phone: "4429876543",
        confirmed: true,
        guestsCount: 1,
        companions: [],
        dietaryRestrictions: "Vegetariana",
        customMessage: "¡Qué gran noticia! Gracias por la invitación, ahí estaré sin falta.",
        createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      },
      {
        id: "demo_3",
        name: "Tío Jorge Pérez",
        email: "jorge_perez@yahoo.com",
        phone: "3312984732",
        confirmed: false,
        guestsCount: 0,
        companions: [],
        dietaryRestrictions: "Ninguna",
        customMessage: "Hijos, lamento mucho no poder viajar para esas fechas por trabajo, pero les mando un fuerte abrazo y todo mi cariño. ¡Que sean muy felices!",
        createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
      },
      {
        id: "demo_4",
        name: "Mariana Rojas & Miguel Ángel",
        email: "mariana.rojas@gmail.com",
        phone: "5543219876",
        confirmed: true,
        guestsCount: 3,
        companions: [
          { name: "Miguel Ángel Ruiz", dietary: "Ninguna" },
          { name: "Santi Ruiz Rojas (Niño)", dietary: "Otro" }
        ],
        dietaryRestrictions: "Otro",
        otherDietary: "Alergia extrema a las nueces",
        customMessage: "¡Qué emoción que ya se casan! Nos vemos muy pronto para celebrar en grande.",
        createdAt: new Date().toISOString(),
      }
    ];

    try {
      localStorage.setItem("wedding_rsvps", JSON.stringify(demoData));
      setRSVPs(demoData);
    } catch (err) {
      console.error("Error seeding data:", err);
    }
  };

  const handleExportCSV = () => {
    if (rsvps.length === 0) return;

    // Headers
    const headers = [
      "ID", "Nombre Principal", "Confirmado", "Pases", 
      "Email", "Telefono", "Menu Principal", "Detalle Menu", 
      "Acompanantes", "Mensaje", "Fecha Registro"
    ];

    // Rows
    const rows = rsvps.map((rsvp) => {
      const companionsStr = rsvp.companions
        .map((c) => `${c.name} (${c.dietary})`)
        .join(" | ");

      return [
        rsvp.id,
        `"${rsvp.name.replace(/"/g, '""')}"`,
        rsvp.confirmed ? "SI" : "NO",
        rsvp.guestsCount,
        rsvp.email,
        rsvp.phone,
        rsvp.dietaryRestrictions,
        `"${(rsvp.otherDietary || "").replace(/"/g, '""')}"`,
        `"${companionsStr.replace(/"/g, '""')}"`,
        `"${rsvp.customMessage.replace(/"/g, '""')}"`,
        rsvp.createdAt
      ];
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `rsvps_${WEDDING_CONFIG.brideName}_y_${WEDDING_CONFIG.groomName}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Calculations for stats
  const totalSubmissions = rsvps.length;
  const confirmedRSVPs = rsvps.filter(r => r.confirmed);
  const totalConfirmedGuests = confirmedRSVPs.reduce((acc, r) => acc + r.guestsCount, 0);
  const totalDeclinedCount = rsvps.filter(r => !r.confirmed).length;
  
  // Menu statistics
  const dietaryRestrictionsList = rsvps
    .filter(r => r.confirmed && r.dietaryRestrictions !== "Ninguna")
    .map(r => r.otherDietary || r.dietaryRestrictions);

  const companionDietaryList = rsvps
    .filter(r => r.confirmed)
    .flatMap(r => r.companions.filter(c => c.dietary !== "Ninguna").map(c => c.dietary));

  const totalRestrictionsCount = dietaryRestrictionsList.length + companionDietaryList.length;

  // Filtered List
  const filteredRSVPs = rsvps.filter((rsvp) => {
    const matchesSearch = rsvp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          rsvp.customMessage.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filterType === "confirmed") return rsvp.confirmed;
    if (filterType === "declined") return !rsvp.confirmed;
    if (filterType === "dietary") {
      return rsvp.confirmed && (
        rsvp.dietaryRestrictions !== "Ninguna" || 
        rsvp.companions.some(c => c.dietary !== "Ninguna")
      );
    }
    return true;
  });

  return (
    <section
      id="panel-control"
      className="py-24 bg-[#FAF9F5] text-stone-800 px-6 scroll-mt-10 border-b border-stone-200/40"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <span className="text-[#C49E7A] text-sm font-semibold tracking-[0.25em] uppercase mb-2">
            Novios / Organizadores
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-normal">
            Panel de Control RSVP
          </h2>
          <div className="w-16 h-[1.5px] bg-[#C49E7A] mt-4" />
        </div>

        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            /* LOCK SCREEN GATE */
            <motion.div
              key="lock-gate"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-md bg-white border border-stone-200/50 p-8 rounded-3xl shadow-sm text-center flex flex-col items-center gap-6"
            >
              <div className="p-4 bg-stone-100 rounded-full text-[#C49E7A]">
                <Lock className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-stone-900 mb-2">Acceso Reservado</h3>
                <p className="text-stone-500 text-sm leading-relaxed font-light">
                  Ingresa la contraseña para revisar las respuestas de los invitados. <br/>
                  <span className="text-[11px] text-stone-400 font-normal italic">(La clave demo es: <strong className="font-mono text-[#C49E7A]">1234</strong>)</span>
                </p>
              </div>

              <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                    <KeyRound className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 focus:border-[#C49E7A] rounded-xl pl-10 pr-4 py-3 text-sm text-stone-800 outline-none transition-all placeholder:text-stone-400"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-600 font-semibold">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-900 text-stone-100 hover:text-white font-medium text-sm px-6 py-3.5 rounded-xl cursor-pointer transition-all shadow-sm active:scale-[0.98]"
                >
                  <span>Ingresar al panel</span>
                </button>
              </form>
            </motion.div>
          ) : (
            /* FULL ADMIN DASHBOARD */
            <motion.div
              key="admin-dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full flex flex-col gap-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Stat 1: Total Confirmed Guests */}
                <div className="bg-white border border-stone-200/50 p-5 rounded-2xl shadow-xs flex flex-col gap-1 hover:border-stone-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-bold text-stone-400 tracking-wider">Invitados Confirmados</span>
                    <Users className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="font-serif text-3xl font-semibold text-stone-800 mt-2">
                    {totalConfirmedGuests}
                  </span>
                  <span className="text-[10px] text-stone-400 font-medium">Asistirán a la fiesta</span>
                </div>

                {/* Stat 2: Total Declined */}
                <div className="bg-white border border-stone-200/50 p-5 rounded-2xl shadow-xs flex flex-col gap-1 hover:border-stone-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-bold text-stone-400 tracking-wider">No Asistirán</span>
                    <XCircle className="w-4 h-4 text-stone-400" />
                  </div>
                  <span className="font-serif text-3xl font-semibold text-stone-500 mt-2">
                    {totalDeclinedCount}
                  </span>
                  <span className="text-[10px] text-stone-400 font-medium">Lamentan no asistir</span>
                </div>

                {/* Stat 3: Total dietary restrictions */}
                <div className="bg-white border border-stone-200/50 p-5 rounded-2xl shadow-xs flex flex-col gap-1 hover:border-stone-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-bold text-stone-400 tracking-wider">Restricciones Menú</span>
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                  </div>
                  <span className="font-serif text-3xl font-semibold text-[#C49E7A] mt-2">
                    {totalRestrictionsCount}
                  </span>
                  <span className="text-[10px] text-stone-400 font-medium">Dietas especiales o alergias</span>
                </div>

                {/* Stat 4: Total RSVPs forms */}
                <div className="bg-white border border-stone-200/50 p-5 rounded-2xl shadow-xs flex flex-col gap-1 hover:border-stone-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-bold text-stone-400 tracking-wider">Total Formularios</span>
                    <FileText className="w-4 h-4 text-stone-700" />
                  </div>
                  <span className="font-serif text-3xl font-semibold text-stone-700 mt-2">
                    {totalSubmissions}
                  </span>
                  <span className="text-[10px] text-stone-400 font-medium">Registros guardados</span>
                </div>
              </div>

              {/* Action Buttons & Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-stone-200/50 p-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <button
                    onClick={loadRSVPs}
                    className="p-2.5 hover:bg-stone-100 rounded-xl cursor-pointer text-stone-500 hover:text-stone-700 transition-colors"
                    title="Actualizar listado"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>

                  {rsvps.length === 0 && (
                    <button
                      onClick={handleSeedData}
                      className="inline-flex items-center gap-1 bg-[#FAF7F1] hover:bg-[#F3EDE2] text-amber-900 border border-amber-200 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <span>Generar datos de prueba</span>
                    </button>
                  )}
                </div>

                {rsvps.length > 0 && (
                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center justify-center gap-1.5 bg-stone-800 hover:bg-stone-900 text-stone-100 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar Lista (Excel / CSV)</span>
                  </button>
                )}
              </div>

              {/* Guests List Section */}
              <div className="bg-white border border-stone-200/50 rounded-3xl overflow-hidden shadow-xs">
                {/* Filters and search header */}
                <div className="p-5 border-b border-stone-200/50 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                  <div className="relative flex-1 max-w-md">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400 pointer-events-none">
                      <Search className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="Buscar invitado o mensaje..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 focus:border-[#C49E7A] rounded-xl pl-9 pr-4 py-2 text-sm outline-none transition-all placeholder:text-stone-400"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { type: "all", label: "Todos", icon: Filter },
                      { type: "confirmed", label: "Asistirán", icon: CheckCircle2 },
                      { type: "declined", label: "No Asistirán", icon: XCircle },
                      { type: "dietary", label: "Dieta Especial", icon: AlertCircle },
                    ].map((btn) => (
                      <button
                        key={btn.type}
                        onClick={() => setFilterType(btn.type as any)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                          filterType === btn.type
                            ? "bg-stone-800 text-white"
                            : "bg-stone-50 hover:bg-stone-100 text-stone-500 border border-stone-200/60"
                        }`}
                      >
                        <btn.icon className="w-3.5 h-3.5" />
                        <span>{btn.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guest Table */}
                <div className="overflow-x-auto">
                  {filteredRSVPs.length === 0 ? (
                    <div className="py-12 text-center flex flex-col items-center gap-3">
                      <Users className="w-8 h-8 text-stone-300" />
                      <p className="text-sm text-stone-400 font-medium">No se encontraron registros en esta categoría.</p>
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-stone-50 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-200/40">
                          <th className="py-3.5 px-5">Invitado</th>
                          <th className="py-3.5 px-5">Confirmación</th>
                          <th className="py-3.5 px-5 text-center">Pases</th>
                          <th className="py-3.5 px-5">Menú / Restricciones</th>
                          <th className="py-3.5 px-5">Acompañantes</th>
                          <th className="py-3.5 px-5 text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 text-xs text-stone-600">
                        {filteredRSVPs.map((rsvp) => (
                          <tr key={rsvp.id} className="hover:bg-stone-50/50 transition-colors">
                            {/* Guest main details */}
                            <td className="py-4 px-5">
                              <p className="font-semibold text-stone-800 text-sm">{rsvp.name}</p>
                              <div className="flex items-center gap-2 text-[10px] text-stone-400 mt-1">
                                <span>{rsvp.email}</span>
                                <span>•</span>
                                <span>{rsvp.phone}</span>
                              </div>
                            </td>

                            {/* Status */}
                            <td className="py-4 px-5">
                              {rsvp.confirmed ? (
                                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 font-semibold px-2 py-1 rounded-md">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                  Confirmado
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 bg-stone-100 text-stone-500 font-medium px-2 py-1 rounded-md">
                                  <XCircle className="w-3 h-3 text-stone-400" />
                                  Declinado
                                </span>
                              )}
                            </td>

                            {/* Passes count */}
                            <td className="py-4 px-5 text-center font-bold text-stone-700">
                              {rsvp.confirmed ? rsvp.guestsCount : "-"}
                            </td>

                            {/* Dietary */}
                            <td className="py-4 px-5">
                              {rsvp.confirmed ? (
                                rsvp.dietaryRestrictions === "Otro" ? (
                                  <span className="text-amber-800 font-medium bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                                    {rsvp.otherDietary}
                                  </span>
                                ) : rsvp.dietaryRestrictions !== "Ninguna" ? (
                                  <span className="text-amber-800 font-medium bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                                    {rsvp.dietaryRestrictions}
                                  </span>
                                ) : (
                                  <span className="text-stone-400">Sin restricciones</span>
                                )
                              ) : (
                                <span className="text-stone-300">-</span>
                              )}
                            </td>

                            {/* Companions list */}
                            <td className="py-4 px-5 max-w-[200px] truncate">
                              {rsvp.confirmed && rsvp.companions.length > 0 ? (
                                <div className="flex flex-col gap-0.5">
                                  {rsvp.companions.map((comp, cIdx) => (
                                    <span key={cIdx} className="block text-[11px] text-stone-500">
                                      • {comp.name} 
                                      {comp.dietary !== "Ninguna" && (
                                        <span className="text-[10px] text-amber-700 font-medium ml-1 bg-amber-50 px-1 rounded">
                                          ({comp.dietary})
                                        </span>
                                      )}
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <span className="text-stone-400">Ninguno</span>
                              )}
                            </td>

                            {/* Actions */}
                            <td className="py-4 px-5 text-right">
                              <button
                                onClick={() => handleDelete(rsvp.id)}
                                className="p-1.5 text-stone-400 hover:text-red-600 rounded-md hover:bg-red-50/50 cursor-pointer transition-all"
                                title="Eliminar registro"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* Congratulations message block */}
              <div className="flex flex-col gap-4">
                <h4 className="font-serif text-lg font-normal text-stone-900 flex items-center gap-1.5">
                  <MessageSquare className="w-5 h-5 text-[#C49E7A]" />
                  Mensajes de los Invitados
                </h4>

                {rsvps.filter(r => r.customMessage.trim()).length === 0 ? (
                  <div className="bg-white border border-stone-200/50 p-6 rounded-2xl text-center text-stone-400 text-xs">
                    No hay mensajes todavía.
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {rsvps
                      .filter(r => r.customMessage.trim())
                      .map((rsvp) => (
                        <div
                          key={`msg_${rsvp.id}`}
                          className="bg-white border border-stone-200/40 p-5 rounded-2xl shadow-xs relative flex flex-col justify-between hover:shadow-sm transition-shadow"
                        >
                          <p className="text-stone-600 italic text-xs leading-relaxed font-light mb-4">
                            "{rsvp.customMessage}"
                          </p>
                          <div className="border-t border-stone-100 pt-3 flex items-center justify-between">
                            <span className="font-serif text-xs font-semibold text-stone-800">
                              {rsvp.name}
                            </span>
                            <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md ${
                              rsvp.confirmed ? "bg-emerald-50 text-emerald-800" : "bg-stone-100 text-stone-500"
                            }`}>
                              {rsvp.confirmed ? "Asistirá" : "No asistirá"}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
