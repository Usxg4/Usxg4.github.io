import heroImage from "./assets/hero.jpg";
import aboutImage from "./assets/about.jpg";
import futbolzoneImage from "./assets/project-futbolzone.jpg";
import poemasImage from "./assets/project-poemas.jpg";
import fichaImage from "./assets/project-ficha.jpg";
import inventarioImage from "./assets/project-inventario.jpg";
import apiUsuariosImage from "./assets/project-api-usuarios.jpg";

export const profile = {
  name: "Euliser Andrés Urrego Usuga",
  shortName: "Euliser Urrego",
  role: "Desarrollador de software en formación",
  location: "Medellín, Colombia",
  email: "EAUU34629620@soy.sena.edu.co",
  github: "https://github.com/Usxg4",
  githubUser: "Usxg4",
};

export const navigation = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Formación", href: "#formacion" },
  { label: "Contacto", href: "#contacto" },
];

export const projects = [
  {
    id: "inventario",
    title: "Inventario de Productos",
    tag: "Proyecto full stack",
    description:
      "Sistema para gestionar el inventario de una tienda: CRUD completo, paginación, validación de datos, eliminación lógica y una API documentada con Swagger. La interfaz consume la API con Server y Client Components de Next.js.",
    stack: ["Next.js", "Express", "PostgreSQL"],
    role: "Desarrollo full stack",
    year: "2026",
    repo: "https://github.com/Usxg4/inventario-productos",
    image: inventarioImage,
    alt: "Panel de inventario con métricas, resumen de productos y catálogo",
    featured: true,
  },
  {
    id: "futbolzone",
    title: "FutbolZone",
    tag: "Proyecto de clase",
    description:
      "Página básica creada como proyecto final del programa. Practiqué estructura HTML, estilos CSS y navegación entre secciones.",
    stack: ["HTML", "CSS", "JavaScript"],
    role: "Práctica de clase",
    year: "2026",
    repo: "https://github.com/Usxg4/proyecto-final-FutbolZone",
    image: futbolzoneImage,
    alt: "Estadio de fútbol visto desde la tribuna",
    featured: false,
  },
  {
    id: "biblioteca",
    title: "Biblioteca de Poemas",
    tag: "Actividad de Node.js",
    description:
      "Ejercicio de consola en Node.js: menú para registrar, leer, editar y eliminar poemas usando archivos JSON.",
    stack: ["Node.js", "JavaScript", "JSON"],
    role: "Práctica de Node.js",
    year: "2026",
    repo: null,
    image: poemasImage,
    alt: "Pila de libros de poesía sostenida en una mano",
    featured: false,
  },
  {
    id: "ficha",
    title: "Ficha 3410945",
    tag: "Ejercicios",
    description:
      "Repositorio con ejercicios de clase: lógica, condicionales, ciclos, arreglos y funciones en JavaScript.",
    stack: ["JavaScript", "HTML", "Git"],
    role: "Práctica de fundamentos",
    year: "2025 - 2026",
    repo: "https://github.com/Usxg4/ficha-3410945",
    image: fichaImage,
    alt: "Código fuente en la pantalla de un portátil",
    featured: false,
  },
  {
    id: "api-usuarios",
    title: "API REST de Usuarios",
    tag: "Backend · Java",
    description:
      "Servicio para gestionar usuarios con Spring Boot y PostgreSQL: CRUD, filtro por prioridad y arquitectura por capas. Incluye datos iniciales idempotentes, colección de Postman y página de evidencia.",
    stack: ["Java", "Spring Boot", "JPA", "PostgreSQL"],
    role: "Desarrollo backend",
    year: "2026",
    repo: "https://github.com/Usxg4/springboot-usuarios-api",
    image: apiUsuariosImage,
    alt: "Página de evidencia de la API con el listado de usuarios y los endpoints",
    featured: false,
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    description: "En práctica",
    items: ["HTML", "CSS", "JavaScript", "Next.js", "React"],
  },
  {
    title: "Backend",
    description: "En práctica",
    items: ["Java", "Spring Boot", "Node.js", "Express", "PostgreSQL"],
  },
  {
    title: "Herramientas",
    description: "Uso diario",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export const timeline = [
  {
    period: "2025 - actualidad",
    title: "Análisis y Desarrollo de Software",
    place: "SENA, Medellín",
    description:
      "Formación en programación, desarrollo web y bases de datos. Actualmente en tercer trimestre, aprendiendo de cada actividad.",
  },
  {
    period: "2025 - 2026",
    title: "Prácticas de desarrollo web",
    place: "Actividades de clase",
    description:
      "Ejercicios con HTML, CSS, Flexbox, Grid, JavaScript, Next.js y Tailwind CSS; backend con Java, Spring Boot y PostgreSQL.",
  },
  {
    period: "2026",
    title: "Prácticas de Node.js",
    place: "Actividades de clase",
    description:
      "Ejercicios de JavaScript asíncrono, Express, formularios y manejo de archivos.",
  },
];

export const images = {
  hero: {
    src: heroImage,
    alt: "Composición arquitectónica en tonos azules y grises",
  },
  about: {
    src: aboutImage,
    alt: "Escritorio con portátil y monitor mostrando código",
  },
};
