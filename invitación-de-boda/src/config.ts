/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const WEDDING_CONFIG = {
  // Names of the couple
  brideName: "Sofía",
  groomName: "Alejandro",
  
  // Custom slogan/phrase
  phrase: "«Hay momentos en la vida que son especiales por sí solos, pero compartirlos con las personas que queremos los hace inolvidables.»",
  
  // Wedding Date and Time (YYYY-MM-DDTHH:mm:ss format for countdown)
  weddingDate: "2026-10-17T18:00:00", 
  displayDate: "Sábado, 17 de Octubre de 2026",
  displayTime: "18:00 Horas",
  
  // Location and schedule details
  ceremony: {
    title: "Ceremonia Religiosa",
    time: "18:00 hrs",
    venue: "Parroquia de San Francisco de Asís",
    address: "Av. Universidad 1200, Centro Histórico, Querétaro, Qro.",
    mapUrl: "https://maps.google.com/?q=Parroquia+de+San+Francisco+de+Asis+Queretaro",
  },
  reception: {
    title: "Recepción y Banquete",
    time: "20:00 hrs",
    venue: "Hacienda San José de la Laja",
    address: "Carr. Querétaro-Tequisquiapan Km 24, Querétaro, Qro.",
    mapUrl: "https://maps.google.com/?q=Hacienda+San+Jose+de+la+Laja",
  },
  
  // Dress Code options
  dressCode: {
    style: "Formal / Rigurosa Etiqueta",
    description: "Queremos que luzcas espectacular. Caballeros con traje oscuro, damas con vestido largo de noche.",
    palette: [
      { hex: "#2C3E50", name: "Azul Marino" },
      { hex: "#2E4A3F", name: "Verde Olivo" },
      { hex: "#8A5A44", name: "Champagne / Terracota" },
      { hex: "#B5838D", name: "Rosa Viejo" },
      { hex: "#6D597A", name: "Ciruela" }
    ],
    prohibitedNote: "Nota: Agradecemos evitar el color blanco o crema en los vestidos de las invitadas."
  },
  
  // Gift Registry options
  giftRegistry: {
    message: "El mejor regalo es tu presencia, pero si deseas tener un detalle con nosotros, te compartimos nuestras opciones de mesa de regalos o transferencias bancarias.",
    liverpoolUrl: "https://www.liverpool.com.mx/",
    amazonUrl: "https://www.amazon.com.mx/",
    accounts: [
      {
        bankName: "BBVA México",
        holderName: "Sofía Martínez & Alejandro Pérez",
        clabe: "0123 4567 8901 2345 67",
        cardNumber: "4152 3134 5678 9012",
        currency: "MXN"
      },
      {
        bankName: "Santander",
        holderName: "Alejandro Pérez Ramos",
        clabe: "0142 9876 5432 1098 76",
        currency: "MXN"
      }
    ]
  },
  
  // Story timeline
  story: [
    {
      year: "2019",
      title: "El Primer Encuentro",
      description: "Nos conocimos en una tarde de café a través de amigos en común. Una plática de cinco minutos se convirtió en horas y supimos que había algo especial."
    },
    {
      year: "2021",
      title: "El Inicio del Viaje",
      description: "Después de innumerables aventuras, viajes improvisados, risas compartidas y momentos de apoyo mutuo, decidimos caminar de la mano formalmente."
    },
    {
      year: "2025",
      title: "El ¡Sí, Acepto!",
      description: "Bajo las estrellas y con el susurro del mar de fondo en nuestro viaje a la playa, nos prometimos amor eterno y decidimos dar el siguiente paso."
    }
  ],
  
  // Admin password to check RSVPs in the Dashboard
  adminPasscode: "1234",
  
  // Support contacts
  contacts: [
    { name: "Sofía (Novia)", phone: "+52 442 123 4567" },
    { name: "Alejandro (Novio)", phone: "+52 442 765 4321" }
  ]
};
