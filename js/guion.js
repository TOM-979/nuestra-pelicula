/* GUION: todos los textos y archivos de la película. Edita aquí, no en pelicula.js. */
window.GUION = {
  // Desde qué día se cuentan los "días de rodaje" (año, mes 0-11, día).
  estreno: [2025, 11, 1],

  // Parte 2: el corto de plastilina. Cada acto anima sus fotos como stop motion.
  plastilina: [
    { t: "Los patitos", d: "Uno camina adelante. El otro decide por dónde.", color: "amarillo", fotos: ["pato1", "pato2", "pato3"] },
    { t: "Los ajíes", d: "Pican igual que tus berrinches.", color: "rojo", fotos: ["aji1", "aji2", "aji3"] },
    { t: "Los caracoles", d: "Lentos, pero siempre llegan juntos.", color: "cafe", fotos: ["caracol1", "caracol2"] },
    { t: "Las ratitas", d: "No ensayaron. Se nota. Las queremos.", color: "morado", fotos: ["michi1", "michi2"] },
    { t: "El elenco completo", color: "verde", fotos: ["elenco1", "elenco2", "elenco3"],
      cita: ["Solo quiero decir q fue un super lindo y divertido, más cuando hicimos sobre las animaciones con la plastilina", "Soy muy feli a su lado, lo quiero mucho"],
      autora: "Luciana, al terminar el rodaje" },
  ],

  // Parte 3: postales. h: 1 significa foto horizontal.
  postales: [
    { f: "p01", t: "La selfie que no salió seria" },
    { f: "p02", t: "Tu risa tapada. Igual se escuchó." },
    { f: "p03", t: "El arco de luces" },
    { f: "p04", t: "El túnel de colores" },
    { f: "p05", t: "El mar, con cactus de testigos", h: 1 },
    { f: "p06", t: "La ciudad de noche", h: 1 },
    { f: "p07", t: "Hasta las sombras hacen corazones" },
    { f: "p08", t: "El viaje azul" },
    { f: "p09", t: "El michi, supervisando", h: 1 },
    { f: "p10", t: "El perezoso navideño" },
    { f: "p11", t: "Descanso de artista" },
    { f: "p12", t: "El beso detrás de la mano", h: 1 },
  ],

  chat: [
    { de: "tom", texto: "(mi primer mensaje)", nota: "Enviado. Ni siquiera visto." },
    { tarjeta: "Tres semanas después" },
    { de: "ella", texto: "Holaaa" },
    { de: "ella", texto: "Por fin pude entrar a mi ig" },
    { de: "ella", texto: "q tal?" },
    { de: "ella", texto: "De dónde me habías dicho q eras?" },
    { de: "tom", texto: "Buenas noches jsjsja" },
    { de: "tom", texto: "Ps aquí con sueño lvd, usted qué tal su día y la chamba?" },
    { de: "tom", texto: "Te suena?" },
    { de: "ella", texto: "Hablamos por Whatsapp?" },
  ],

  subtitulos: [
    "[Exterior. De noche.]",
    "Salimos sin ningún plan serio.",
    "Volvimos tardísimo.",
    "Nadie pidió repetir la toma. Yo sí.",
  ],

  carrete: [
    { f: "f03", t: "Los legos", d: "Dos personas, cero manuales entendidos." },
    { f: "f26", t: "El resultado", d: "Salieron los dos. Quedaron bien." },
    { f: "f22", t: "Hora de comer", d: "Las papas también pidieron salir en cámara." },
    { f: "f19", t: "Caminando", d: "Mirábamos el piso para no mirarnos tanto." },
    { f: "f04", t: "Las manos", d: "La tuya, la mía y ningún apuro." },
    { f: "f09", t: "Corazón, toma uno", d: "Con un árbol de extra." },
    { f: "f23", t: "Corazón, toma dos", d: "Ahora con luces." },
    { f: "f18", t: "Luz azul", d: "Midiendo manos. Ganó la mía." },
    { f: "f17", t: "Te tapaste", d: "Igual saliste bonita." },
    { f: "f21", t: "Cachete con cachete", d: "Mi ángulo favorito eres tú al lado." },
    { f: "f20", t: "Los actores de reparto", d: "Pequeños, raros y nuestros." },
    { f: "f05", t: "Esa esquina", d: "Muchos afiches, y yo mirando a otro lado." },
  ],

  llamada: { nombre: "Lu<3", segundos: 3 * 3600 + 15 * 60 + 1, fotos: ["f08", "f12", "f14"],
    // Frase que aparece cuando el reloj termina de contar.
    fin: "Tres horas con quince. Y ninguno quería colgar." },

  detras: [
    ["f07", "TOM_979 y PequeNoob, armados"],
    ["f15", "nunuluu bajo tierra"],
    ["f10", "Función doble en Rave"],
    ["f13", "Posando en la nieve"],
    ["f16", "Ella dando instrucciones"],
    ["f27", "La mina, otra vez"],
  ],

  tomas: [
    { v: "v1", t: "Salida con sol", d: "Tú, el celular y muchísimo sol." },
    { v: "v2", t: "Stumble Guys", d: "Jugando a no caernos." },
    { v: "v3", t: "Cámara escondida", d: "Hasta que miraste a la cámara." },
    { v: "v5", t: "Las manos", d: "Caminando sin soltarnos." },
  ],

  creditos: [
    ["Actores de reparto", "Dos patitos y compañía"],
    ["Protagonista", "Luciana"],
    ["La que tardó tres semanas en contestar", "Luciana"],
    ["Los ojos cafés del reparto", "Luciana"],
    ["La risa que se escapa sin permiso", "Luciana"],
    ["Berrinches que igual se extrañan", "Peque"],
    ["Cara seria que no asusta a nadie", "Peque"],
    ["Compañera de minas y caídas", "nunuluu"],
    ["Puntería (es un decir)", "PequeNoob"],
    ["La voz de las tres horas", "Lu<3"],
    ["Ingeniería de legos", "Los dos, sin manual"],
    ["Paseos que terminaban en otro plan", "Tom y Peque"],
    ["Lirios", "Solo para ella"],
    ["Gato en pantalla", "Naru"],
    ["Mi lugar seguro", "Tú"],
  ],

  estrenos: [
    { id: "playa", t: "La playa 2", d: "Mismo elenco. Esta vez llegamos a tiempo (mentira).", color: "ambar" },
    { id: "flores", t: "Las flores que debo", d: "Lirios en la mano, no en una pantalla.", color: "vino" },
    { id: "consola", t: "Noche de Play", d: "Yo pongo la consola. Tú, los reclamos.", color: "azul" },
    { id: "vacaciones", t: "Vacaciones juntos", d: "Sin kilómetros de por medio.", color: "verde" },
  ],
};
