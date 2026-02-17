const catalogo = [
  // Electrónica (25 registros)
  {
    id: 1,
    title: "Arduino Uno R3",
    description: "Placa de desarrollo para proyectos electrónicos básicos",
    category: "Electrónica",
    tags: ["arduino", "microcontrolador", "prototipo", "educativo"],
    price: 350,
    date: "2024-01-10"
  },
  {
    id: 2,
    title: "Raspberry Pi 4 Model B",
    description: "Computadora de placa única con 4GB RAM, ideal para servidores",
    category: "Electrónica",
    tags: ["raspberry", "microcomputador", "iot", "linux"],
    price: 2800,
    date: "2024-02-18"
  },
  {
    id: 3,
    title: "Sensor de temperatura DHT11",
    description: "Sensor digital para medir temperatura y humedad",
    category: "Electrónica",
    tags: ["sensor", "arduino", "iot", "temperatura"],
    price: 80,
    date: "2024-03-01"
  },
  {
    id: 4,
    title: "Kit de sensores 37 en 1",
    description: "Paquete completo con sensores para proyectos Arduino",
    category: "Electrónica",
    tags: ["arduino", "sensores", "kit", "prototipo"],
    price: 650,
    date: "2024-01-25"
  },
  {
    id: 5,
    title: "ESP32 WiFi Bluetooth",
    description: "Microcontrolador con WiFi y Bluetooth integrado",
    category: "Electrónica",
    tags: ["esp32", "wifi", "iot", "microcontrolador"],
    price: 220,
    date: "2024-02-28"
  },
  {
    id: 6,
    title: "Display LCD 16x2 I2C",
    description: "Pantalla de caracteres con interfaz I2C",
    category: "Electrónica",
    tags: ["pantalla", "arduino", "display", "i2c"],
    price: 120,
    date: "2024-03-12"
  },
  {
    id: 7,
    title: "Motor a pasos NEMA 17",
    description: "Motor paso a paso para proyectos de robótica",
    category: "Electrónica",
    tags: ["motor", "robótica", "arduino", "mecánica"],
    price: 450,
    date: "2024-01-30"
  },
  {
    id: 8,
    title: "Fuente de poder 12V 10A",
    description: "Fuente conmutada para proyectos de alta potencia",
    category: "Electrónica",
    tags: ["fuente", "poder", "alimentación", "industrial"],
    price: 580,
    date: "2024-02-05"
  },
  {
    id: 9,
    title: "Módulo RFID RC522",
    description: "Lector de tarjetas RFID para control de acceso",
    category: "Electrónica",
    tags: ["rfid", "arduino", "seguridad", "iot"],
    price: 95,
    date: "2024-03-20"
  },
  {
    id: 10,
    title: "Cámara OV7670",
    description: "Módulo de cámara VGA para proyectos de visión",
    category: "Electrónica",
    tags: ["cámara", "visión", "arduino", "foto"],
    price: 280,
    date: "2024-02-14"
  },
  {
    id: 11,
    title: "Breadboard 830 puntos",
    description: "Protoboard para prototipos electrónicos",
    category: "Electrónica",
    tags: ["protoboard", "prototipo", "arduino", "pruebas"],
    price: 60,
    date: "2024-03-08"
  },
  {
    id: 12,
    title: "Multímetro digital",
    description: "Medidor de voltaje, corriente y resistencia",
    category: "Electrónica",
    tags: ["medición", "herramienta", "diagnóstico", "electricidad"],
    price: 320,
    date: "2024-01-18"
  },
  {
    id: 13,
    title: "Kit de resistencias 1/4W",
    description: "Set de 500 resistencias de diferentes valores",
    category: "Electrónica",
    tags: ["componentes", "resistencias", "electrónica", "básico"],
    price: 90,
    date: "2024-02-22"
  },
  {
    id: 14,
    title: "Módulo Bluetooth HC-05",
    description: "Comunicación inalámbrica para proyectos",
    category: "Electrónica",
    tags: ["bluetooth", "arduino", "comunicación", "wireless"],
    price: 150,
    date: "2024-03-15"
  },
  {
    id: 15,
    title: "Sensor ultrasónico HC-SR04",
    description: "Medidor de distancia por ultrasonido",
    category: "Electrónica",
    tags: ["sensor", "distancia", "arduino", "robótica"],
    price: 70,
    date: "2024-02-01"
  },
  {
    id: 16,
    title: "Relé 4 canales 5V",
    description: "Módulo de 4 relés para control de cargas",
    category: "Electrónica",
    tags: ["relé", "control", "arduino", "automatización"],
    price: 130,
    date: "2024-03-25"
  },
  {
    id: 17,
    title: "Arduino Nano V3",
    description: "Versión compacta del Arduino Uno",
    category: "Electrónica",
    tags: ["arduino", "microcontrolador", "nano", "compacto"],
    price: 180,
    date: "2024-01-12"
  },
  {
    id: 18,
    title: "Sensor de gas MQ-135",
    description: "Detección de gases contaminantes",
    category: "Electrónica",
    tags: ["sensor", "gas", "calidad-aire", "iot"],
    price: 110,
    date: "2024-02-19"
  },
  {
    id: 19,
    title: "Joystick analógico",
    description: "Módulo con 2 ejes y botón pulsador",
    category: "Electrónica",
    tags: ["joystick", "control", "arduino", "gaming"],
    price: 65,
    date: "2024-03-05"
  },
  {
    id: 20,
    title: "Matriz LED 8x8 MAX7219",
    description: "Matriz de LEDs con controlador integrado",
    category: "Electrónica",
    tags: ["led", "matriz", "display", "arduino"],
    price: 140,
    date: "2024-01-28"
  },
  {
    id: 21,
    title: "Servomotor SG90",
    description: "Micro servo para proyectos pequeños",
    category: "Electrónica",
    tags: ["servo", "motor", "robótica", "mecánica"],
    price: 85,
    date: "2024-02-09"
  },
  {
    id: 22,
    title: "Módulo RTC DS3231",
    description: "Reloj de tiempo real con precisión",
    category: "Electrónica",
    tags: ["rtc", "tiempo", "arduino", "reloj"],
    price: 75,
    date: "2024-03-18"
  },
  {
    id: 23,
    title: "Cable Dupont 40 piezas",
    description: "Set de cables jumper para prototipos",
    category: "Electrónica",
    tags: ["cables", "conexiones", "arduino", "prototipo"],
    price: 45,
    date: "2024-02-24"
  },
  {
    id: 24,
    title: "Sensor de huella digital",
    description: "Módulo óptico para reconocimiento de huellas",
    category: "Electrónica",
    tags: ["biométrico", "seguridad", "arduino", "acceso"],
    price: 480,
    date: "2024-01-15"
  },
  {
    id: 25,
    title: "Potenciometro lineal 10k",
    description: "Resistencia variable para control analógico",
    category: "Electrónica",
    tags: ["potenciometro", "analógico", "control", "componente"],
    price: 25,
    date: "2024-03-22"
  },

  // Educación (20 registros)
  {
    id: 26,
    title: "Curso de Desarrollo Web",
    description: "Aprende HTML, CSS y JavaScript desde cero",
    category: "Educación",
    tags: ["web", "frontend", "javascript", "programación"],
    price: 1200,
    date: "2024-02-15"
  },
  {
    id: 27,
    title: "Python para principiantes",
    description: "Curso completo de programación con Python",
    category: "Educación",
    tags: ["python", "programación", "backend", "principiantes"],
    price: 950,
    date: "2024-03-02"
  },
  {
    id: 28,
    title: "React desde cero",
    description: "Aprende a crear interfaces con React",
    category: "Educación",
    tags: ["react", "frontend", "javascript", "web"],
    price: 1500,
    date: "2024-01-20"
  },
  {
    id: 29,
    title: "Curso de Arduino avanzado",
    description: "Proyectos prácticos con Arduino",
    category: "Educación",
    tags: ["arduino", "electrónica", "programación", "robótica"],
    price: 1100,
    date: "2024-02-28"
  },
  {
    id: 30,
    title: "Machine Learning básico",
    description: "Introducción al aprendizaje automático",
    category: "Educación",
    tags: ["ml", "ia", "python", "datascience"],
    price: 2800,
    date: "2024-03-10"
  },
  {
    id: 31,
    title: "Base de datos SQL",
    description: "Aprende SQL desde cero",
    category: "Educación",
    tags: ["sql", "bases-datos", "backend", "programación"],
    price: 800,
    date: "2024-01-08"
  },
  {
    id: 32,
    title: "Diseño UI/UX",
    description: "Principios de diseño de interfaces",
    category: "Educación",
    tags: ["diseño", "ui", "ux", "frontend"],
    price: 1300,
    date: "2024-02-12"
  },
  {
    id: 33,
    title: "Node.js avanzado",
    description: "Backend profesional con Node",
    category: "Educación",
    tags: ["nodejs", "backend", "javascript", "servidor"],
    price: 1600,
    date: "2024-03-15"
  },
  {
    id: 34,
    title: "Electrónica digital",
    description: "Fundamentos de electrónica digital",
    category: "Educación",
    tags: ["electrónica", "digital", "circuitos", "teoría"],
    price: 750,
    date: "2024-01-22"
  },
  {
    id: 35,
    title: "Curso de IoT",
    description: "Internet de las cosas con ESP32",
    category: "Educación",
    tags: ["iot", "esp32", "arduino", "wifi"],
    price: 1400,
    date: "2024-02-05"
  },
  {
    id: 36,
    title: "Git y GitHub",
    description: "Control de versiones para desarrolladores",
    category: "Educación",
    tags: ["git", "github", "colaboración", "programación"],
    price: 600,
    date: "2024-03-20"
  },
  {
    id: 37,
    title: "Inglés técnico para programadores",
    description: "Vocabulario técnico en inglés",
    category: "Educación",
    tags: ["inglés", "idiomas", "técnico", "comunicación"],
    price: 900,
    date: "2024-01-30"
  },
  {
    id: 38,
    title: "Scrum y metodologías ágiles",
    description: "Gestión de proyectos ágiles",
    category: "Educación",
    tags: ["scrum", "ágil", "proyectos", "metodología"],
    price: 700,
    date: "2024-02-18"
  },
  {
    id: 39,
    title: "Robótica educativa",
    description: "Introducción a la robótica con Arduino",
    category: "Educación",
    tags: ["robótica", "arduino", "educativo", "mecánica"],
    price: 1100,
    date: "2024-03-05"
  },
  {
    id: 40,
    title: "Blockchain y criptomonedas",
    description: "Fundamentos de blockchain",
    category: "Educación",
    tags: ["blockchain", "cripto", "web3", "finanzas"],
    price: 2200,
    date: "2024-01-15"
  },
  {
    id: 41,
    title: "Curso de fotografía digital",
    description: "Técnicas fotográficas y edición",
    category: "Educación",
    tags: ["foto", "edición", "cámara", "arte"],
    price: 950,
    date: "2024-02-22"
  },
  {
    id: 42,
    title: "Marketing digital",
    description: "Estrategias de marketing online",
    category: "Educación",
    tags: ["marketing", "seo", "redes", "publicidad"],
    price: 850,
    date: "2024-03-12"
  },
  {
    id: 43,
    title: "Excel avanzado",
    description: "Fórmulas, tablas dinámicas y macros",
    category: "Educación",
    tags: ["excel", "office", "datos", "análisis"],
    price: 650,
    date: "2024-02-01"
  },
  {
    id: 44,
    title: "Ciberseguridad básica",
    description: "Principios de seguridad informática",
    category: "Educación",
    tags: ["seguridad", "hacking", "redes", "protección"],
    price: 1700,
    date: "2024-03-25"
  },
  {
    id: 45,
    title: "Diseño 3D con Blender",
    description: "Modelado 3D desde cero",
    category: "Educación",
    tags: ["3d", "blender", "diseño", "modelado"],
    price: 1300,
    date: "2024-01-28"
  },

  // Robótica (15 registros)
  {
    id: 46,
    title: "Kit Robot móvil 4WD",
    description: "Robot con 4 ruedas para exploración",
    category: "Robótica",
    tags: ["robot", "móvil", "arduino", "4wd"],
    price: 1200,
    date: "2024-02-10"
  },
  {
    id: 47,
    title: "Brazo robótico 6 DOF",
    description: "Brazo robótico con 6 grados de libertad",
    category: "Robótica",
    tags: ["brazo", "robótico", "mecánica", "control"],
    price: 3500,
    date: "2024-03-08"
  },
  {
    id: 48,
    title: "Kit seguidor de línea",
    description: "Robot que sigue líneas negras",
    category: "Robótica",
    tags: ["robot", "seguidor", "arduino", "sensores"],
    price: 850,
    date: "2024-01-17"
  },
  {
    id: 49,
    title: "Chasis para robot 2WD",
    description: "Base metálica con 2 motores",
    category: "Robótica",
    tags: ["chasis", "robot", "mecánica", "estructura"],
    price: 420,
    date: "2024-02-25"
  },
  {
    id: 50,
    title: "Controlador de motores L298N",
    description: "Puente H para control de motores DC",
    category: "Robótica",
    tags: ["motor", "controlador", "arduino", "puente-h"],
    price: 95,
    date: "2024-03-14"
  },
  {
    id: 51,
    title: "Kit robot hexápodo",
    description: "Robot con 6 patas programable",
    category: "Robótica",
    tags: ["robot", "hexápodo", "arduino", "caminante"],
    price: 2800,
    date: "2024-01-05"
  },
  {
    id: 52,
    title: "Llanta para robot 65mm",
    description: "Par de llantas con encaje para motor",
    category: "Robótica",
    tags: ["llanta", "rueda", "mecánica", "robot"],
    price: 140,
    date: "2024-02-15"
  },
  {
    id: 53,
    title: "Sensor de obstáculos infrarrojo",
    description: "Detector de obstáculos para robots",
    category: "Robótica",
    tags: ["sensor", "obstáculos", "infrarrojo", "robot"],
    price: 60,
    date: "2024-03-22"
  },
  {
    id: 54,
    title: "Kit robot explorador",
    description: "Robot con cámara para exploración",
    category: "Robótica",
    tags: ["robot", "explorador", "cámara", "wifi"],
    price: 2100,
    date: "2024-02-03"
  },
  {
    id: 55,
    title: "Mini robot sumo",
    description: "Robot para competencias de sumo",
    category: "Robótica",
    tags: ["robot", "sumo", "arduino", "competencia"],
    price: 980,
    date: "2024-01-20"
  },
  {
    id: 56,
    title: "Kit de poleas y bandas",
    description: "Sistema de transmisión mecánica",
    category: "Robótica",
    tags: ["mecánica", "poleas", "transmisión", "robot"],
    price: 230,
    date: "2024-03-01"
  },
  {
    id: 57,
    title: "Sensor de inclinación",
    description: "Detección de ángulos y movimientos",
    category: "Robótica",
    tags: ["sensor", "inclinación", "arduino", "movimiento"],
    price: 75,
    date: "2024-02-18"
  },
  {
    id: 58,
    title: "Kit robot humanoide",
    description: "Robot con forma humanoide programable",
    category: "Robótica",
    tags: ["robot", "humanoide", "servos", "arduino"],
    price: 4200,
    date: "2024-01-12"
  },
  {
    id: 59,
    title: "Soporte para servomotor",
    description: "Estructura metálica para montaje",
    category: "Robótica",
    tags: ["soporte", "servo", "mecánica", "estructura"],
    price: 110,
    date: "2024-03-10"
  },
  {
    id: 60,
    title: "Encoder óptico para motor",
    description: "Medición de velocidad y posición",
    category: "Robótica",
    tags: ["encoder", "motor", "sensor", "control"],
    price: 180,
    date: "2024-02-28"
  },

  // Programación y Desarrollo (10 registros)
  {
    id: 61,
    title: "Licencia IDE Arduino",
    description: "Entorno de desarrollo para Arduino",
    category: "Programación",
    tags: ["arduino", "ide", "software", "programación"],
    price: 0,
    date: "2024-03-15"
  },
  {
    id: 62,
    title: "Visual Studio Code",
    description: "Editor de código multiplataforma",
    category: "Programación",
    tags: ["editor", "vscode", "programación", "software"],
    price: 0,
    date: "2024-02-20"
  },
  {
    id: 63,
    title: "Plugin SEO para WordPress",
    description: "Optimización para buscadores",
    category: "Programación",
    tags: ["web", "seo", "wordpress", "plugin"],
    price: 590,
    date: "2024-01-25"
  },
  {
    id: 64,
    title: "Tema React para ecommerce",
    description: "Plantilla profesional para tiendas online",
    category: "Programación",
    tags: ["react", "ecommerce", "frontend", "tema"],
    price: 890,
    date: "2024-03-05"
  },
  {
    id: 65,
    title: "API de reconocimiento facial",
    description: "Acceso a API de visión por computadora",
    category: "Programación",
    tags: ["api", "ia", "reconocimiento", "visión"],
    price: 1500,
    date: "2024-02-08"
  },
  {
    id: 66,
    title: "Base de datos MongoDB",
    description: "Licencia comercial MongoDB",
    category: "Programación",
    tags: ["base-datos", "nosql", "mongodb", "backend"],
    price: 0,
    date: "2024-01-30"
  },
  {
    id: 67,
    title: "Script de automatización",
    description: "Script Python para tareas repetitivas",
    category: "Programación",
    tags: ["python", "automatización", "script", "backend"],
    price: 450,
    date: "2024-03-18"
  },
  {
    id: 68,
    title: "Plantilla HTML5",
    description: "Página web responsive básica",
    category: "Programación",
    tags: ["html", "css", "frontend", "plantilla"],
    price: 290,
    date: "2024-02-12"
  },
  {
    id: 69,
    title: "Librería de gráficos",
    description: "Componentes para visualización de datos",
    category: "Programación",
    tags: ["gráficos", "javascript", "visualización", "frontend"],
    price: 750,
    date: "2024-03-22"
  },
  {
    id: 70,
    title: "Curso completo full-stack",
    description: "Paquete completo: frontend + backend",
    category: "Programación",
    tags: ["fullstack", "javascript", "web", "programación"],
    price: 3200,
    date: "2024-01-08"
  }
];

module.exports = catalogo;