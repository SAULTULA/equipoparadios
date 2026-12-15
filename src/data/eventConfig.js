/**
 * CONFIGURACIÓN CENTRAL DEL EVENTO — "EQUIPO PARA DIOS"
 * ----------------------------------------------------
 * Editá este archivo para completar o actualizar los datos del evento
 * a medida que el equipo los vaya confirmando (fecha, lugar, horario, etc.).
 */

export const EVENT_CONFIG = {
  brandName: 'EQUIPO PARA DIOS',
  tagline: 'Amigos de la infancia · Unidos por la Fe',
  badge: 'EVENTO ESPECIAL · ABIERTA PARA TODO EL BARRIO',
  heroTitle: 'Una noche para volver al barrio y contar lo que Dios hizo',
  heroSubtitle:
    'No somos un ministerio ni una productora. Somos 7 amigos de la infancia que crecimos juntos, formamos nuestras familias y hoy nos volvemos a reunir para compartir música, palabra y testimonios reales del poder de Dios.',
  heroImage: '/images/CAMBIO.webp',
  teamHistoryImage: '/images/equipo.jpg',

  // Datos principales (estilo ticketera — fáciles de actualizar)
  logistics: {
    dateLabel: 'Fecha por confirmar (Fin de año 2026)',
    timeLabel: 'Horario por confirmar (Ej: 19:30 hs)',
    venueName: 'Barrio Pico de Oro — Espacio Público / Plaza',
    venueAddress: 'Dirección exacta por confirmar',
    city: 'Tu Ciudad / Barrio de la Infancia',
    mapUrl: 'https://maps.google.com',
    priceLabel: 'GRATIS',
    priceNote: 'Acceso libre para toda la familia',
  },

  // Botón de contacto / confirmación por WhatsApp (poné el número con código de país, ej: 54911...)
  whatsapp: {
    phoneNumber: '5491100000000',
    defaultMessage:
      '¡Hola! Quiero confirmar mi asistencia / recibir info del evento de Equipo para Dios 🙌',
  },

  // Los 7 integrantes (Line-up)
  members: [
    {
      id: 'norberto',
      name: 'Norberto Aquino',
      nickname: 'Norber',
      photo: '/images/norber.jpeg',
      role: 'Palabra & Testimonio',
      city: 'Por confirmar',
      bio: 'Amigo de toda la vida. Comparte su testimonio de transformación y una palabra directa al corazón.',
    },
    {
      id: 'emanuel',
      name: 'Emanuel Aquino',
      nickname: 'Ema',
      photo: '/images/ema.jpeg',
      role: 'Adoración & Música',
      city: 'Por confirmar',
      bio: 'Parte fundamental del equipo. Poniendo sus dones musicales al servicio de Dios para el barrio.',
    },
    {
      id: 'nicolas',
      name: 'Nicolás Cáceres',
      nickname: 'Nico',
      photo: '/images/nico.jpeg',
      role: 'Impulsor & Palabra',
      city: 'Por confirmar',
      bio: 'Impulsor del reencuentro tras confirmar en un sueño la visión del evento. Creyendo que Dios sigue haciendo milagros en nuestra gente.',
    },
    {
      id: 'marcelo',
      name: 'Marcelo Verón',
      nickname: 'Marce',
      photo: '/images/marce.jpeg',
      role: 'Testimonio & Servicio',
      city: 'Por confirmar',
      bio: 'Uno de los 7 amigos unidos por el propósito de llevar esperanza a cada familia.',
    },
    {
      id: 'emilio',
      name: 'Emilio Enriquez',
      nickname: 'Emilio',
      photo: '/images/emi.jpeg',
      role: 'Adoración & Testimonio',
      city: 'Por confirmar',
      bio: 'Convencido de que Dios no mira el pasado, sino que transforma cualquier historia para Su gloria.',
    },
    {
      id: 'luis',
      name: 'Luis Peres',
      nickname: 'Luis',
      photo: '/images/luis.jpeg',
      role: 'Música & Compañerismo',
      city: 'Por confirmar',
      bio: 'Sumando su vida y talento para que esta noche sea inolvidable en el barrio.',
    },
    {
      id: 'saul',
      name: 'Saúl Tula',
      nickname: 'Saúl',
      photo: '/images/saul.jpeg',
      role: 'Impulsor & Coordinación',
      city: 'Por confirmar',
      bio: 'Impulsor en conjunto del reencuentro, uniendo puentes a la distancia para adorar a Dios en la calle junto al equipo.',
    },
  ],

  // Cronograma tentativo (se puede ir rellenando)
  schedule: [
    {
      time: '19:30 hs',
      title: 'Recepción y Bienvenida',
      description: 'Encuentro con vecinos, amigos y familias del barrio.',
      status: 'Tentativo',
    },
    {
      time: '20:00 hs',
      title: 'Bloque de Alabanza y Adoración',
      description: 'Canturria pública y música en vivo para levantar el nombre de Dios.',
      status: 'Tentativo',
    },
    {
      time: '20:45 hs',
      title: 'Testimonios Reales',
      description: 'Historias de vida: cómo llegamos a Dios y cómo restauró nuestras familias.',
      status: 'Tentativo',
    },
    {
      time: '21:15 hs',
      title: 'Palabra Central & Oración',
      description: 'Un mensaje de fe, esperanza y oración por cada persona presente.',
      status: 'Tentativo',
    },
  ],

  // Videos / Reels del equipo (podés pegar links de YouTube o rutas de videos locales)
  videos: [
    {
      id: 'video-1',
      title: 'Invitación Oficial del Equipo',
      category: 'Adelanto',
      duration: '01:15',
      thumbnail: '/images/CAMBIO.webp',
      videoUrl: '', // Pegá acá el link de YouTube embed o ruta .mp4
      description: 'Un mensaje corto de los 7 amigos invitando a todo el barrio.',
    },
    {
      id: 'video-2',
      title: 'Ensayos & Canturria en Vivo',
      category: 'Música',
      duration: '02:30',
      thumbnail: '/images/equipo.jpg',
      videoUrl: '',
      description: 'Preparando las alabanzas que vamos a compartir esa noche.',
    },
    {
      id: 'video-3',
      title: 'Testimonios: Cómo llegamos a Dios',
      category: 'Testimonio',
      duration: '03:10',
      thumbnail: '/images/CAMBIO.webp',
      videoUrl: '',
      description: 'Historias reales de restauración en nuestras familias.',
    },
  ],

  // Preguntas frecuentes
  faqs: [
    {
      question: '¿Tiene algún costo la entrada?',
      answer:
        'No, es 100% libre y gratuito. Podés reservar tu pase simbólico en esta web para ayudarnos a calcular cuántas personas vamos a ser.',
    },
    {
      question: '¿Pertenece a alguna iglesia o ministerio en particular?',
      answer:
        'No es una campaña de un ministerio específico. Somos 7 amigos de la infancia que hoy caminamos con Dios y queremos compartir Su amor en el barrio donde crecimos.',
    },
    {
      question: '¿Puedo ir con mi familia y chicos?',
      answer:
        '¡Por supuesto! Es un encuentro pensado para toda la familia, vecinos y amigos.',
    },
    {
      question: '¿Qué pasa si todavía no están confirmados la fecha o el lugar exacto?',
      answer:
        'Estamos terminando de definir los últimos detalles. Dejá tu confirmación en el botón de "Reservar Pase Gratis" y te avisamos apenas esté cerrado.',
    },
  ],
};
