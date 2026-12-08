export type FilterCategory =
  | "Todos"
  | "Escapadas de Carretera"
  | "Experiencias en CDMX";

export interface PackageSummary {
  precioPrincipal: string;
  precioDetalle: string;
  apartado?: string;
  duracionHorarios: string;
  extrasOpcional?: string;
  whatsappEtiqueta?: string;
}

export interface Experience {
  id: string;
  titulo: string;
  enfoque: string;
  badgeTipo: "nocturno" | "diurno";
  descripcionEmotiva: string;
  incluyeTekstCompleto: string;
  incluyeLista: string[];
  imagen: string;
  paqueteResumen?: PackageSummary;
}

export interface PackingHints {
  clima: string;
  equipaje: string;
  vibe: string;
}

export interface Hotel {
  slug: string;
  nombre: string;
  ubicacion: string;
  direccionExacta: string;
  googleMapsUrl: string;
  atmosfera: string;
  categoria: Exclude<FilterCategory, "Todos">;
  foliosDisponibles: number;
  foliosTotales: number;
  foliosTexto: string;
  coordenadasEditorial: string;
  codigoArchivo: string;
  resumenEditorial: string;
  imagenPrincipal: string;
  packingHints: PackingHints;
  experiencias: Experience[];
}

export const CONCIERGE_PIN = "ORGANICO2027";
export const WHATSAPP_NUMBER = "525574555091";
export const WHATSAPP_DISPLAY = "+52 55 7455 5091";

export function buildExperienceWhatsAppUrl(
  hotelNombre: string,
  experienciaTitulo: string,
  paqueteResumen?: PackageSummary
): string {
  const detalleParts = paqueteResumen
    ? [
        paqueteResumen.precioPrincipal,
        paqueteResumen.apartado
          ? `Apartado ${paqueteResumen.apartado}`
          : null,
      ].filter(Boolean)
    : [];
  const detallePaquete =
    detalleParts.length > 0 ? ` (${detalleParts.join(" · ")})` : "";
  const mensajePersonalizado = `Hola Grupo Orgánico, me interesa adquirir el paquete '${experienciaTitulo}'${detallePaquete} en ${hotelNombre} dentro de la campaña 'El Tiempo Que Nos Debemos'. ¿Me comparten disponibilidad y pasos para apartar mi fecha?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mensajePersonalizado
  )}`;
}

export function buildConciergeWhatsAppUrl(hotelNombre?: string): string {
  const mensaje = hotelNombre
    ? `Hola Concierge de Grupo Orgánico, estoy explorando las experiencias de 'El Tiempo Que Nos Debemos' en ${hotelNombre} (12–14 Feb 2027) y me gustaría recibir atención personalizada.`
    : `Hola Concierge de Grupo Orgánico, me interesa conocer más sobre los folios disponibles de la campaña 'El Tiempo Que Nos Debemos' (12–14 Feb 2027).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

export const HOTELS: Hotel[] = [
  {
    slug: "ajusco",
    nombre: "Ajusco",
    ubicacion: "Bosque del Ajusco, CDMX",
    direccionExacta: "San Miguel Ajusco, Tlalpan, Ciudad de México, CDMX",
    googleMapsUrl:
      "https://maps.google.com/?q=Organico+Hotel+Boutique+Ajusco",
    atmosfera: "Bosque, Chimenea y Montaña",
    categoria: "Escapadas de Carretera",
    foliosDisponibles: 8,
    foliosTotales: 20,
    foliosTexto: "8 de 20",
    coordenadasEditorial: "19°12′N · 99°15′O · 3,100 MSNM",
    codigoArchivo: "ACTA-AJU-2027/28",
    resumenEditorial:
      "Un refugio de madera, piedra volcánica y neblina alta donde el crepitar de la leña reemplaza cualquier notificación. Diseñado para quienes buscan frío de montaña y calor de chimenea sin cruzar medio país.",
    imagenPrincipal: "/images/hoteles/ajusco-main.webp",
    packingHints: {
      clima: "Frío de montaña (6°C – 16°C)",
      equipaje:
        "Abrigo térmico, suéteres tejidos y calzado cómodo para bosque",
      vibe: "Chimenea, neblina y desconexión total",
    },
    experiencias: [
      {
        id: "ajusco-escapada-romantica",
        titulo: "Escapada Romántica en la Montaña",
        enfoque: "Hospedaje Vista Montaña · Nocturno",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "Detengan el ruido de la ciudad en una habitación con vista a la montaña, decoración especial, cena de 4 tiempos a la luz de las velas, jacuzzi o sauna privado y desayuno servido en su habitación.",
        incluyeTekstCompleto:
          "Hospedaje para 2 en habitación con vista a la montaña ($13,000 MXN), decoración especial (flores y globos), cena romántica 4 tiempos a la luz de las velas, jacuzzi o sauna por 30 min, desayuno en habitación (fruta, chilaquiles con pollo y café), invitación digital y beneficio 2028.",
        incluyeLista: [
          "Hospedaje en habitación con vista a la montaña + decoración especial (flores y globos)",
          "Cena romántica a la luz de las velas con menú especial para parejas de 4 tiempos",
          "Desayuno servido en la habitación: plato de frutas, chilaquiles con pollo y café",
          "Acceso al jacuzzi o sauna por 30 minutos + invitación digital personalizada y firma para 25% off + brindis en feb 2028",
        ],
        imagen: "/images/hoteles/ajusco-exp-2.webp",
        paqueteResumen: {
          precioPrincipal: "$13,000 MXN",
          precioDetalle: "Por pareja · Habitación con vista a la montaña",
          duracionHorarios:
            "Hospedaje + cena 4 tiempos + desayuno + jacuzzi/sauna (30 min)",
          whatsappEtiqueta: "Adquirir Escapada Romántica por WhatsApp",
        },
      },
      {
        id: "ajusco-suite-master",
        titulo: "Refugio Máster · Tiempo para Dos",
        enfoque: "Habitación Máster + Masaje · Nocturno",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "La experiencia más completa del Ajusco para sellar su pacto sin prisa: hospedaje en habitación Máster con chocolates y fresas, masaje en pareja en Origen, copa de vino, jacuzzi y cena romántica de 4 tiempos.",
        incluyeTekstCompleto:
          "Hospedaje en habitación Máster ($15,000 MXN), cena romántica de 4 tiempos, masaje en pareja en Origen, copa de vino, kit de chocolates y fresas en la habitación, jacuzzi 20 min, invitación digital personalizada y beneficio 2028.",
        incluyeLista: [
          "Hospedaje para pareja en habitación Máster con kit de chocolates y fresas",
          "Cena romántica de 4 tiempos + copa de vino",
          "Masaje en pareja en Origen + acceso a jacuzzi (20 minutos)",
          "Link con invitación digital personalizada al confirmar + firma en recepción para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/ajusco-exp-1.webp",
        paqueteResumen: {
          precioPrincipal: "$15,000 MXN",
          precioDetalle: "Por pareja · Habitación Máster Todo Incluido",
          duracionHorarios:
            "Hospedaje Máster + masaje en Origen + jacuzzi (20 min)",
          whatsappEtiqueta: "Adquirir Refugio Máster por WhatsApp",
        },
      },
      {
        id: "ajusco-dia-pareja",
        titulo: "Día de Pareja entre Bosque y Fuego",
        enfoque: "Día de Pareja · Cabalgata y Fogata",
        badgeTipo: "diurno",
        descripcionEmotiva:
          "Un día completo entre pinos y montaña para desconectarse del reloj: cabalgata por el bosque del Ajusco, cena romántica de 4 tiempos y cierre frente a la fogata antes de firmar su cita para 2028.",
        incluyeTekstCompleto:
          "Día de pareja en el Ajusco ($9,000 MXN): cabalgata guiada por el bosque, cena romántica de 4 tiempos y fogata nocturna, invitación digital personalizada y firma en recepción para 25% off + brindis en feb 2028.",
        incluyeLista: [
          "Cabalgata guiada en pareja por el bosque del Ajusco",
          "Cena romántica de 4 tiempos",
          "Fogata nocturna privada en la montaña",
          "Link con invitación digital personalizada al confirmar + firma en recepción para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/ajusco-main.webp",
        paqueteResumen: {
          precioPrincipal: "$9,000 MXN",
          precioDetalle: "Por pareja · Experiencia de día en la montaña",
          duracionHorarios:
            "Cabalgata + cena romántica 4 tiempos + fogata",
          whatsappEtiqueta: "Adquirir Día de Pareja por WhatsApp",
        },
      },
    ],
  },
  {
    slug: "valle-de-bravo",
    nombre: "Valle de Bravo",
    ubicacion: "Valle de Bravo, Estado de México",
    direccionExacta:
      "Carretera del Manguito 121, 51200 Valle de Bravo, Estado de México",
    googleMapsUrl:
      "https://maps.google.com/?q=Carretera+del+Manguito+121,+Valle+de+Bravo",
    atmosfera: "Lago, Kayak y Pinos",
    categoria: "Escapadas de Carretera",
    foliosDisponibles: 6,
    foliosTotales: 20,
    foliosTexto: "6 de 20",
    coordenadasEditorial: "19°11′N · 100°07′O · LAGO & BOSQUE",
    codigoArchivo: "ACTA-VDB-2027/28",
    resumenEditorial:
      "Entre el espejo de agua al atardecer y la espesura de los pinos altos, el viento marca un compás distinto. Una propiedad concebida para mirar el horizonte sin prisa y dejar por escrito el regreso.",
    imagenPrincipal: "/images/hoteles/valle-main.webp",
    packingHints: {
      clima: "Templado fresco al atardecer (11°C – 22°C)",
      equipaje: "Rompevientos ligero, lentes de sol y calzado cómodo",
      vibe: "Atardecer en kayak y aire de pinos",
    },
    experiencias: [
      {
        id: "valle-master-cena",
        titulo: "Velada Máster a la Luz de las Velas",
        enfoque: "Habitación Máster · Cena 4 Tiempos",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "Una noche en Habitación Máster entre velas y pétalos de rosa para suspender la prisa. Disfruten de una cena romántica de 4 tiempos con maridaje de autor y dejen firmada su cita para volver en 2028.",
        incluyeTekstCompleto:
          "Hospedaje en Habitación Máster ($8,000 MXN), montaje decorativo con velas y pétalos de rosa, cena romántica de 4 tiempos con maridaje (menú estandarizado del chef), invitación digital personalizada y beneficio 2028 (25% off + brindis).",
        incluyeLista: [
          "Hospedaje para pareja en Habitación Máster",
          "Montaje decorativo en habitación con velas y pétalos de rosa",
          "Cena romántica de 4 tiempos con maridaje (menú estandarizado del chef)",
          "Link con invitación digital personalizada al confirmar + firma en recepción para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/valle-exp-1.webp",
        paqueteResumen: {
          precioPrincipal: "$8,000 MXN",
          precioDetalle: "Por pareja · Habitación Máster todo incluido",
          duracionHorarios:
            "Habitación Máster + montaje en suite + cena maridaje 4 tiempos",
          whatsappEtiqueta: "Adquirir Velada Máster por WhatsApp",
        },
      },
      {
        id: "valle-premium-fogatero",
        titulo: "Noche en Fogatero · Suite Premium",
        enfoque: "Habitación Premium · Fogatero y Vino",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "Habitación Premium vestida con velas y pétalos de rosa, acompañada de una velada íntima junto al fuego con tabla de charcutería y botella de vino para compartir sin reloj.",
        incluyeTekstCompleto:
          "Hospedaje en Habitación Premium ($6,500 MXN), montaje romántico con velas y pétalos de rosa, tabla de charcutería y botella de vino para 2 personas montada en fogatero con 2 cargas de leña, invitación digital personalizada y beneficio 2028 (25% off + brindis).",
        incluyeLista: [
          "Hospedaje para pareja en Habitación Premium",
          "Montaje romántico en habitación con velas y pétalos de rosa",
          "Tabla de charcutería y botella de vino para 2 personas montada en fogatero con 2 cargas de leña",
          "Link con invitación digital personalizada al confirmar + firma en recepción para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/valle-premium.webp",
        paqueteResumen: {
          precioPrincipal: "$6,500 MXN",
          precioDetalle: "Por pareja · Habitación Premium todo incluido",
          duracionHorarios:
            "Habitación Premium + montaje romántico + fogatero con 2 cargas de leña",
          whatsappEtiqueta: "Adquirir Suite Premium por WhatsApp",
        },
      },
      {
        id: "valle-master-kayak-fogata",
        titulo: "Horizonte en Kayak y Fogatada Orgánica",
        enfoque: "Habitación Máster · Kayak y Fogatada",
        badgeTipo: "diurno",
        descripcionEmotiva:
          "El equilibrio entre agua y bosque en Valle de Bravo: remen juntos en kayak para dos, compartan una fogatada Orgánica bajo las estrellas y descansen en Habitación Máster.",
        incluyeTekstCompleto:
          "Hospedaje en Habitación Máster ($8,000 MXN), kayak en pareja, fogatada Orgánica nocturna, invitación digital personalizada al confirmar y beneficio 2028 (25% off + brindis).",
        incluyeLista: [
          "Hospedaje para pareja en Habitación Máster",
          "Experiencia en kayak en pareja en Valle de Bravo",
          "Fogatada Orgánica al caer la tarde",
          "Link con invitación digital personalizada al confirmar + firma en recepción para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/valle-fogata.webp",
        paqueteResumen: {
          precioPrincipal: "$8,000 MXN",
          precioDetalle: "Por pareja · Habitación Máster",
          duracionHorarios:
            "Habitación Máster + kayak en pareja + fogatada Orgánica",
          whatsappEtiqueta: "Adquirir Kayak y Fogatada por WhatsApp",
        },
      },
      {
        id: "valle-master-sentidos",
        titulo: "Cena de los Sentidos · Pacto Privado",
        enfoque: "Habitación Máster · Cena en Suite",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "Intimidad absoluta sin salir de su suite: Habitación Máster especialmente decorada y una cena de los sentidos en pareja servida dentro de la habitación para apartar su cita de 2028.",
        incluyeTekstCompleto:
          "Hospedaje en Habitación Máster ($9,000 MXN), decoración en habitación, cena de los sentidos en pareja dentro de la habitación, invitación digital personalizada al confirmar y beneficio 2028 (25% off + brindis).",
        incluyeLista: [
          "Hospedaje para pareja en Habitación Máster",
          "Decoración especial romántica en habitación",
          "Cena de los Sentidos en pareja servida dentro de la habitación",
          "Link con invitación digital personalizada al confirmar + firma en recepción para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/valle-master.webp",
        paqueteResumen: {
          precioPrincipal: "$9,000 MXN",
          precioDetalle: "Por pareja · Habitación Máster experiencia sensorial",
          duracionHorarios:
            "Habitación Máster + decoración especial + cena de los sentidos en suite",
          whatsappEtiqueta: "Adquirir Cena de los Sentidos por WhatsApp",
        },
      },
    ],
  },
  {
    slug: "tepoztlan",
    nombre: "Tepoztlán",
    ubicacion: "Tepoztlán, Morelos",
    direccionExacta:
      "C. Netzahualcóyotl 47, Barrio de Santo Domingo, 62520 Tepoztlán, Mor.",
    googleMapsUrl:
      "https://maps.google.com/?q=C.+Netzahualc%C3%B3yotl+47,+Santo+Domingo,+62520+Tepoztl%C3%A1n,+Mor.",
    atmosfera: "Místico y Jardines",
    categoria: "Escapadas de Carretera",
    foliosDisponibles: 9,
    foliosTotales: 20,
    foliosTexto: "9 de 20",
    coordenadasEditorial: "18°59′N · 99°05′O · VALLE SAGRADO",
    codigoArchivo: "ACTA-TEP-2027/28",
    resumenEditorial:
      "Al pie de los acantilados de piedra cobriza, jardines endémicos y silencio de montaña enmarcan una estancia contemplativa. El escenario ideal para convertir una promesa de pareja en un ritual tangible.",
    imagenPrincipal: "/images/hoteles/tepoztlan-main.jpg",
    packingHints: {
      clima: "Cálido de día, fresco de noche (14°C – 26°C)",
      equipaje:
        "Ropa fresca de lino o algodón, traje de baño y suéter ligero",
      vibe: "Jardines, bienestar y calma mística",
    },
    experiencias: [
      {
        id: "tepoztlan-ritual",
        titulo: "Ritual de Presente y Futuro",
        enfoque: "Íntimo / Nocturno",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "Al pie del Tepozteco, el tiempo tiene otro ritmo. Disfruten de una tarde de desconexión con un masaje relajante en pareja y una cena iluminada por velas para dejar firmada su cita del próximo año.",
        incluyeTekstCompleto:
          "Hospedaje boutique, masaje relajante en pareja (50 min), cena romántica, link de invitación personalizada al confirmar, firma de hoja personalizada en recepción y beneficio de regreso en feb 2028 (25% off + brindis).",
        incluyeLista: [
          "Hospedaje boutique con vista a los jardines y montaña",
          "Masaje relajante en pareja de 50 minutos",
          "Cena romántica a la luz de las velas",
          "Link con invitación digital personalizada al confirmar su reserva",
          "Firma de hoja personalizada en recepción (resguardada por el hotel para otorgar 25% off + brindis al regresar en feb 2028)",
        ],
        imagen: "/images/hoteles/tepoztlan-exp-1.jpg",
      },
      {
        id: "tepoztlan-jardin",
        titulo: "Jardín de las Promesas",
        enfoque: "Diurno / Sensorial",
        badgeTipo: "diurno",
        descripcionEmotiva:
          "Una escapada de fin de semana diseñada para respirar profundo entre vegetación endémica. Desayuno orgánico en jardín privado, cata y brindis de vino, y salida tardía el domingo para alargar el descanso.",
        incluyeTekstCompleto:
          "Hospedaje boutique con late checkout dominical (4:00 PM), desayuno orgánico en jardín privado, cata y brindis de vino, link de invitación personalizada al confirmar, firma de hoja personalizada en recepción y beneficio de regreso en feb 2028 (25% off + brindis).",
        incluyeLista: [
          "Hospedaje boutique con late checkout dominical (4:00 PM)",
          "Desayuno orgánico servido en jardín privado",
          "Cata y brindis de vino",
          "Link con invitación digital personalizada al confirmar su reserva",
          "Firma de hoja personalizada en recepción (resguardada por el hotel para otorgar 25% off + brindis al regresar en feb 2028)",
        ],
        imagen: "/images/hoteles/tepoztlan-exp-2.jpg",
      },
    ],
  },
  {
    slug: "frontera-49",
    nombre: "Frontera 49",
    ubicacion: "Roma Norte, CDMX",
    direccionExacta:
      "Frontera 49, Roma Norte, Cuauhtémoc, 06700 Ciudad de México, CDMX",
    googleMapsUrl:
      "https://maps.google.com/?q=Frontera+49,+Roma+Nte.,+Cuauht%C3%A9moc,+06700+Ciudad+de+M%C3%A9xico,+CDMX",
    atmosfera: "Arquitectura y Barrio Urbano",
    categoria: "Experiencias en CDMX",
    foliosDisponibles: 7,
    foliosTotales: 20,
    foliosTexto: "7 de 20",
    coordenadasEditorial: "19°25′N · 99°09′O · ROMA NORTE",
    codigoArchivo: "ACTA-F49-2027/28",
    resumenEditorial:
      "Una casona de época restaurada con rigor contemporáneo en el corazón de la Roma Norte. Techos altos, diseño arquitectónico y mixología de autor para desaparecer del vértigo citadino sin salir de la ciudad.",
    imagenPrincipal: "/images/hoteles/frontera-main.png",
    packingHints: {
      clima: "Templado urbano (13°C – 23°C)",
      equipaje:
        "Estilo casual-elegante para caminar y cenar en la ciudad",
      vibe: "Arquitectura, diseño y vida de barrio en la Roma",
    },
    experiencias: [
      {
        id: "frontera-pausa",
        titulo: "Pausa Urbana de Autor",
        enfoque: "Íntimo / Nocturno",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "No hace falta salir de la ciudad para desaparecer del ruido. Una velada íntima en nuestra casona de diseño en la Roma Norte con clase de mixología para dos, cena privada y la firma de su hoja personalizada al llegar.",
        incluyeTekstCompleto:
          "Clase de mixología para dos, cena íntima para dos, link de invitación personalizada al confirmar, firma de hoja personalizada en recepción y beneficio de regreso en feb 2028 (25% off + brindis).",
        incluyeLista: [
          "Clase de mixología para dos",
          "Cena íntima para dos personas",
          "Link con invitación digital personalizada al confirmar su reserva",
          "Firma de hoja personalizada en recepción (resguardada por el hotel para otorgar 25% off + brindis al regresar en feb 2028)",
        ],
        imagen: "/images/hoteles/frontera-exp-1.jpg",
      },
    ],
  },
  {
    slug: "quinta-soledad",
    nombre: "Centro Cultural Quinta Soledad",
    ubicacion: "Tlalpan, CDMX",
    direccionExacta:
      "Calle Moneda 15, Tlalpan Centro I, 14000 Ciudad de México, CDMX",
    googleMapsUrl:
      "https://maps.google.com/?q=Calle+Moneda+15,+Tlalpan+Centro+I,+14000+Ciudad+de+M%C3%A9xico,+CDMX",
    atmosfera: "Jardines Históricos y Arte",
    categoria: "Experiencias en CDMX",
    foliosDisponibles: 10,
    foliosTotales: 20,
    foliosTexto: "10 de 20",
    coordenadasEditorial: "19°17′N · 99°10′O · TLALPAN HISTÓRICO",
    codigoArchivo: "ACTA-CQS-2027/28",
    resumenEditorial:
      "Un recinto patrimonial de árboles centenarios, salones de arte y jardines amurallados en el sur de la Ciudad de México. Alta gastronomía y solemnidad arquitectónica para celebrar sin salir de la capital.",
    imagenPrincipal: "/images/hoteles/quinta-main.png",
    packingHints: {
      clima: "Templado de jardín (14°C – 24°C)",
      equipaje:
        "Vestimenta smart-casual cómoda para jardín (evitar tacón de aguja)",
      vibe: "Arte, historia y gastronomía al aire libre",
    },
    experiencias: [
      {
        id: "quinta-cena-pareja",
        titulo: "Velada Privada Bajo las Velas",
        enfoque: "Cena Romántica · Solo Pareja",
        badgeTipo: "nocturno",
        descripcionEmotiva:
          "Una noche solo para dos en el jardín iluminado, pensada para detener el ruido de la ciudad entre velas, flores y menú de 4 tiempos — lista para sellar su pacto de regreso en 2028.",
        incluyeTekstCompleto:
          "Mesa privada para 2 personas por 3 hrs ($3,500 MXN · apartado $400 MXN), menú 4 tiempos, 1 botella de vino + aguas frescas, montaje y decoración completa, música ambiental, mesero privado, 1 foto impresa, link de invitación personalizada y beneficio 2028.",
        incluyeLista: [
          "Mesa privada para 2 personas en jardín iluminado con velas, pétalos, flores y luces cálidas",
          "Menú de 4 tiempos acompañado de 1 botella de vino + aguas de horchata y jamaica",
          "Montaje completo (manteles, vajilla y copas), bocina con música romántica, mesero privado, limpieza y 1 foto impresa de recuerdo",
          "Link con invitación digital personalizada al confirmar + firma en recepción para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/quinta-exp-1.webp",
        paqueteResumen: {
          precioPrincipal: "$3,500 MXN",
          precioDetalle: "Por pareja (2 personas) · Todo incluido",
          apartado: "$400 MXN para reservar fecha",
          duracionHorarios: "3 hrs · 7:00–10:00 PM / 8:00–11:00 PM",
          extrasOpcional:
            "Fotos +$500 · Arreglo floral +$400 · Hora extra $600",
          whatsappEtiqueta: "Adquirir Cena Romántica por WhatsApp",
        },
      },
      {
        id: "quinta-picnic",
        titulo: "Picnic del Tiempo al Aire Libre",
        enfoque: "Picnic Todo Incluido · Diurno",
        badgeTipo: "diurno",
        descripcionEmotiva:
          "Una tarde en el jardín, sin estrés: nosotros montamos cada detalle al aire libre para que solo lleguen a disfrutar en pareja, en familia o celebrando un cumpleaños.",
        incluyeTekstCompleto:
          "Jardín privado por 3 hrs todo incluido (Pareja 2p $2,600 · Familiar 5p $3,500 · Cumpleaños 12p $6,000 · apartado $300 MXN), alimentos, aguas frescas + vino en opción pareja, montaje completo, meseros, bocina, invitación personalizada y beneficio 2028.",
        incluyeLista: [
          "3 formatos todo incluido: Pareja (2 personas) $2,600 · Familiar (5 personas, $700 c/u) $3,500 · Cumpleaños (12 personas, $500 c/u) $6,000",
          "3 horas de jardín privado (12:00 a 7:00 PM, sujeto a disponibilidad) con mesa de picnic, mantel, cojines, canasta, flores, velas y luces cálidas",
          "Pizza o club sandwich + tabla de quesos, fruta y postre + aguas de horchata y jamaica (+ 1 botella de vino en opción pareja)",
          "Bocina con playlist a elegir, meseros, limpieza, invitación digital personalizada + firma para 25% off y brindis en feb 2028",
        ],
        imagen: "/images/hoteles/quinta-main.png",
        paqueteResumen: {
          precioPrincipal: "Desde $2,600 MXN",
          precioDetalle:
            "Pareja $2,600 (2p) · Familiar $3,500 (5p) · Cumpleaños $6,000 (12p)",
          apartado: "$300 MXN para reservar fecha",
          duracionHorarios: "3 hrs · 12:00 a 7:00 PM (según disponibilidad)",
          extrasOpcional:
            "Hora extra $500 · Fotos +$500 · Pastel +$350 · Arreglo floral +$400",
          whatsappEtiqueta: "Adquirir Picnic por WhatsApp",
        },
      },
      {
        id: "quinta-boda-petit",
        titulo: "Boda Petit · Pacto para Siempre",
        enfoque: "Boda Petit · 50 Personas",
        badgeTipo: "diurno",
        descripcionEmotiva:
          "La celebración íntima definitiva de 'El Tiempo Que Nos Debemos': 50 invitados, menú de 4 tiempos, DJ, sesión de fotos y cada detalle resuelto para celebrar su compromiso hoy y volver cada año.",
        incluyeTekstCompleto:
          "Boda Petit Todo Incluido para 50 personas ($50,000 MXN total / $1,000 p/p · apartado $15,000 MXN, resto 1 semana antes), 4 hrs de evento, menú 4 tiempos con pastel y mesa de dulces, brindis, decoración completa, DJ y fotos.",
        incluyeLista: [
          "Renta del espacio y producción por 4 horas: montaje completo, limpieza, servicio de meseros, mesa de novios, manteles, centros y arco de globos o flores",
          "Menú 4 tiempos: 1) Ensalada, bruschetta o coctel de fruta · 2) Crema de champiñón o sopa de tortilla · 3) Pollo o lomo con guarnición · 4) Pastel (50p) + mesa de dulces",
          "Bienvenida con aguas de horchata y jamaica + brindis incluido para los 50 invitados",
          "DJ por 4 horas + sesión de fotos del evento + invitación digital personalizada y beneficio de aniversario en feb 2028",
        ],
        imagen: "/images/hoteles/quinta-exp-2.png",
        paqueteResumen: {
          precioPrincipal: "$50,000 MXN",
          precioDetalle: "Paquete 50 personas todo incluido ($1,000 MXN c/u)",
          apartado: "$15,000 MXN (resto 1 semana antes)",
          duracionHorarios: "4 hrs de evento · Producción Todo Incluido",
          whatsappEtiqueta: "Apartar Boda Petit por WhatsApp",
        },
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    pregunta:
      "¿Al firmar la hoja en recepción ya nos cobran la reservación de 2028?",
    respuesta:
      "No. Hoy únicamente reservan su experiencia seleccionada para febrero de 2027 (del 12 al 14 de febrero). La hoja personalizada que firman en recepción el día de su llegada no genera ningún cargo futuro automático: el hotel guarda las hojas para el próximo año y, si deciden regresar en febrero de 2028, se les otorga directamente el beneficio de 25% de tarifa preferencial y brindis de bienvenida.",
  },
  {
    pregunta: "¿Qué pasa si solo tenemos libre el domingo 14 de febrero?",
    respuesta:
      "Diseñamos alternativas específicamente para aprovechar que el 14 de febrero de 2027 cae en domingo. En CDMX (Frontera 49 en la Roma Norte y Centro Cultural Quinta Soledad en Tlalpan) y en Ajusco («Día de Pareja entre Bosque y Fuego») pueden vivir experiencias gastronómicas, de cabalgata o jardín sin requerir hospedaje; y para quienes prefieren quedarse, Tepoztlán ofrece esquemas con late checkout dominical a las 4:00 PM.",
  },
  {
    pregunta: "¿Cómo recibo el regalo para dárselo a mi pareja antes del viaje?",
    respuesta:
      "En cuanto quede confirmada tu reserva con nuestro Concierge vía WhatsApp, te daremos un link con su invitación personalizada para ese día. Podrás compartirle el enlace a tu pareja hoy mismo para sorprenderla antes de que llegue la fecha de su experiencia.",
  },
];

export function getHotelBySlug(slug: string): Hotel | undefined {
  return HOTELS.find((hotel) => hotel.slug === slug);
}

export function getOtherHotels(currentSlug: string): Hotel[] {
  return HOTELS.filter((hotel) => hotel.slug !== currentSlug);
}
