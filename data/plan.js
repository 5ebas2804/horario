/* Datos del plan de vacaciones. Este archivo se puede editar a mano.
   - Fechas en formato AAAA-MM-DD (hora de Colombia).
   - "material": texto (archivos del computador) o lista de links {txt, url}.
   - Tramos de correr: T = trotar, C = caminar, con minutos:segundos.
     "8x[T1:00 C1:30]" repite 8 veces lo que está entre corchetes.
     El calentamiento (5 min caminando rápido) y el enfriamiento (5 min caminando)
     los agrega la app sola: aquí va solo la parte del medio. */
window.PLAN = {
  // Carpeta donde están los archivos de Señales que no son links
  carpetaSenales: 'Desktop/SEBASTIAN/5 SEMESTRE/SEÑALES',

  // 1. Bloque de estudio de la mañana (4:30–6:30)
  estudio: [
    {"fecha":"2026-12-07","materia":"Señales","tema":"Armar el cronograma de vacaciones","material":"","lectura":"","hecho":true},
    {"fecha":"2026-12-08","materia":"Ing. de Software","tema":"Montar la máquina: Git, JDK 21, Node LTS, Postman, VS Code + extensiones, Angular CLI","material":[{"txt":"Codelab Máquina propia","url":"https://misovirtual.virtual.uniandes.edu.co/codelabs/ISIS2603_MaquinaPropia/index.html#0"}],"lectura":"","nota":"Festivo"},
    {"fecha":"2026-12-09","materia":"Señales","tema":"Cap 1 · Intro al curso + repaso de complejos","material":"intro (2).pdf · complementaria: introduccion.pptx","lectura":"1.0 y Mathematical Review (p. 71)"},
    {"fecha":"2026-12-10","materia":"Ing. de Software","tema":"Intro del curso + repaso HTML, CSS y JS","material":[{"txt":"S1C2","url":"https://marulix.github.io/diapositivas/ism/S1C2/#/"},{"txt":"HTML-CSS-JS","url":"https://marulix.github.io/diapositivas/ism/html-css-js/"}],"lectura":""},
    {"fecha":"2026-12-11","materia":"Señales","tema":"Cap 1 · Transformaciones de la variable, exponenciales y periódicas","material":"senbasicas (1).pdf","lectura":"1.1–1.3"},
    {"fecha":"2026-12-14","materia":"Señales","tema":"Cap 1 · Escalón e impulso unitarios + operaciones en tiempo discreto","material":"senbasicas (1).pdf · complementaria 1.pptx","lectura":"1.4"},
    {"fecha":"2026-12-15","materia":"Ing. de Software","tema":"TypeScript","material":[{"txt":"TypeScript","url":"https://marulix.github.io/diapositivas/ism/typescript/#/"}],"lectura":""},
    {"fecha":"2026-12-16","materia":"Señales","tema":"Tarea 1 (graficar, derivar e integrar señales)","material":"Tareas: hw1 (2).pdf","lectura":"","nota":"Puede tomar dos mañanas, tranqui"},
    {"fecha":"2026-12-17","materia":"Ing. de Software","tema":"Angular: componentes, módulos, servicios","material":[{"txt":"Angular","url":"https://marulix.github.io/diapositivas/ism/angular/#/"}],"lectura":""},
    {"fecha":"2026-12-18","materia":"Señales","tema":"Cap 1 · Sistemas y sus propiedades","material":"sisprop (2).pdf","lectura":"1.5–1.6"},
    {"fecha":"2026-12-21","materia":"Señales","tema":"Tarea 2 (propiedades de sistemas)","material":"Tareas: hw2 (1).pdf","lectura":""},
    {"fecha":"2026-12-22","materia":"Ing. de Software","tema":"Angular: router + armar a mano una vista de lista y detalle","material":[{"txt":"Router","url":"https://marulix.github.io/diapositivas/ism/router/#/"}],"lectura":""},
    {"fecha":"2026-12-23","materia":"Señales","tema":"Cap 2 · Suma de convolución (tiempo discreto)","material":"convolution (1).pdf · complementaria 2 - 2.pptx","lectura":"2.0–2.1"},
    {"fecha":"2026-12-28","materia":"Señales","tema":"Tarea 3 (convolución discreta)","material":"Tareas: hw3 (1).pdf","lectura":""},
    {"fecha":"2026-12-29","materia":"Ing. de Software","tema":"Backend con Spring Boot: arquitectura por capas","material":[{"txt":"Backend","url":"https://marulix.github.io/diapositivas/ism/backend/#/"}],"lectura":""},
    {"fecha":"2026-12-30","materia":"Señales","tema":"Cap 2 · Integral de convolución (tiempo continuo)","material":"convolutionc (1).pdf · complementaria 3.pptx","lectura":"2.2"},
    {"fecha":"2027-01-04","materia":"Señales","tema":"Cap 2 · Propiedades de sistemas LIT","material":"sispropLIT (1).pdf","lectura":"2.3–2.4"},
    {"fecha":"2027-01-05","materia":"Ing. de Software","tema":"API REST: recursos, verbos, códigos de estado","material":[{"txt":"API REST","url":"https://marulix.github.io/diapositivas/ism/api-rest/#/"}],"lectura":""},
    {"fecha":"2027-01-06","materia":"Señales","tema":"Tarea 4 (interconexiones LIT, estabilidad)","material":"Tareas: hw4 (1).pdf","lectura":""},
    {"fecha":"2027-01-07","materia":"Ing. de Software","tema":"Taller backend: tu primera entidad","material":[{"txt":"Taller backend","url":"https://marulix.github.io/diapositivas/ism/taller-backend/#/"},{"txt":"Crear recurso","url":"https://marulix.github.io/diapositivas/ism/crear-recurso/#/"}],"lectura":"","nota":"En R1 la primera entidad va sin IA: practícala a mano"},
    {"fecha":"2027-01-08","materia":"Señales","tema":"Problemas cap 2","material":"prob2.pdf","lectura":"Ejercicios básicos cap 2"},
    {"fecha":"2027-01-11","materia":"Señales","tema":"Cap 3 · Serie de Fourier de tiempo continuo","material":"Fseries (3).pdf · complementaria 4.pptx","lectura":"3.0–3.3","nota":"Festivo"},
    {"fecha":"2027-01-12","materia":"Ing. de Software","tema":"Persistencia (JPA, repositorios)","material":[{"txt":"Persistencia","url":"https://marulix.github.io/diapositivas/ism/persistencia/#/"}],"lectura":""},
    {"fecha":"2027-01-13","materia":"Señales","tema":"Intentar un examen 1 pasado, sin presión","material":"examenes 1 → e1.pdf","lectura":"","nota":"Solo para ver cómo vas"},
    {"fecha":"2027-01-14","materia":"Ing. de Software","tema":"Capa de servicios y reglas de negocio","material":[{"txt":"Servicios","url":"https://marulix.github.io/diapositivas/ism/servicios/#/"}],"lectura":""},
    {"fecha":"2027-01-15","materia":"Señales","tema":"Revisar el examen 1: qué salió y qué no","material":"","lectura":""},
    {"fecha":"2027-01-18","materia":"Señales","tema":"Cap 3 · SF: convergencia y propiedades","material":"Fseries (3).pdf · complementaria 5.pptx","lectura":"3.4–3.5"},
    {"fecha":"2027-01-19","materia":"Ing. de Software","tema":"Pruebas del backend + conectar back con front","material":[{"txt":"Pruebas","url":"https://marulix.github.io/diapositivas/ism/pruebas/#/"},{"txt":"Tutorial R2 API REST","url":"https://recursos-isis-2211.virtual.uniandes.edu.co/talleres/tutorial-back-r2-api-rest/#7-conectar-con-tu-front"}],"lectura":""},
    {"fecha":"2027-01-20","materia":"Señales","tema":"Tarea 5 (coeficientes de SF con propiedades)","material":"Tareas: hw5 (3).pdf","lectura":""},
    {"fecha":"2027-01-21","materia":"Ing. de Software","tema":"Pruebas del front + calidad (vistazo)","material":[{"txt":"Pruebas front","url":"https://marulix.github.io/diapositivas/ism/pruebas-front/#/"},{"txt":"Calidad","url":"https://marulix.github.io/diapositivas/ism/calidad/#/"}],"lectura":""},
    {"fecha":"2027-01-22","materia":"Señales","tema":"Cap 3 · Serie de Fourier de tiempo discreto (vistazo)","material":"DTFseries (1).pdf","lectura":"3.6–3.7","nota":"Opcional"}
  ],

  // 2. Correr desde cero: lunes, miércoles y viernes, ~6:30 am
  correr: {
    calentamiento: 5,   // min caminando rápido al inicio
    enfriamiento: 5,    // min caminando al final (luego los estiramientos)
    sinCarrera: ['2026-12-25', '2027-01-01'],
    semanas: [
      {"semana":1,"desde":"2026-12-07","hasta":"2026-12-13","texto":"8 × (1 min trotar + 1:30 caminar)","tramos":"8x[T1:00 C1:30]"},
      {"semana":2,"desde":"2026-12-14","hasta":"2026-12-20","texto":"6 × (1:30 trotar + 2 min caminar)","tramos":"6x[T1:30 C2:00]"},
      {"semana":3,"desde":"2026-12-21","hasta":"2026-12-27","texto":"2 × (1:30 trotar + 1:30 caminar) y luego 2 × (3 min trotar + 3 min caminar)","tramos":"2x[T1:30 C1:30] 2x[T3:00 C3:00]"},
      {"semana":4,"desde":"2026-12-28","hasta":"2027-01-03","texto":"3 trotar · 1:30 caminar · 5 trotar · 2:30 caminar · 3 trotar · 1:30 caminar · 5 trotar","tramos":"T3:00 C1:30 T5:00 C2:30 T3:00 C1:30 T5:00"},
      {"semana":5,"desde":"2027-01-04","hasta":"2027-01-10","texto":"3 × (5 min trotar + 3 min caminar)","tramos":"3x[T5:00 C3:00]"},
      {"semana":6,"desde":"2027-01-11","hasta":"2027-01-17","texto":"8 min trotar · 5 min caminar · 8 min trotar","tramos":"T8:00 C5:00 T8:00"},
      {"semana":7,"desde":"2027-01-18","hasta":"2027-01-24","texto":"20 min trotando seguido","tramos":"T20:00",
       "alternativa":{"texto":"Si cuesta: 2 × 10 min con 2 min caminando en medio","tramos":"T10:00 C2:00 T10:00"}}
    ]
  },

  // 3. Fuerza en casa: martes, jueves y sábado, ~15–20 min
  fuerza: {
    rondas: 3,
    descanso: 60,       // segundos entre rondas
    sinFuerza: ['2026-12-24', '2026-12-31'],
    fases: [
      {"nombre":"Semanas 1–2","desde":"2026-12-07","hasta":"2026-12-20"},
      {"nombre":"Semanas 3–4","desde":"2026-12-21","hasta":"2027-01-03"},
      {"nombre":"Semanas 5–7","desde":"2027-01-04","hasta":"2027-01-23"}
    ],
    // Un valor por fase. Número = repeticiones; "20 s" = tiempo; null = no se hace esa fase.
    ejercicios: [
      {"nombre":"Flexiones","nota":"de rodillas si no salen completas","valores":[8,10,12]},
      {"nombre":"Sentadillas","valores":[12,15,20]},
      {"nombre":"Plancha","valores":["20 s","30 s","45 s"]},
      {"nombre":"Zancadas","nota":"por pierna","valores":[8,10,12]},
      {"nombre":"Puente de glúteo","valores":[10,12,15]},
      {"nombre":"Plancha lateral","nota":"por lado","lados":true,"valores":[null,"20 s","30 s"]}
    ]
  },

  // 4. Estiramientos: al final de cada día de correr (~5 min)
  estiramientos: [
    {"nombre":"Cuádriceps de pie","segundos":30,"lados":["Pierna derecha","Pierna izquierda"]},
    {"nombre":"Isquiotibiales (pierna estirada sobre un escalón)","segundos":30,"lados":["Pierna derecha","Pierna izquierda"]},
    {"nombre":"Gemelos contra la pared","segundos":30,"lados":["Pierna derecha","Pierna izquierda"]},
    {"nombre":"Flexor de cadera (zancada con la rodilla en el piso)","segundos":30,"lados":["Lado derecho","Lado izquierdo"]},
    {"nombre":"Glúteo en \"figura 4\" (acostado)","segundos":30,"lados":["Lado derecho","Lado izquierdo"]}
  ]
};
