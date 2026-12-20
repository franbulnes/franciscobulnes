import topsortCampaigns from './assets/projects/topsort-campaigns.webp?progressive';
import topsortPreviousBrand from './assets/projects/topsort-previous-brand.webp?progressive';
import topsortMoodboard from './assets/projects/topsort-moodboard.webp?progressive';
import topsortComponents from './assets/projects/topsort-components.webp?progressive';
import topsortExperience from './assets/projects/topsort-experience.webp?progressive';
import topsortLogo from './assets/projects/topsort-logo.webp';
import topsortCover from './assets/projects/topsort-cover.webp?progressive';
import topsortBrand from './assets/projects/topsort-brand.webp?progressive';
import topsortDashboard from './assets/projects/topsort-dashboard.webp?progressive';
import justoCover from './assets/projects/justo-cover.webp?progressive';
import justoLogo from './assets/projects/justo-logo.webp';
import justoSocialGrid from './assets/projects/justo-social-grid.webp?progressive';
import justoWebsite from './assets/projects/justo-website.mp4';
import justoWebsitePoster from './assets/projects/justo-website-poster.webp';
import justoStandaloneApp from './assets/projects/justo-standalone-app.mp4';
import justoStandaloneAppPoster from './assets/projects/justo-standalone-app-poster.webp';
import justoKiosk from './assets/projects/justo-kiosk.mp4';
import justoKioskPoster from './assets/projects/justo-kiosk-poster.webp';
import cornershopCover from './assets/projects/cornershop-cover.webp?progressive';
import cornershopLogo from './assets/projects/cornershop-logo.webp';
import cornershopFlow from './assets/projects/cornershop-flow.webp?progressive';
import cornershopVerification from './assets/projects/cornershop-verification.gif?progressive';
import cornershopSpid from './assets/projects/cornershop-spid.webp?progressive';
import auroraLogo from './assets/projects/aurora-logo.webp';
import auroraCover from './assets/projects/aurora-cover.webp?progressive';
import auroraChange from './assets/projects/aurora-change.webp?progressive';
import auroraTrip from './assets/projects/aurora-trip.webp?progressive';
import auroraPhone from './assets/projects/aurora-phone.mp4';
import auroraPhonePoster from './assets/projects/aurora-phone-poster.webp';
import auroraDesktop from './assets/projects/aurora-imac.mp4';
import auroraDesktopPoster from './assets/projects/aurora-imac-poster.webp';
import auroraCoverEn from './assets/projects/aurora-cover-en.webp?progressive';
import auroraChangeEn from './assets/projects/aurora-change-en.webp?progressive';
import auroraTripEn from './assets/projects/aurora-trip-en.webp?progressive';
import auroraPhoneEn from './assets/projects/aurora-phone-en.mp4';
import auroraPhonePosterEn from './assets/projects/aurora-phone-poster-en.webp';
import auroraDesktopEn from './assets/projects/aurora-imac-en.mp4';
import auroraDesktopPosterEn from './assets/projects/aurora-imac-poster-en.webp';

const auroraProject = {
  id: 'aurora',
  title: 'Aurora',
  year: '2026',
  logo: auroraLogo,
};

const auroraPhoneVideo = { device: 'phone', src: auroraPhone, poster: auroraPhonePoster, width: 792, height: 1512 };
const auroraDesktopVideo = { device: 'imac', src: auroraDesktop, poster: auroraDesktopPoster, width: 1920, height: 1080 };

const auroraEs = {
  ...auroraProject,
  category: 'Diseño de producto y accesibilidad en salud',
  skills: ['UX/UI', 'Diseño de interacción', 'Accesibilidad', 'Prototipado', 'Front-end'],
  cover: { image: auroraCover, alt: 'Aurora y la guía de preparación de Elena en un celular' },
  website: { label: 'Probar Aurora con datos de ejemplo', href: 'https://franciscobulnes.cl/aurora/' },
  body: 'Si me operan el 12 de enero a las 8:30 de la mañana y tengo que dejar de comer ocho horas antes, ¿a qué hora es mi última comida? Con esa pregunta empecé a diseñar Aurora, una guía para preparar una cirugía ambulatoria. Quería que alguien que usa poco el celular pudiera abrir su guía y leer directamente “Desde las 00:30 del 12 de enero sin comer”.',
  sections: [
    {
      anchor: 'guia',
      title: 'El próximo paso',
      paragraphs: [
        'Mi primera idea fue una agenda semanal. El problema aparecía si Elena abría la guía el día antes de su cirugía. ¿Cómo iba a saber que tenía que volver a la semana anterior para encontrar una indicación que le quedaba pendiente?',
        'Decidí darle el primer espacio de la pantalla a esa tarea. Al marcarla como hecha, se tacha y se abre la siguiente. Dejé el resto de los pasos en orden, con la hora siempre visible, para que fuera fácil volver atrás si se equivocaba.',
      ],
      video: { ...auroraPhoneVideo, caption: 'La preparación de Elena en el celular, desde el primer paso hasta la coordinación del traslado con Rosa.' },
    },
    {
      anchor: 'fecha',
      title: 'Cambio de fecha',
      paragraphs: [
        'Al mover la cirugía de Elena al día siguiente a las 10:00, también cambiaban las horas que ya podía haber anotado. Diseñé un aviso con las dos fechas y llevé la comparación a cada paso. Así, al revisar la hora de llegada, podía ver que había pasado de las 6:30 a las 8:00 sin tener que buscar el mensaje original.',
      ],
      image: { image: auroraChange, alt: 'El ayuno cambia de las 00:30 a las 02:00 y la llegada de las 06:30 a las 08:00 del día siguiente.', caption: 'Detalle de dos pasos que se recalculan al reprogramar la cirugía.' },
    },
    {
      anchor: 'traslado',
      title: 'Quién la acompaña',
      paragraphs: [
        'Para Rosa, la hija de Elena, la pregunta era otra. ¿A qué hora tenemos que salir de la casa? En su versión de la guía puse el traslado primero. Al elegir entre auto, bus o caminata, cambia la hora de salida y se mantiene la de llegada.',
        'Dejé los pasos en modo de lectura para que solo Elena pudiera confirmar lo que había hecho. También separé el resumen que se puede compartir de los archivos del centro. El código de acceso y los documentos quedan fuera del resumen.',
      ],
      image: { image: auroraTrip, alt: 'Guía de Rosa junto al mapa con las opciones de transporte, la salida de casa y la llegada al centro.', caption: 'La vista de acompañante y la planificación del viaje con tiempos simulados.' },
    },
    {
      anchor: 'enfermeria',
      title: 'Enfermería',
      paragraphs: [
        'Para diseñar el tablero de enfermería partí de una decisión que el equipo tenía que tomar al empezar el día. ¿A quién conviene llamar primero? Destaqué a las personas a menos de 24 horas de su cirugía que todavía tenían un paso crítico sin confirmar.',
        'Separé lo que marcó el paciente de lo que revisó enfermería. Cuando Isabel confirma su último paso crítico, por ejemplo, su caso pasa a Resueltos aunque todavía le queden otras tareas. El equipo puede seguir los mismos casos en una lista o mover las tarjetas entre columnas.',
      ],
      video: { ...auroraDesktopVideo, caption: 'El seguimiento en escritorio. La lista y el tablero muestran el mismo avance.' },
    },
    {
      anchor: 'documentos',
      title: 'Los documentos',
      paragraphs: [
        'Al subir un archivo, enfermería tenía que volver a escribir datos que muchas veces ya estaban en el documento. Incorporé un lector de texto que sugiere el código de cirugía y el nombre que verá el paciente. Dejé ambos campos editables para que la persona que publica el archivo pueda revisarlos antes de compartirlo.',
      ],
    },
    {
      anchor: 'prototipo',
      title: 'Probar el diseño',
      paragraphs: [
        'Construí el prototipo en React con ayuda de Codex. Al probarlo en una pantalla de 360 píxeles con el texto al 200 %, vi que el menú ocupaba demasiado espacio. Lo reduje a un botón que sigue a la persona mientras recorre el plan. También probé el flujo con teclado y revisé el contraste y los estados con axe.',
        'Para recorrer la demo, abre los códigos de ejemplo y elige a Elena. Desde su perfil puedes cambiar de rol o simular una nueva fecha. La demo guarda el avance en el navegador y usa datos ficticios. Las indicaciones son solo ejemplos.',
      ],
    },
  ],
};

const auroraEn = {
  ...auroraProject,
  category: 'Product Design & Accessibility in Healthcare',
  skills: ['UX/UI', 'Interaction design', 'Accessibility', 'Prototyping', 'Front-end'],
  cover: { image: auroraCoverEn, alt: 'Aurora and Elena’s preparation guide on a phone' },
  website: { label: 'Try Aurora with sample data', href: '/aurora/en/' },
  body: 'If my surgery is at 8:30 a.m. on January 12 and I need to stop eating eight hours earlier, when can I have my last meal? That question was the starting point for Aurora, a guide I designed for people preparing for outpatient surgery. I wanted someone who rarely uses a smartphone to open their guide and see exactly when to stop eating, down to the date and time. In Elena’s example, that’s 12:30 a.m. on January 12.',
  sections: [
    {
      anchor: 'guia',
      title: 'The next step',
      paragraphs: [
        'My first idea was a weekly calendar. Then I pictured Elena opening the guide the day before surgery. How would she know to look back a week for a step she’d missed?',
        'I gave the earliest unfinished task the most space on the screen. Checking it off crosses it out and opens the next one. I kept the steps in order and left the times visible so Elena could easily go back and correct a mistake.',
      ],
      video: { ...auroraPhoneVideo, src: auroraPhoneEn, poster: auroraPhonePosterEn, width: 396, height: 756, caption: 'Elena’s guide on a phone: complete a step, simulate a schedule change and plan the trip as Rosa.' },
    },
    {
      anchor: 'fecha',
      title: 'A change of date',
      paragraphs: [
        'Moving Elena’s surgery to 10 a.m. the following day changed times she might already have written down. I put both dates in a notice and carried the comparison through to each step. When she checked her arrival time, she could see it had moved from 6:30 to 8 a.m. without digging up the original message.',
      ],
      image: { image: auroraChangeEn, alt: 'The fasting time moves from 12:30 to 2 a.m. and arrival from 6:30 to 8 a.m. the following day.', caption: 'Two steps recalculated when the surgery moves to a new date.' },
    },
    {
      anchor: 'traslado',
      title: 'Planning the trip',
      paragraphs: [
        'Elena’s daughter, Rosa, had a different question. What time do we need to leave home? I put the trip first in her guide. Choosing between driving, taking the bus and walking changes the departure time while keeping the arrival time fixed.',
        'I made the checklist read-only for Rosa so only Elena could confirm what she’d done. I also separated the shareable summary from the clinic’s files. The access code and documents stay out of the summary.',
      ],
      image: { image: auroraTripEn, alt: 'Rosa’s guide alongside a map, transport options and departure and arrival times.', caption: 'The companion view and a trip planned with simulated travel times.' },
    },
    {
      anchor: 'enfermeria',
      title: 'Nursing follow-up',
      paragraphs: [
        'I designed the nursing board around a decision the team faces at the start of the day. Who should we call first? I highlighted patients with surgery less than 24 hours away who still had a critical step to confirm.',
        'I kept patient confirmations separate from the team’s reviews. When Isabel confirms her last critical step, for example, her case moves to Resolved even if she still has other tasks left. Nurses can follow the same cases in a list or move cards between columns.',
      ],
      video: { ...auroraDesktopVideo, src: auroraDesktopEn, poster: auroraDesktopPosterEn, width: 1200, height: 750, caption: 'The desktop nursing workflow, switching between the board and list views.' },
    },
    {
      anchor: 'documentos',
      title: 'Clinic documents',
      paragraphs: [
        'When uploading a file, nurses had to retype details that were often already in the document. I added text recognition to suggest the surgery code and the file name the patient would see. Both fields stay editable so the person uploading the file can review them before sharing it.',
      ],
    },
    {
      anchor: 'prototipo',
      title: 'Testing the design',
      paragraphs: [
        'I built the React prototype with Codex. On a 360-pixel screen with text at 200%, the navigation took up too much space. I collapsed it into a single button that stays within reach as the person scrolls. I also tested the flow with a keyboard and ran accessibility checks with axe.',
        'To try the demo, open the sample codes and choose Elena. Her profile menu lets you switch roles or simulate a change of date. Progress stays in your browser. The patients are fictional and the sample instructions are for demonstration only.',
      ],
    },
  ],
};

const justoWebsiteVideo = { src: justoWebsite, poster: justoWebsitePoster, width: 1280, height: 708 };
const justoStandaloneAppVideo = { src: justoStandaloneApp, poster: justoStandaloneAppPoster, width: 720, height: 1564 };
const justoKioskVideo = { src: justoKiosk, poster: justoKioskPoster, width: 480, height: 848 };

const justoProject = {
  id: 'justo',
  title: 'Justo',
  year: '2025',
  logo: justoLogo,
};

const justoEn = {
  ...justoProject,
  category: 'Brand, Web & Product Design',
  skills: ['New features development', 'UX/UI', 'Front-end', 'Design Strategy', 'Business Decisions'],
  cover: { image: justoCover, alt: 'Blue-toned painting of a Justo delivery rider on a motorcycle' },
  website: { label: 'Visit Justo', href: 'https://www.getjusto.com/' },
  body: 'In 2025, I refreshed Justo’s visual identity across its website and marketing and worked on product experiences for restaurants. The new direction gave Justo a more minimal, elegant look and made it easier to understand how AI could support everyday restaurant operations.',
  sections: [
    {
      anchor: 'seccion-5',
      title: 'Building the website',
      paragraphs: ['This was one of my first projects using vibe coding. I built the website with Cursor, v0, and React components. Working in code let me try design ideas on the page itself and see how the typography, imagery, and spacing worked together across layouts.'],
      video: { ...justoWebsiteVideo, caption: 'Screen recording of the redesigned Justo website' },
    },
    {
      anchor: 'standalone-app',
      title: 'Justo’s standalone app',
      paragraphs: ['My role in Justo’s standalone app was to help make design decisions, define guidelines, and shape the final proposal. Those decisions helped the product team deliver a simpler interface with more room for imagery and clearer information. The recording shows how the team applied that direction to promotions and restaurant cards, where users can see ratings, delivery times, and fees as they browse.'],
      video: { ...justoStandaloneAppVideo, caption: 'Screen recording of Justo’s standalone app' },
    },
    {
      anchor: 'punto-de-partida',
      title: 'The starting point',
      paragraphs: [
        'The challenge was to replace the previous visual direction across the website and marketing. I simplified layouts and gave the typography and imagery more room so the benefits of each product were easier to spot. The site needed to show what Justo’s tools could do for a restaurant, from managing stock to handling orders.',
        'I used AI-generated imagery with a contemporary painting aesthetic to give the website a distinctive look. Scenes inspired by the world of restaurants brought texture and warmth to a visual identity built around simpler layouts.',
      ],
    },
    {
      anchor: 'seccion-1',
      title: 'AI-powered inventory',
      paragraphs: ['I worked on the design of Justo’s AI-powered inventory tool. Inventory made the broader promise of AI concrete. It gave the work a real question to address from the perspective of a restaurant team: how can AI help me keep track of stock during a busy day?', 'I visited La Birra and Just Burger to understand how their teams managed inventory day to day. I also visited Mama Chau’s to learn where the team ran into problems and explore which of those problems Justo’s AI could help solve.'],
    },
    {
      anchor: 'seccion-2',
      title: 'Plan upgrades',
      paragraphs: ['I worked on the flow that lets customers upgrade their Justo subscription. I focused on explaining what changes when a restaurant moves to a different plan, so owners can judge whether the added tools fit the way their business operates before deciding.'],
    },
    {
      anchor: 'seccion-3',
      title: 'Restaurant self-service kiosk',
      video: { ...justoKioskVideo, caption: 'Justo’s restaurant self-service kiosk' },
      paragraphs: ['I worked on the interface for a self-service kiosk that lets guests place orders inside the restaurant. Designing for a shared screen meant thinking about someone using it for the first time, often while others were waiting. I focused on making it easy to browse the menu, review a selection, and see what to do next.'],
    },
    {
      anchor: 'seccion-4',
      title: 'Social media and marketing',
      paragraphs: ['For Justo’s social media grid, I helped define the visual guidelines and final proposal. Those decisions gave the marketing team a direction for creating simpler layouts and combining AI-generated assets with restaurant photography, product screens, and customer stories. The team used that hierarchy to give each post a clear focus and keep the feed recognizable as Justo.'],
      image: { image: justoSocialGrid, alt: 'Grid of 24 Justo posts showing product features, restaurant photography, and customer stories', caption: 'Justo’s refreshed social media grid' },
    },
  ],
};

const justoEs = {
  ...justoProject,
  category: 'Diseño de marca, web y producto',
  skills: ['Desarrollo de nuevas funcionalidades', 'UX/UI', 'Front-end', 'Estrategia de diseño', 'Decisiones de negocio'],
  cover: { image: justoCover, alt: 'Pintura en tonos azules de un repartidor de Justo en moto' },
  website: { label: 'Visitar Justo', href: 'https://www.getjusto.com/' },
  body: 'En 2025 renové la identidad visual de Justo en su sitio web y sus materiales de marketing, y trabajé en experiencias de producto para restaurantes. La nueva dirección buscaba una marca más minimalista y elegante, capaz de explicar cómo la IA podía ayudar en la operación diaria de un restaurante.',
  sections: [
    {
      anchor: 'seccion-5',
      title: 'Cómo construí la web',
      paragraphs: ['Este fue uno de mis primeros proyectos con vibe coding. Construí el sitio con Cursor, v0 y componentes React. Trabajar directamente en código me permitió probar decisiones de diseño en la propia página y ver cómo convivían la tipografía, las imágenes y el espaciado en distintas composiciones.'],
      video: { ...justoWebsiteVideo, caption: 'Grabación de pantalla del nuevo sitio de Justo' },
    },
    {
      anchor: 'standalone-app',
      title: 'La app independiente de Justo',
      paragraphs: ['Mi rol en la app independiente de Justo fue participar en las decisiones de diseño, definir lineamientos y dar forma a la propuesta final. Esas decisiones ayudaron al equipo de producto a concretar una interfaz más simple, con más espacio para las imágenes y una jerarquía más clara. La grabación muestra cómo el equipo aplicó esa dirección a las promociones y las tarjetas de restaurantes, donde se pueden consultar calificaciones, tiempos y costos de entrega.'],
      video: { ...justoStandaloneAppVideo, caption: 'Grabación de pantalla de la app independiente de Justo' },
    },
    {
      anchor: 'punto-de-partida',
      title: 'El punto de partida',
      paragraphs: [
        'El desafío era reemplazar la línea gráfica anterior tanto en la web como en marketing. Simplifiqué las composiciones y les di más espacio a la tipografía y a las imágenes para que se entendiera mejor el aporte de cada herramienta. El sitio tenía que mostrar qué podía hacer Justo por un restaurante, desde gestionar el stock hasta recibir pedidos.',
        'Para la web usé imágenes generadas con IA e inspiradas en la pintura contemporánea. Las escenas del mundo de los restaurantes aportaban textura y calidez a una identidad construida sobre composiciones más simples.',
      ],
    },
    {
      anchor: 'seccion-1',
      title: 'Inventario con IA',
      paragraphs: ['Trabajé en el diseño de la herramienta de inventario con IA de Justo. El inventario aterrizaba la promesa de la IA en una tarea concreta. La pregunta, desde el punto de vista del equipo de un restaurante, era cómo la IA podía ayudar a llevar el control del stock en medio de una jornada agitada.', 'Visité La Birra y Just Burger para entender cómo sus equipos llevaban el inventario en el día a día. También fui a Mama Chau’s para conocer sus dificultades y explorar cuáles podía ayudar a resolver la IA de Justo.'],
    },
    {
      anchor: 'seccion-2',
      title: 'Actualización de planes',
      paragraphs: ['Trabajé en el flujo que permite a los clientes actualizar su suscripción a Justo. Me enfoqué en explicar qué cambia al pasar a otro plan, para que cada restaurante pudiera evaluar si las herramientas adicionales le servían antes de decidir.'],
    },
    {
      anchor: 'seccion-3',
      title: 'Tótem de autoatención',
      video: { ...justoKioskVideo, caption: 'Tótem de autoatención de Justo' },
      paragraphs: ['Trabajé en la interfaz de un tótem que permite hacer pedidos dentro del restaurante. Diseñar para una pantalla compartida implicaba pensar en alguien que la usa por primera vez, muchas veces con otras personas esperando. Me enfoqué en que fuera fácil recorrer el menú, revisar la selección y entender cómo seguir.'],
    },
    {
      anchor: 'seccion-4',
      title: 'Redes sociales y marketing',
      paragraphs: ['Para la grilla de redes sociales de Justo, participé en la definición de los lineamientos visuales y la propuesta final. Esas decisiones le dieron al equipo de marketing una dirección para crear composiciones más simples y combinar recursos generados con IA con fotografías de restaurantes, pantallas del producto e historias de clientes. El equipo usó esa jerarquía para darle un foco claro a cada pieza y mantener una identidad reconocible en la grilla.'],
      image: { image: justoSocialGrid, alt: 'Grilla de 24 publicaciones de Justo con funciones del producto, fotos de restaurantes e historias de clientes', caption: 'La nueva grilla de redes sociales de Justo' },
    },
  ],
};

const cornershopProject = {
  id: 'cornershop',
  title: 'Cornershop by Uber',
  year: '2022',
  logo: cornershopLogo,
};

const cornershopEn = {
  ...cornershopProject,
  category: 'Product Design · Account Security & Quick Commerce',
  cover: { image: cornershopCover, alt: 'Cornershop wordmark over two watermelon halves on a pink background' },
  skills: ['UX/UI', 'Design decisions', 'UI components', 'Flow design', 'Prototyping'],
  body: 'At Cornershop by Uber, I designed an email verification step to make account access safer while keeping sign-in familiar. I also worked on Spid, a quick-commerce project that brought fast-delivery retailers into the app for shoppers in Santiago through a partnership with Cencosud.',
  sections: [
    {
      anchor: 'context',
      title: 'The challenge',
      paragraphs: [
        'The team’s initial analysis estimated that about 15% of sign-ins came from someone other than the account owner. At least half of those were flagged as potentially fraudulent. About 25% of users struggled to remember the email address or password they had registered with.',
        'We had less than two months to launch an MVP. The verification step had to fit into the existing flow and preserve its steps. The design phase took one month.',
      ],
    },
    {
      anchor: 'discovery',
      title: 'Discovery and alignment',
      paragraphs: [
        'I started by meeting with the customer design lead, product owners, and product managers to define the scope. I reviewed the sign-in funnel and user behavior to see how people arrived at sign-in and where they might get stuck. The same flow could start from onboarding, a store or cart, or the account screen.',
        'I worked in a team of four with a design assistant, a product manager, and an engineer. I used Figma and Maze during the design phase and made UX/UI decisions for the flow and its new components.',
      ],
      image: { image: cornershopFlow, alt: 'Flow map from onboarding, store, cart, and account screens through email verification', caption: 'Entry points and paths through email verification' },
    },
    {
      anchor: 'verification',
      title: 'Designing email verification',
      paragraphs: [
        'I designed a screen for entering a one-time code sent by email. The reusable code field gave customers clear feedback while verification was in progress and when it succeeded. The flow also covered incorrect or expired codes, resending a code, and a temporary pause after repeated failed attempts.',
        'The first drafts leaned on text to explain what was happening. I simplified the screen so the code field and messaging made the next action clear.',
      ],
      image: { image: cornershopVerification, alt: 'Email verification animation in the Cornershop mobile app', caption: 'Email verification in the Cornershop app' },
    },
    {
      anchor: 'prototyping',
      title: 'Prototyping and handoff',
      paragraphs: [
        'I started with iOS to learn how Cornershop’s existing sign-in screens behaved, reviewed the first drafts with the team, and prototyped the success and error states. I then adapted the flow for Android and prepared a web proposal that brought the same verification step into the browser.',
        'I reviewed the proposal with design, engineering, and product to agree on the MVP and identify other work that could be affected by the new step.',
      ],
    },
    {
      anchor: 'validation',
      title: 'Security impact',
      paragraphs: [
        'In internal interviews, Cornershop colleagues said the extra verification step made sign-in feel more secure. Adding email verification ultimately helped strengthen account security in the app for millions of users.',
      ],
    },
    {
      anchor: 'spid',
      title: 'Spid Quick Commerce',
      paragraphs: [
        'I helped integrate fast-delivery retailers into Cornershop for shoppers in Santiago through a partnership with Cencosud. The work brought Spid into the existing store directory, alongside the retailers customers already browsed.',
        'The store cards surfaced delivery estimates before shoppers chose a retailer. The Spid card showed a 15-minute estimate, so customers could compare it with the other options at a glance.',
      ],
      image: { image: cornershopSpid, alt: 'Cornershop store directory in Santiago with a 15-minute estimate on the Spid card', caption: 'Spid in the Cornershop store directory in Santiago' },
    },
  ],
};

const cornershopEs = {
  ...cornershopProject,
  category: 'Diseño de producto · Seguridad y Quick Commerce',
  cover: { image: cornershopCover, alt: 'Logotipo de Cornershop sobre dos mitades de sandía y un fondo rosado' },
  skills: ['UX/UI', 'Decisiones de diseño', 'Componentes de interfaz', 'Diseño de flujos', 'Prototipado'],
  body: 'En Cornershop by Uber diseñé un paso de verificación por correo para proteger el acceso a las cuentas y mantener un inicio de sesión familiar. También trabajé en Spid, un proyecto de Quick Commerce que sumó comercios con despacho rápido para usuarios de Santiago a través de una alianza con Cencosud.',
  sections: [
    {
      anchor: 'context',
      title: 'El desafío',
      paragraphs: [
        'El análisis inicial del equipo estimaba que cerca del 15% de los inicios de sesión provenía de alguien distinto del titular de la cuenta. Al menos la mitad de esos accesos se consideraba potencialmente fraudulenta. Cerca del 25% de los usuarios tenía dificultades para recordar el correo o la contraseña con los que se había registrado.',
        'Teníamos menos de dos meses para lanzar un MVP. La verificación debía integrarse al flujo existente y respetar sus pasos. La etapa de diseño duró un mes.',
      ],
    },
    {
      anchor: 'discovery',
      title: 'Descubrimiento y alcance',
      paragraphs: [
        'Partí reuniéndome con la persona a cargo del diseño de la app para clientes, product owners y product managers para definir el alcance. Revisé el embudo de inicio de sesión y el comportamiento de los usuarios para entender desde dónde llegaban y dónde podían trabarse. Al mismo flujo se podía llegar desde la bienvenida, una tienda, el carrito o la pantalla de cuenta.',
        'Trabajé en un equipo de cuatro personas con un asistente de diseño, un product manager y un desarrollador. Usé Figma y Maze durante la etapa de diseño y tomé decisiones de UX/UI sobre el flujo y sus nuevos componentes.',
      ],
      image: { image: cornershopFlow, alt: 'Mapa del flujo desde la bienvenida, la tienda, el carrito y la cuenta hasta la verificación por correo', caption: 'Puntos de entrada y recorridos de la verificación por correo' },
    },
    {
      anchor: 'verification',
      title: 'Diseño de la verificación por correo',
      paragraphs: [
        'Diseñé una pantalla para ingresar un código de un solo uso enviado por correo. El campo reutilizable indicaba cuándo se estaba verificando el código y cuándo la verificación había sido exitosa. El flujo también contemplaba códigos incorrectos o vencidos, el reenvío del código y una pausa temporal tras varios intentos fallidos.',
        'Los primeros bocetos dependían de mucho texto para explicar qué estaba pasando. Simplifiqué la pantalla para que el campo y los mensajes dejaran clara la siguiente acción.',
      ],
      image: { image: cornershopVerification, alt: 'Animación de la verificación por correo en la app móvil de Cornershop', caption: 'Verificación por correo en la app de Cornershop' },
    },
    {
      anchor: 'prototyping',
      title: 'Prototipado y entrega',
      paragraphs: [
        'Partí por iOS para entender cómo se comportaban las pantallas de Cornershop, revisé los primeros bocetos con el equipo y prototipé los estados de éxito y error. Luego adapté el flujo a Android y preparé una propuesta web con el mismo paso de verificación en el navegador.',
        'Revisé la propuesta con diseño, desarrollo y producto para acordar el alcance del MVP e identificar otros proyectos que podían verse afectados por el nuevo paso.',
      ],
    },
    {
      anchor: 'validation',
      title: 'Impacto en la seguridad',
      paragraphs: [
        'En entrevistas internas, colegas de Cornershop comentaron que el paso de verificación les daba más confianza al iniciar sesión. La incorporación de la verificación por correo ayudó a reforzar la seguridad de las cuentas en la app para millones de usuarios.',
      ],
    },
    {
      anchor: 'spid',
      title: 'Spid Quick Commerce',
      paragraphs: [
        'Ayudé a integrar comercios con despacho rápido en Cornershop para usuarios de Santiago, a través de una alianza con Cencosud. El trabajo incorporó Spid al catálogo de tiendas de la app, junto a los comercios que los usuarios ya conocían.',
        'Las tarjetas mostraban el tiempo estimado de entrega antes de elegir una tienda. La tarjeta de Spid indicaba un estimado de 15 minutos, para que los usuarios pudieran compararlo de un vistazo con las demás opciones.',
      ],
      image: { image: cornershopSpid, alt: 'Catálogo de tiendas de Cornershop en Santiago con un estimado de entrega de 15 minutos en la tarjeta de Spid', caption: 'Spid en el catálogo de tiendas de Cornershop en Santiago' },
    },
  ],
};

const topsortProject = { id: 'topsort', title: 'Topsort', year: '2026', logo: topsortLogo };

const topsortEn = {
  ...topsortProject,
  category: 'Design Leadership · Brand & Product Systems',
  skills: ['Design leadership', 'Brand strategy', 'Product design', 'Design systems'],
  cover: { image: topsortCover, alt: 'Person jumping against a blue sky with pink balloons' },
  website: { label: 'Visit Topsort', href: 'https://www.topsort.com/' },
  body: 'As Design Lead at Topsort, I worked on turning the brand identity into a system that could serve both marketing and product. The challenge was to make a growing family of commerce tools feel like one company while keeping dense interfaces easy to use.',
  sections: [
    {
      anchor: 'previous-brand',
      title: 'The previous identity',
      paragraphs: ['The previous identity used saturated blue and orange, dark interfaces, and an angular wordmark. Reviewing the campaign material and navigation together showed where that expressive style worked and where dense product screens needed a calmer hierarchy.'],
      image: { image: topsortPreviousBrand, alt: 'Previous Topsort campaign graphics, dark navigation, and wordmark', caption: 'The identity before the refresh' },
    },
    {
      anchor: 'brand',
      title: 'A brand across more surfaces',
      paragraphs: [
        'Topsort was appearing across more places, from the website and events to dashboards and AI tools. We explored a bolder, lighter visual direction inspired by connected signals. The constellation became a way to express what ties Topsort together across those surfaces: data, intelligence, and commerce infrastructure.',
        'The system gave the family room for distinct personalities, including Tomi, the AI agent, and Toppie, the agency network. Early conversations about how far to move from the previous identity helped clarify which elements needed to feel shared.',
      ],
      image: { image: topsortBrand, alt: 'Topsort visual identity board with wordmark variations and a color palette', caption: 'Visual identity exploration for Topsort' },
    },
    {
      anchor: 'moodboard',
      title: 'Exploring the visual direction',
      paragraphs: ['The moodboard explored how the brand could change tone by context. Soft gradients and clouds gave Tomi a more approachable starting point, pink references gave Toppie a brighter palette, and night-sky imagery informed the darker visual language around T-Brain.'],
      image: { image: topsortMoodboard, alt: 'Moodboard with color references, clouds, and night skies', caption: 'Visual exploration for Tomi, Toppie, and T-Brain' },
    },
    {
      anchor: 'campaigns',
      title: 'The identity in campaigns',
      paragraphs: ['I explored how photography, gradient typography, and characters could work together across campaign cards. The jumping portrait brought a human moment into a story about discovery, while the character-led layouts gave separate messages a different emphasis within the same identity.'],
      image: { image: topsortCampaigns, alt: 'Campaign cards with the jumping portrait, gradient headlines, and illustrated characters', caption: 'Campaign explorations for the new identity' },
    },
    {
      anchor: 'product',
      title: 'From brand to dashboard',
      paragraphs: [
        'Features such as sponsored listings, banners, and reporting had grown at different speeds. I worked on translating the brand into the dashboard through lighter surfaces, clearer typography, and more visible primary actions. In a data-heavy interface, those decisions help users scan information and find the next step.',
      ],
      image: { image: topsortDashboard, alt: 'Topsort dashboard concept with navigation and a campaign setup flow', caption: 'Applying the new visual direction to a campaign workflow' },
    },
    {
      anchor: 'product-experience',
      title: 'Sign-in and dashboard',
      paragraphs: ['The sign-in screen has room for the brand’s softer gradients and character illustration. Inside the dashboard, charts, campaign status, and shortcuts take priority. The two screens use the same visual language at different levels of intensity.'],
      image: { image: topsortExperience, alt: 'Topsort dashboard and sign-in screen with the Tomi character', caption: 'The visual system across sign-in and the dashboard' },
    },
    {
      anchor: 'foundations',
      title: 'Shared design foundations',
      paragraphs: [
        'We built around design tokens, primitives, reusable components, and shared patterns so decisions could carry across features. This foundation also gave engineering and AI-assisted workflows a common set of rules to work from. The goal was a clearer experience for customers and fewer one-off interface decisions for design and engineering.',
        'The component examples show named gradients for different contexts and shared patterns for navigation, account menus, and switching between marketplace and vendor views.',
      ],
      image: { image: topsortComponents, alt: 'Design tokens, navigation states, and account menus for Topsort', caption: 'Color tokens and reusable navigation components' },
    },
  ],
};

const topsortEs = {
  ...topsortProject,
  category: 'Liderazgo de diseño · Marca y sistemas de producto',
  skills: ['Liderazgo de diseño', 'Estrategia de marca', 'Diseño de producto', 'Sistemas de diseño'],
  cover: { image: topsortCover, alt: 'Persona saltando con globos rosados sobre un cielo azul' },
  website: { label: 'Visitar Topsort', href: 'https://www.topsort.com/' },
  body: 'Como Design Lead en Topsort, trabajé en convertir la identidad de marca en un sistema para marketing y producto. El desafío era darle coherencia a una familia de herramientas de comercio en crecimiento y facilitar el uso de interfaces con mucha información.',
  sections: [
    {
      anchor: 'previous-brand',
      title: 'La identidad anterior',
      paragraphs: ['La identidad anterior usaba azules y naranjas saturados, interfaces oscuras y un logotipo angular. Revisar juntas las piezas de campaña y la navegación ayudó a ver dónde funcionaba ese lenguaje expresivo y dónde las pantallas con más información necesitaban una jerarquía más tranquila.'],
      image: { image: topsortPreviousBrand, alt: 'Piezas de campaña, navegación oscura y logotipo anterior de Topsort', caption: 'La identidad antes de la renovación' },
    },
    {
      anchor: 'brand',
      title: 'Una marca en más puntos de contacto',
      paragraphs: [
        'Topsort aparecía en cada vez más espacios, desde el sitio web y los eventos hasta los dashboards y las herramientas de IA. Exploramos una dirección visual más ligera y expresiva, inspirada en señales conectadas. La constelación nos permitió representar lo que une esos espacios: los datos, la inteligencia y la infraestructura de comercio.',
        'El sistema dio espacio a identidades propias dentro de la familia, como Tomi, el agente de IA, y Toppie, la red de agencias. Las conversaciones sobre cuánto alejarnos de la identidad anterior ayudaron a definir qué elementos debían mantenerse en común.',
      ],
      image: { image: topsortBrand, alt: 'Exploración de la identidad visual de Topsort con variantes del logotipo y paleta de color', caption: 'Exploración de la identidad visual de Topsort' },
    },
    {
      anchor: 'moodboard',
      title: 'Exploración de la dirección visual',
      paragraphs: ['El tablero de referencias exploró cómo podía cambiar el tono según el contexto. Los degradados suaves y las nubes acercaban a Tomi, las referencias rosadas le daban a Toppie una paleta más enérgica y los cielos nocturnos ayudaron a definir el lenguaje más oscuro de T-Brain.'],
      image: { image: topsortMoodboard, alt: 'Tablero de referencias con paletas de color, nubes y cielos nocturnos', caption: 'Exploración visual para Tomi, Toppie y T-Brain' },
    },
    {
      anchor: 'campaigns',
      title: 'La identidad en campañas',
      paragraphs: ['Exploré cómo combinar fotografía, tipografía con degradados y personajes en las piezas de campaña. La foto del salto aportaba una escena humana al hablar de descubrimiento, mientras que las piezas con personajes daban énfasis a mensajes distintos dentro de la misma identidad.'],
      image: { image: topsortCampaigns, alt: 'Piezas de campaña con la foto del salto, titulares con degradados y personajes', caption: 'Exploraciones de campaña con la nueva identidad' },
    },
    {
      anchor: 'product',
      title: 'De la marca al dashboard',
      paragraphs: [
        'Funciones como los anuncios patrocinados, los banners y los reportes habían crecido a ritmos distintos. Trabajé en llevar la marca al dashboard con superficies más ligeras, una tipografía más clara y acciones principales más visibles. En una interfaz con muchos datos, estas decisiones facilitan encontrar la información y entender cómo seguir.',
      ],
      image: { image: topsortDashboard, alt: 'Concepto del dashboard de Topsort con navegación y un flujo de configuración de campaña', caption: 'La nueva dirección visual aplicada a un flujo de campañas' },
    },
    {
      anchor: 'product-experience',
      title: 'Inicio de sesión y dashboard',
      paragraphs: ['La pantalla de inicio de sesión da espacio a los degradados suaves y a la ilustración del personaje. En el dashboard, la prioridad pasa a los gráficos, los estados de campaña y los accesos directos. Las dos pantallas comparten el lenguaje visual con distinta intensidad.'],
      image: { image: topsortExperience, alt: 'Dashboard y pantalla de inicio de sesión de Topsort con el personaje Tomi', caption: 'El sistema visual en el inicio de sesión y el dashboard' },
    },
    {
      anchor: 'foundations',
      title: 'Bases compartidas de diseño',
      paragraphs: [
        'Trabajamos con tokens de diseño, componentes básicos y reutilizables, y patrones compartidos para extender las decisiones entre funcionalidades. Estas bases también le dieron a ingeniería y al trabajo asistido por IA un conjunto común de reglas. El objetivo era que el producto fuera más claro para los clientes y que diseño e ingeniería tuvieran que resolver menos decisiones de interfaz desde cero.',
        'Los ejemplos muestran degradados con nombres para distintos contextos y patrones compartidos para la navegación, los menús de cuenta y el cambio entre las vistas de marketplace y vendedor.',
      ],
      image: { image: topsortComponents, alt: 'Tokens de diseño, estados de navegación y menús de cuenta de Topsort', caption: 'Tokens de color y componentes reutilizables de navegación' },
    },
  ],
};

// Keep project IDs aligned across languages, including projects with a single language.
export const content = {
  es: {
    languageLabel: 'Idioma',
    cvButton: 'CV',
    cvLabel: 'Ver CV (PDF, se abre en otra pestaña)',
    projectSkills: 'Habilidades',
    projectRights: 'Las marcas, los logotipos y los materiales visuales de este caso pertenecen a sus respectivas empresas y titulares de derechos.',
    avatarAlt: 'Avatar de',
    name: 'fran bulnes',
    location: 'Santiago, Chile',
    timeZone: 'America/Santiago',
    email: 'fbulnes93@gmail.com',
    introduction: 'Diseño cosas para la pantalla y, a veces, para fuera de ella.',
    biography: [
      [
        { text: 'Nací y crecí en Santiago de Chile, donde sigo viviendo. Mi último rol fue en ' },
        { text: 'Topsort', href: 'https://www.topsort.com' },
        { text: ' como líder de diseño, donde lideré un equipo de cuatro diseñadores.' },
      ],
      [
        { text: 'Anteriormente trabajé en ' },
        { text: 'Get Justo', href: 'https://www.getjusto.com' },
        { text: ', ' },
        { text: 'Cornershop', href: 'https://techcrunch.com/2021/06/21/uber-to-become-the-sole-owner-of-grocery-delivery-startup-cornershop/' },
        { text: ' y en otros proyectos como ' },
        { text: 'Itaú Chile', href: 'https://www.itau.cl/personas' },
        { text: ' e ' },
        { text: 'I MILLE Italia', href: 'https://imille.co/' },
        { text: '.' },
      ],
      [
        { text: 'En mi tiempo libre me gusta crear música con mi ' },
        { text: 'alterego', href: 'https://music.apple.com/cl/artist/franentrenubes/1821644643' },
        { text: '. Estoy en ' },
        { text: 'Instagram', href: 'https://www.instagram.com/franentrenubes/' },
        { text: ' y en ' },
        { text: 'X', href: 'https://x.com/franentrenubes' },
        { text: '.' },
      ],
      [
        { text: 'Puedes escribirme a mi ' },
        { text: 'email', href: 'mailto:' },
        { text: ', o simplemente quedarte un rato por aquí.' },
      ],
    ],
    sectionLabel: 'Sobre mí',
    projectsTitle: 'Proyectos',
    projectsEmptyLabel: 'En construcción',
    projectsEmptyAria: 'Proyectos en construcción',
    skipLink: 'Saltar al contenido',
    updated: 'Actualizado el',
    pageTitle: 'Francisco Bulnes | Design Lead y diseñador de producto',
    pageDescription: 'Francisco (Fran) Bulnes es Design Lead y diseñador de producto en Santiago, Chile. Casos de UX/UI, sistemas de diseño y estrategia de marca en Aurora, Topsort, Justo y Cornershop by Uber.',
    closeDialog: 'Cerrar detalle',
    home: 'Volver al inicio',
    projectSections: 'Secciones de',
    projectIntroduction: 'Introducción',
    projectImageUnavailable: 'Imagen no disponible',
    projects: [auroraEs, topsortEs, justoEs, cornershopEs],
    notes: [
      { id: 'nota-uno', title: 'Sobre hacer espacio para lo inesperado', date: '12 oct, 2026', readingTime: '3 min', body: 'Hay días en los que la mejor idea aparece justo cuando dejamos de buscarla.', details: 'Este texto es un placeholder para una futura nota. Aquí podremos escribir sobre el proceso creativo, compartir una observación o guardar algo que merezca una segunda mirada.', type: 'note' },
      { id: 'nota-dos', title: 'Las cosas pequeñas también cuentan', date: '28 sep, 2026', readingTime: '2 min', body: 'Un detalle casi invisible puede cambiar cómo se siente una experiencia entera.', details: 'Una nota de ejemplo sobre prestar atención: a los espacios, a los silencios y a las pequeñas decisiones que hacen que algo se sienta bien.', type: 'note' },
      { id: 'nota-tres', title: 'Un cuaderno sin demasiadas reglas', date: '03 sep, 2026', readingTime: '4 min', body: 'Un lugar para probar, tachar y volver a empezar. Sin necesidad de que todo esté terminado.', details: 'Pronto este espacio tendrá ideas propias. Mientras tanto, estas palabras nos ayudan a ver el ritmo de la página y a imaginar cómo se sentirá leerla.', type: 'note' },
    ],
  },
  en: {
    languageLabel: 'Language',
    cvButton: 'Résumé',
    cvLabel: 'View résumé (PDF, opens in a new tab)',
    projectSkills: 'Skills',
    projectRights: 'The trademarks, logos, and visual materials in this case study belong to their respective companies and rights holders.',
    avatarAlt: 'Avatar of',
    name: 'fran bulnes',
    location: 'Santiago, Chile',
    timeZone: 'America/Santiago',
    email: 'fbulnes93@gmail.com',
    introduction: 'I design things for screens and, sometimes, beyond them.',
    biography: [
      [
        { text: 'Born and raised in Santiago, Chile, where I still live. Most recently, I worked at ' },
        { text: 'Topsort', href: 'https://www.topsort.com' },
        { text: ' as Design Lead, where I led a team of four designers.' },
      ],
      [
        { text: 'Previously, I worked at ' },
        { text: 'Get Justo', href: 'https://www.getjusto.com' },
        { text: ', ' },
        { text: 'Cornershop', href: 'https://techcrunch.com/2021/06/21/uber-to-become-the-sole-owner-of-grocery-delivery-startup-cornershop/' },
        { text: ', and on other projects with ' },
        { text: 'Itaú Chile', href: 'https://www.itau.cl/personas' },
        { text: ' and ' },
        { text: 'I MILLE Italy', href: 'https://imille.co/' },
        { text: '.' },
      ],
      [
        { text: 'In my free time, I like making music with my ' },
        { text: 'alter ego', href: 'https://music.apple.com/cl/artist/franentrenubes/1821644643' },
        { text: '. Find me on ' },
        { text: 'Instagram', href: 'https://www.instagram.com/franentrenubes/' },
        { text: ' and ' },
        { text: 'X', href: 'https://x.com/franentrenubes' },
        { text: '.' },
      ],
      [
        { text: 'You can reach me by ' },
        { text: 'email', href: 'mailto:' },
        { text: ', or just stay a while.' },
      ],
    ],
    sectionLabel: 'About me',
    projectsTitle: 'Projects',
    projectsEmptyLabel: 'Coming soon',
    projectsEmptyAria: 'Projects coming soon',
    skipLink: 'Skip to content',
    updated: 'Updated',
    pageTitle: 'Francisco Bulnes | Design Lead & Product Designer',
    pageDescription: 'Francisco (Fran) Bulnes is a Design Lead and product designer in Santiago, Chile. Explore UX/UI, design systems, and brand strategy case studies including Aurora, Topsort, Justo, and Cornershop by Uber.',
    closeDialog: 'Close project details',
    home: 'Back to Home',
    projectSections: 'Sections in',
    projectIntroduction: 'Introduction',
    projectImageUnavailable: 'Image unavailable',
    projects: [auroraEn, topsortEn, justoEn, cornershopEn],
    notes: [
      { id: 'note-one', title: 'Making room for the unexpected', date: 'Oct 12, 2026', readingTime: '3 min', body: 'Some days, the best idea shows up just after we stop looking for it.', details: 'This is sample copy for a future note. It can hold a thought about the creative process, an observation, or something worth a second look.', type: 'note' },
      { id: 'note-two', title: 'Small things matter too', date: 'Sep 28, 2026', readingTime: '2 min', body: 'A nearly invisible detail can change how an entire experience feels.', details: 'A sample note about paying attention to spaces, pauses, and the small decisions that make something feel right.', type: 'note' },
      { id: 'note-three', title: 'A notebook without too many rules', date: 'Sep 03, 2026', readingTime: '4 min', body: 'A place to try, cross things out, and start again without needing everything to be finished.', details: 'This space will soon hold original ideas. For now, this sample helps set the rhythm of the page and imagine what it will feel like to read.', type: 'note' },
    ],
  },
};
