export let notes = [
  {
    id: 1,
    titulo: "Cálculo Diferencial - Apuntes completos",
    autor: "Juan Pérez",
    resumen: "Resumen completo de límites, derivadas, reglas de derivación y aplicaciones.",
    descargas: 42,
    rating: 5,
    guardado: true,
    facultad: "Ingeniería",
    semestre: "1",
    tipo: "Apunte"
  },
  {
    id: 2,
    titulo: "Programación en JavaScript - Guía de estudio",
    autor: "María Gómez",
    resumen: "Conceptos básicos, variables, funciones, ciclos y ejemplos prácticos.",
    descargas: 15,
    rating: 4,
    guardado: false,
    facultad: "Ingeniería",
    semestre: "2",
    tipo: "Guía"
  },
  {
    id: 3,
    titulo: "Cálculo Integral - Resumen para parciales",
    autor: "Santiago Rojas",
    resumen: "Integrales definidas e indefinidas, métodos de integración y ejercicios resueltos.",
    descargas: 28,
    rating: 5,
    guardado: false,
    facultad: "Ingeniería",
    semestre: "2",
    tipo: "Apunte"
  },
  {
    id: 4,
    titulo: "Física Mecánica - Guía de ejercicios",
    autor: "Valentina Torres",
    resumen: "Dinámica, cinemática, leyes de Newton y problemas típicos de parciales.",
    descargas: 10,
    rating: 4,
    guardado: false,
    facultad: "Física",
    semestre: "1",
    tipo: "Guía"
  },
  {
    id: 5,
    titulo: "Matemáticas Discretas - Teoría y práctica",
    autor: "Carlos Muñoz",
    resumen: "Lógica proposicional, conjuntos, combinatoria y grafos.",
    descargas: 57,
    rating: 5,
    guardado: true,
    facultad: "Sistemas",
    semestre: "3",
    tipo: "Apunte"
  },
  {
    id: 6,
    titulo: "POO en Java - Talleres resueltos",
    autor: "Laura Sánchez",
    resumen: "Clases, objetos, herencia, polimorfismo y talleres explicados paso a paso.",
    descargas: 33,
    rating: 4,
    guardado: false,
    facultad: "Sistemas",
    semestre: "2",
    tipo: "Taller"
  },
  {
    id: 7,
    titulo: "Estadística Descriptiva - Apuntes para examen",
    autor: "Daniel Ruiz",
    resumen: "Medidas de tendencia central, dispersión, gráficos y ejercicios.",
    descargas: 19,
    rating: 4,
    guardado: false,
    facultad: "Economía",
    semestre: "1",
    tipo: "Apunte"
  },
  {
    id: 8,
    titulo: "Base de Datos - Modelo entidad relación",
    autor: "Ana Rodríguez",
    resumen: "Conceptos fundamentales, diagramas y normalización.",
    descargas: 22,
    rating: 4,
    guardado: false,
    facultad: "Sistemas",
    semestre: "3",
    tipo: "Guía"
  },
  {
    id: 9,
    titulo: "Filosofía - Ensayo crítico",
    autor: "Carlos López",
    resumen: "Ensayo argumentativo sobre filosofía moderna.",
    descargas: 12,
    rating: 3,
    guardado: false,
    facultad: "Humanidades",
    semestre: "1",
    tipo: "Ensayo"
  },
  {
    id: 10,
    titulo: "Álgebra Lineal - Ejercicios de matrices",
    autor: "Mateo Herrera",
    resumen: "Multiplicación de matrices, determinantes, rango y sistemas lineales.",
    descargas: 45,
    rating: 5,
    guardado: true,
    facultad: "Ingeniería",
    semestre: "2",
    tipo: "Taller"
  }
];

export let notificaciones = [
  {
    tipo: "valoracion",
    mensaje: "Valoraste 'Álgebra Lineal - Ejercicios de matrices' con 5 estrellas.",
    fecha: "Hace 1 hora"
  },
  {
    tipo: "descarga",
    mensaje: "Descargaste 'Cálculo Diferencial - Apuntes completos'.",
    fecha: "Hace 3 horas"
  },
  {
    tipo: "nuevo",
    mensaje: "Nuevo apunte disponible: 'Programación en JavaScript - Guía de estudio'.",
    fecha: "Ayer"
  },
  {
    tipo: "recomendacion",
    mensaje: "Según tus descargas, te puede interesar 'POO en Java - Talleres resueltos'.",
    fecha: "Hace 2 días"
  }
];
