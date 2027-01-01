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
import justoPreview from './assets/projects/justo-website-poster.webp?progressive';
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
import auroraPreview from './assets/projects/aurora-phone-poster.webp?progressive';
import auroraPreviewEn from './assets/projects/aurora-phone-poster-en.webp?progressive';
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
  stack: ['codex', 'react'],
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
  body: 'En la demo de Aurora, Elena tiene una cirugía a las 8:30 del 12 de enero. Su guía le pide ocho horas de ayuno. ¿Por qué dejarle a ella el cálculo? Diseñé un prototipo que convierte las indicaciones de una cirugía ambulatoria en pasos con fecha y hora. Para Elena, el ayuno empieza a las 00:30 del 12 de enero. Para su hija y para enfermería, esa misma fecha organiza tareas distintas.',
  sections: [
    {
      anchor: 'guia',
      title: 'Qué necesita hacer Elena',
      paragraphs: [
        'Empecé con una agenda semanal. Al recorrerla como si fuera Elena, encontré un problema. Si abría la guía el día antes de la cirugía, podía pasar por alto una tarea pendiente de la semana anterior.',
        'Reemplacé la semana como punto de partida por la primera tarea pendiente. Cuando Elena la marca como hecha, la guía la tacha y abre la siguiente. Conservé la lista completa debajo, con las horas a la vista, para que pudiera revisar lo que ya hizo y corregir una marca por error.',
      ],
      video: { ...auroraPhoneVideo, caption: 'La preparación de Elena en el celular, desde el primer paso hasta la coordinación del traslado con Rosa.' },
    },
    {
      anchor: 'fecha',
      title: 'Cuando cambia la fecha',
      paragraphs: [
        'Probé un cambio de agenda en el prototipo. Si la cirugía se movía al 13 de enero a las 10:00, ¿qué pasaba con las horas que Elena ya había anotado?',
        'Mostré las dos fechas en un aviso y repetí la comparación donde Elena tomaría cada decisión. En el paso de ayuno puede ver que el inicio pasa de las 00:30 a las 02:00 y, en el de llegada, que las 06:30 cambian a las 08:00. Así puede revisar cada hora sin volver al mensaje original.',
      ],
      image: { image: auroraChange, alt: 'El ayuno cambia de las 00:30 a las 02:00 y la llegada de las 06:30 a las 08:00 del día siguiente.', caption: 'Detalle de dos pasos que se recalculan al reprogramar la cirugía.' },
    },
    {
      anchor: 'traslado',
      title: 'La guía de quien acompaña',
      paragraphs: [
        'Rosa, la hija de Elena, necesita saber a qué hora salir de casa. En su vista puse el traslado primero. Al cambiar entre auto, bus y caminata, la guía recalcula la salida y mantiene fija la hora de llegada al centro.',
        'También definí qué podía hacer cada persona. Rosa puede consultar los pasos y solo Elena puede confirmarlos. Separé el resumen que se comparte de los documentos del centro y dejé el código de acceso fuera del resumen.',
      ],
      image: { image: auroraTrip, alt: 'Guía de Rosa junto al mapa con las opciones de transporte, la salida de casa y la llegada al centro.', caption: 'La vista de acompañante y la planificación del viaje con tiempos simulados.' },
    },
    {
      anchor: 'enfermeria',
      title: 'A quién llamar primero',
      paragraphs: [
        'Para diseñar el tablero de enfermería empecé por la primera decisión del turno. Si varias personas se operan en las próximas 24 horas, ¿a quién conviene llamar primero? Destaqué los casos con pasos críticos pendientes y separé las confirmaciones de cada paciente de la revisión de enfermería.',
        'El caso de Isabel muestra por qué importa esa distinción. Al confirmar su último paso crítico pasa a Resueltos, aunque le queden otras tareas. La lista y el tablero muestran el mismo avance, de modo que el equipo puede cambiar de vista y seguir el caso.',
      ],
      video: { ...auroraDesktopVideo, caption: 'El seguimiento en escritorio. La lista y el tablero muestran el mismo avance.' },
    },
    {
      anchor: 'documentos',
      title: 'Antes de publicar un documento',
      paragraphs: [
        'Al subir un archivo, enfermería tenía que volver a escribir datos que muchas veces ya estaban en él. Incorporé un lector que procesa el texto en el dispositivo. Si reconoce un único código de cirugía y encuentra una coincidencia, propone a quién enviar el archivo. También busca un título para mostrarle al paciente.',
        'Dejé la decisión de publicar en manos de enfermería. La persona que sube el archivo puede corregir ambos datos o completarlos a mano si falla la lectura.',
      ],
      diagram: {
        start: 'Subir documento',
        paths: [
          ['scan', 'Lectura local', 'Sugerir destinatario y título'],
          ['edit', 'Ingreso manual', 'Completar los datos si falla la lectura'],
        ],
        end: 'Revisar y publicar',
        caption: 'Flujo de publicación del prototipo. Enfermería confirma a quién se envía el archivo.',
      },
    },
    {
      anchor: 'prototipo',
      title: 'Probar con el texto al 200 %',
      paragraphs: [
        'Construí el prototipo en React con ayuda de Codex. Al probarlo en una pantalla de 360 píxeles con el texto al 200 %, vi que el menú ocupaba el espacio que necesitaba la siguiente indicación. Lo reduje a un botón que se mantiene al alcance durante el recorrido. También probé el flujo con teclado y revisé el contraste y los estados con axe.',
        'La prueba cambió mi criterio para evaluar la pantalla. Incluso al ampliar el texto, Elena tenía que poder encontrar su próxima tarea y la hora sin perderse en la navegación.',
        'Para probarlo, elige a Elena en los códigos de ejemplo. Desde su perfil puedes cambiar de rol o simular otra fecha. La demo guarda el avance en el navegador y usa personas ficticias e indicaciones de ejemplo.',
      ],
      image: { image: auroraPreview, alt: 'Vista de Elena con la primera tarea y el menú inferior de cuatro opciones.', caption: 'La guía de Elena con el menú completo, antes de ampliar el texto.' },
    },
  ],
};

const auroraEn = {
  ...auroraProject,
  category: 'Product Design & Accessibility in Healthcare',
  skills: ['UX/UI', 'Interaction design', 'Accessibility', 'Prototyping', 'Front-end'],
  cover: { image: auroraCoverEn, alt: 'Aurora and Elena’s preparation guide on a phone' },
  website: { label: 'Try Aurora with sample data', href: '/aurora/en/' },
  body: 'In the Aurora demo, Elena has outpatient surgery at 8:30 a.m. on January 12. Her instructions call for an eight-hour fast. Why leave the arithmetic to her? I designed a prototype that turns preparation instructions into a sequence of dated, timed steps. For Elena, fasting starts at 12:30 a.m. on January 12. Her daughter and the nursing team each need something different from that same schedule.',
  sections: [
    {
      anchor: 'guia',
      title: 'What Elena needs to do next',
      paragraphs: [
        'I started with a weekly calendar. Walking through it as Elena, I spotted a problem. If she opened the guide the day before surgery, she could miss an unfinished task from the previous week.',
        'I made the earliest unfinished task the first thing Elena sees. Checking it off crosses it out and opens the next one. I kept the full schedule underneath, with times visible, so she could look back and undo an accidental check.',
      ],
      video: { ...auroraPhoneVideo, src: auroraPhoneEn, poster: auroraPhonePosterEn, caption: 'Elena’s preparation on a phone, from checking off the first step to planning the trip with Rosa.' },
    },
    {
      anchor: 'fecha',
      title: 'When the date changes',
      paragraphs: [
        'I tried rescheduling surgery in the prototype. If the appointment moved to 10 a.m. on January 13, what would happen to the times Elena might already have written down?',
        'I put both dates in a notice and repeated the comparison where Elena would make each decision. The fasting step shows the start time moving from 12:30 to 2 a.m. and the arrival step shows the change from 6:30 to 8 a.m. She can check each time without finding the original message.',
      ],
      image: { image: auroraChangeEn, alt: 'The fasting time moves from 12:30 to 2 a.m. and arrival from 6:30 to 8 a.m. the following day.', caption: 'Two steps recalculated when the surgery moves to a new date.' },
    },
    {
      anchor: 'traslado',
      title: 'A guide for the person coming along',
      paragraphs: [
        'Elena’s daughter, Rosa, needs to know when to leave home. I put the trip first in her view. Switching between driving, taking the bus and walking changes the departure time while keeping the arrival time at the clinic fixed.',
        'I also decided what each person could do. Rosa can read the steps and only Elena can confirm them. I kept the clinic’s documents and the access code out of the summary Elena can share.',
      ],
      image: { image: auroraTripEn, alt: 'Rosa’s guide alongside a map, transport options and departure and arrival times.', caption: 'The companion view and a trip planned with simulated travel times.' },
    },
    {
      anchor: 'enfermeria',
      title: 'Who to call first',
      paragraphs: [
        'I designed the nursing dashboard around the first decision of a shift. When several people have surgery in the next 24 hours, who needs a call first? I highlighted cases with outstanding critical steps and kept patient confirmations separate from the nursing team’s reviews.',
        'Isabel’s case shows why the distinction matters. When she confirms her last critical step, her case moves to Resolved even if she has other tasks left. The list and board show the same progress so the team can switch views and keep following her case.',
      ],
      video: { ...auroraDesktopVideo, src: auroraDesktopEn, poster: auroraDesktopPosterEn, caption: 'The nursing team switches between list and board views, reviews Elena’s checklist and resolves her case.' },
    },
    {
      anchor: 'documentos',
      title: 'Before a document goes out',
      paragraphs: [
        'Nurses uploading a file had to retype details that were often in the document itself. I added a reader that processes text on the device. If it finds a single surgery code that matches a record, it suggests a recipient. It also looks for a title to show the patient.',
        'I kept the publishing decision with the nurse. The person uploading the file can correct either suggestion or enter both details by hand if the reader fails.',
      ],
      diagram: {
        start: 'Upload document',
        paths: [
          ['scan', 'On-device reader', 'Suggest a recipient and title'],
          ['edit', 'Manual entry', 'Fill in details if the reader fails'],
        ],
        end: 'Review and publish',
        caption: 'Publishing flow in the prototype. The nurse confirms who receives the file.',
      },
    },
    {
      anchor: 'prototipo',
      title: 'Testing at 200% text size',
      paragraphs: [
        'I built the React prototype with Codex. At 360 pixels wide with text set to 200%, the menu took up space the next instruction needed. I collapsed it into a single button that stays within reach as the person scrolls. I also tested the flow with a keyboard and checked contrast and interaction states with axe.',
        'That test changed how I judged the screen. Even with the text enlarged, Elena still needed to find her next task and its time without getting lost in the navigation.',
        'To try it, choose Elena from the sample codes. Her profile lets you switch roles or simulate a new date. Progress stays in your browser. The people are fictional and the instructions are examples.',
      ],
      image: { image: auroraPreviewEn, alt: 'Elena’s next task above a four-item navigation bar on the phone.', caption: 'Elena’s guide with the full menu before increasing the text size.' },
    },
  ],
};

const justoWebsiteVideo = { src: justoWebsite, poster: justoWebsitePoster, width: 1280, height: 708 };
const justoStandaloneAppVideo = { src: justoStandaloneApp, poster: justoStandaloneAppPoster, width: 720, height: 1564 };
const justoKioskVideo = { src: justoKiosk, poster: justoKioskPoster, width: 480, height: 848 };

const justoProject = {
  stack: ['cursor', 'v0', 'react'],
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
  body: 'In 2025 I refreshed Justo’s visual identity across its website and marketing. The brand needed a more refined, minimal look and a clear answer to a practical question. What could AI do for a restaurant in the middle of a shift? I worked on both the website that introduced the tools and the products restaurant teams would use.',
  sections: [
    {
      anchor: 'seccion-5',
      title: 'Building the website',
      paragraphs: [
        'What should someone evaluating Justo for their restaurant see first? The homepage pairs a promise about AI with a view of the product at work. Just below it, visitors can explore familiar tasks like managing the point of sale, online store or reservations.',
        'This was one of my first projects with vibe coding. I built the site with Cursor, v0 and React components. Working in the browser let me adjust headline sizes, the space between sections and the prominence of the imagery as I moved through the page.',
      ],
      video: { ...justoWebsiteVideo, caption: 'Screen recording of the redesigned Justo website' },
    },
    {
      anchor: 'standalone-app',
      title: 'Justo’s standalone app',
      paragraphs: [
        'The app posed a different question. A promotion might catch someone’s eye, but choosing where to order also depends on the restaurant’s rating, delivery time and fee.',
        'I helped make the design decisions, defined guidelines and shaped the final proposal. With that direction, the product team gave images more room and grouped the details shoppers compare on each restaurant card. The recording shows how the team balanced promotions with those everyday decisions.',
      ],
      video: { ...justoStandaloneAppVideo, caption: 'Screen recording of Justo’s standalone app' },
    },
    {
      anchor: 'punto-de-partida',
      title: 'A new visual direction',
      paragraphs: [
        'As I replaced the previous visual identity, I wanted to keep the site grounded in the world restaurant teams know. Product screens could explain a tool. A scene of a rider making a delivery could show the setting in which that tool matters.',
        'I paired uncluttered layouts with AI-generated images inspired by contemporary painting. The brushwork brought warmth to the scenes, while space around the headlines kept each section focused on a single idea.',
      ],
      image: { image: justoPreview, alt: 'Justo homepage with a delivery map and links to point of sale, e-commerce and reservations.', caption: 'The homepage pairs a background scene with a view of the product at work.' },
    },
    {
      anchor: 'seccion-1',
      title: 'AI-powered inventory',
      paragraphs: [
        'I visited La Birra and Just Burger to understand how each team kept track of stock during a shift. At Mama Chau’s I had a more specific question. Where in that routine did the team run into problems that Justo’s AI could help solve?',
        'Take a stock count entered after the shift. In Justo, the time the team counted an ingredient matters. If a delivery came in between the count and the moment someone entered it, the system needs to keep that purchase in the balance. In that situation, an AI suggestion would only be useful if the team could check which point in time the number refers to.',
        'The visits gave me a way to assess design proposals for the inventory tool. Before adding an AI feature, I wanted to be able to explain which part of taking inventory it would make easier for the person running the shift.',
      ],
      diagram: {
        paths: [
          ['list', 'La Birra and Just Burger', 'How teams track stock'],
          ['search', 'Mama Chau’s', 'Where teams run into difficulty'],
        ],
        end: 'Where could AI help?',
        caption: 'A summary of the questions that guided the restaurant visits.',
      },
    },
    {
      anchor: 'seccion-2',
      title: 'Plan upgrades',
      paragraphs: [
        'Restaurant owners considering an upgrade already know the tools they use. To decide, they need to understand what they would gain and whether they would use it at their restaurant.',
        'I worked on the subscription upgrade flow with that comparison in mind. I prioritized explaining what would change from the current plan before asking for a decision. The question guiding the design was what the team could do on the new plan that it couldn’t do today.',
      ],
      diagram: {
        kind: 'sequence',
        paths: [
          ['list', 'Current plan', 'What I use today'],
          ['compare', 'New plan', 'What I’d gain'],
          ['check', 'Decision', 'What I’d use in my restaurant'],
        ],
        caption: 'How a restaurant can weigh the benefits of a plan upgrade.',
      },
    },
    {
      anchor: 'seccion-3',
      title: 'Restaurant self-service kiosk',
      paragraphs: [
        'Someone ordering at the kiosk may be seeing the interface for the first time with a line forming behind them. I considered the points where they would need to pause and check a decision.',
        'I worked through the ordering interface from browsing the menu to reviewing a selection. At each step I wanted guests to be able to see what they had chosen and how to continue.',
      ],
      video: { ...justoKioskVideo, caption: 'Justo’s restaurant self-service kiosk' },
    },
    {
      anchor: 'seccion-4',
      title: 'Social media and marketing',
      paragraphs: [
        'A customer story and a product announcement call for different images. I helped set the visual direction, define guidelines and shape the final proposal for the social feed. The principle we shared was to give each post a single main idea.',
        'With that direction, the marketing team combined restaurant photography, product screens and AI-generated assets in simpler layouts. Across the grid, you can see the focus shift from the face of a person telling their story to a detail of the tool being introduced.',
      ],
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
  body: 'En 2025 renové la identidad visual de Justo para la web y marketing. La marca buscaba una estética más minimalista y elegante, pero también tenía que explicar qué podía hacer la IA durante un turno en un restaurante. Para responder a esa pregunta, trabajé tanto en el sitio que presentaba las herramientas como en los productos que usaban los equipos en sus locales.',
  sections: [
    {
      anchor: 'seccion-5',
      title: 'Cómo construí la web',
      paragraphs: [
        '¿Qué debería ver primero alguien que está evaluando Justo para su restaurante? En la portada, una promesa sobre IA comparte espacio con una imagen del producto en uso. Debajo, la persona puede explorar tareas que ya conoce, como gestionar el punto de venta, la tienda online o las reservas.',
        'Fue uno de mis primeros proyectos con vibe coding. Construí el sitio con Cursor, v0 y componentes de React. Trabajar directamente en el navegador me permitió ajustar el tamaño de los títulos, el espacio entre bloques y el protagonismo de las imágenes mientras recorría la página.',
      ],
      video: { ...justoWebsiteVideo, caption: 'Grabación de pantalla del nuevo sitio de Justo' },
    },
    {
      anchor: 'standalone-app',
      title: 'La app independiente de Justo',
      paragraphs: [
        'En la app, el desafío era otro. Una promoción puede despertar el interés por un restaurante, pero para elegir dónde pedir también importan la calificación, el tiempo de entrega y el costo del despacho.',
        'Participé en las decisiones de diseño, definí lineamientos y ayudé a dar forma a la propuesta final. Con esa dirección, el equipo de producto pudo dar más espacio a las imágenes y mantener los datos de cada restaurante juntos en su tarjeta. La grabación muestra cómo conviven las promociones y la información para comparar opciones.',
      ],
      video: { ...justoStandaloneAppVideo, caption: 'Grabación de pantalla de la app independiente de Justo' },
    },
    {
      anchor: 'punto-de-partida',
      title: 'Una nueva dirección visual',
      paragraphs: [
        'Al reemplazar la línea gráfica anterior, quería conservar algo reconocible para quien trabaja en un restaurante. Las pantallas del producto explicaban la herramienta. Una escena de reparto, en cambio, podía mostrar el contexto en que esa herramienta se usa.',
        'En la web combiné composiciones más despejadas con imágenes generadas con IA e inspiradas en la pintura contemporánea. La textura de las pinceladas aportó calidez a las escenas y el espacio alrededor de los títulos permitió que cada sección se concentrara en una idea.',
      ],
      image: { image: justoPreview, alt: 'Página de inicio de Justo con un mapa de reparto y accesos a punto de venta, comercio electrónico y reservas.', caption: 'La portada combina una escena de fondo con una vista del producto en uso.' },
    },
    {
      anchor: 'seccion-1',
      title: 'Inventario con IA',
      paragraphs: [
        'Para trabajar en el diseño del inventario fui a La Birra y a Just Burger. Quería entender cómo llevaba el control de las existencias cada equipo durante la jornada. En Mama Chau’s llevé una pregunta más específica. ¿En qué parte de esa rutina se encontraban con dificultades que la IA de Justo podía ayudar a resolver?',
        'Un ejemplo es el recuento que se ingresa al terminar el turno. En Justo importa la hora en que se contó cada insumo. Si entre el recuento y el registro llegó una compra, el sistema debe conservar ese ingreso al calcular el saldo. En un caso así, una sugerencia de la IA solo sería útil si el equipo pudiera revisar a qué hora corresponde la cifra.',
        'Las visitas me dieron un criterio para evaluar las propuestas. Antes de sumar una función de IA, tenía que poder explicar qué parte del trabajo de inventario le facilitaría a la persona a cargo del turno.',
      ],
      diagram: {
        paths: [
          ['list', 'La Birra y Just Burger', 'Cómo se controla el inventario'],
          ['search', 'Mama Chau’s', 'Dónde se dificulta la tarea'],
        ],
        end: '¿Dónde puede ayudar la IA?',
        caption: 'Síntesis de las preguntas que guiaron las visitas a los locales.',
      },
    },
    {
      anchor: 'seccion-2',
      title: 'Cambiar de plan',
      paragraphs: [
        'Un restaurante que evalúa cambiar de plan ya conoce las herramientas que usa. Para decidir, necesita entender qué ganaría con el cambio y si lo usaría en su local.',
        'Trabajé en el flujo de actualización de la suscripción con esa comparación en mente. Mi prioridad fue explicar las diferencias con el plan actual antes de pedir una decisión. La pregunta que guiaba el diseño era qué podría hacer el equipo con el nuevo plan que hoy no puede hacer.',
      ],
      diagram: {
        kind: 'sequence',
        paths: [
          ['list', 'Plan actual', 'Qué uso hoy'],
          ['compare', 'Nuevo plan', 'Qué se agrega'],
          ['check', 'Decisión', 'Qué me sirve en el local'],
        ],
        caption: 'Criterios para comparar planes desde la perspectiva del restaurante.',
      },
    },
    {
      anchor: 'seccion-3',
      title: 'Tótem de autoatención',
      paragraphs: [
        'En el tótem, la persona que hace el pedido puede estar usando la pantalla por primera vez y tener a otras personas esperando detrás. Eso me llevó a pensar en los momentos en que tendría que detenerse a revisar una decisión.',
        'Trabajé en la interfaz siguiendo el pedido desde el menú hasta la revisión de la selección. En cada paso me interesaba que fuera evidente qué había elegido la persona y cómo podía continuar.',
      ],
      video: { ...justoKioskVideo, caption: 'Tótem de autoatención de Justo' },
    },
    {
      anchor: 'seccion-4',
      title: 'Redes sociales y marketing',
      paragraphs: [
        'Una historia de un cliente y una novedad del producto necesitan imágenes distintas. Para la grilla de redes participé en las decisiones visuales, los lineamientos y la propuesta final. El criterio que compartimos fue darle a cada publicación una idea principal.',
        'Con esa dirección, el equipo de marketing pudo combinar fotos de restaurantes, pantallas del producto y recursos generados con IA en composiciones más simples. En la grilla se ve cómo cambia el foco de una pieza a otra, desde el rostro de quien cuenta su experiencia hasta un detalle de la herramienta que se presenta.',
      ],
      image: { image: justoSocialGrid, alt: 'Grilla de 24 publicaciones de Justo con funciones del producto, fotos de restaurantes e historias de clientes', caption: 'La nueva grilla de redes sociales de Justo' },
    },
  ],
};

const cornershopProject = {
  stack: ['figma', 'maze'],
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
  body: 'At Cornershop by Uber I worked on two decisions that could come up during the same shopping trip. At sign-in, how could we check that someone had access to the account’s email without making them start over? In the store directory, how could they tell who could deliver sooner? I designed email verification and helped integrate Spid in Santiago.',
  sections: [
    {
      anchor: 'context',
      title: 'Protecting account access',
      paragraphs: [
        'The team’s initial analysis estimated that about 15% of sign-ins came from someone other than the account holder. At least half of those sign-ins were flagged as potentially fraudulent. At the same time, about 25% of users struggled to remember their email address or password.',
        'We had less than two months to launch the first version and one month for design. With so many people already having trouble signing in, we kept the familiar steps and fitted verification into the existing flow.',
      ],
      diagram: {
        kind: 'estimates',
        values: [
          [15, 'of sign-ins came from someone other than the account holder.'],
          [25, 'of users had trouble remembering their credentials.'],
        ],
        caption: 'The team’s initial estimates. Each row represents a different population.',
      },
    },
    {
      anchor: 'discovery',
      title: 'Four ways into sign-in',
      paragraphs: [
        'I reviewed the sign-in funnel with one question in mind. What was someone trying to do when we asked them to sign in? Mapping the paths from onboarding, stores, the cart and the account screen showed how a single verification step had to accommodate several intentions.',
        'In 2020, Cornershop brought its web storefront, originally built for desktop, into Uber Eats on mobile. Two years later, designing verification for the web also meant thinking about someone halfway through checkout on a phone.',
        'I agreed on the scope with design and product leads. Our team of four included a design assistant, a product manager, an engineer and me. I used Figma and Maze to work through the flow and its components.',
      ],
      image: { image: cornershopFlow, alt: 'Flow map from onboarding, store, cart, and account screens through email verification', caption: 'Entry points and paths through email verification' },
    },
    {
      anchor: 'verification',
      title: 'A six-digit code',
      paragraphs: [
        'My first drafts spent too many words explaining the process. The next version showed the destination email address, six spaces for a code and the option to request another one.',
        'I designed the field as a reusable component. Once someone filled in the six digits, the interface showed that it was checking the code. If something went wrong, the message needed to explain what to do next.',
      ],
      image: { image: cornershopVerification, alt: 'Email verification animation in the Cornershop mobile app', caption: 'Email verification in the Cornershop app' },
    },
    {
      anchor: 'prototyping',
      title: 'When the code fails',
      paragraphs: [
        'I started on iOS to understand how the existing screens behaved. I prototyped what a shopper would see with a valid, incorrect or expired code. Repeated failures needed a different response. A countdown showed when the field would accept input again.',
        'I reviewed these states with design, product and engineering to agree on scope and identify other flows the change might affect. I then adapted the interaction for Android and prepared a version for the web.',
      ],
      diagram: {
        start: 'Check code',
        paths: [
          ['check', 'Valid', 'Continue'],
          ['retry', 'Incorrect', 'Try again'],
          ['clock', 'Expired', 'Request a new code'],
        ],
        caption: 'Verification states. Repeated failed attempts trigger a temporary pause.',
      },
    },
    {
      anchor: 'validation',
      title: 'Security and confidence',
      paragraphs: [
        'In internal interviews, Cornershop colleagues said the extra step made them feel more secure signing in. Email verification helped strengthen security in the app for millions of users.',
        'The detail that best sums up the work comes at the end of the flow. Someone coming from their account returned to it. Someone placing an order could pick up at checkout after verifying their email.',
      ],
      image: { image: cornershopFlow, viewBox: '1360 84 408 225', alt: 'Detail of the verification flow showing confirmation on the account and checkout screens.', caption: 'Detail from the original map. Verification ends in the account or at checkout, depending on where the shopper started.' },
    },
    {
      anchor: 'spid',
      title: 'Spid Quick Commerce',
      paragraphs: [
        'In a separate project, I helped bring fast-delivery retailers to shoppers in Santiago through a partnership with Cencosud. Spid appeared in the same directory people already used to choose a store.',
        'The key decision was to show the delivery estimate before someone opened a store. In the screenshot, Spid shows 15 minutes alongside stores showing 60. For a shopper in a hurry, that difference mattered right at the point of comparison.',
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
  body: 'En Cornershop by Uber trabajé en dos decisiones que podían ocurrir durante una misma compra. Al iniciar sesión, ¿cómo comprobar que la persona tenía acceso al correo de la cuenta sin obligarla a empezar de nuevo? Al elegir una tienda, ¿cómo saber cuál podía llegar antes? Diseñé la verificación por correo y participé en la integración de Spid en Santiago.',
  sections: [
    {
      anchor: 'context',
      title: 'Proteger el acceso a la cuenta',
      paragraphs: [
        'El análisis inicial del equipo estimaba que cerca del 15 % de los inicios de sesión provenía de alguien distinto del titular. Al menos la mitad de esos accesos se consideraba potencialmente fraudulenta. Al mismo tiempo, cerca del 25 % de los usuarios tenía dificultades para recordar su correo o contraseña.',
        'Teníamos menos de dos meses para lanzar una primera versión y un mes para diseñarla. Con tantas personas que ya tenían problemas para entrar, decidimos conservar los pasos que conocían e incorporar la verificación dentro del recorrido existente.',
      ],
      diagram: {
        kind: 'estimates',
        values: [
          [15, 'de los inicios de sesión provenían de otra persona.'],
          [25, 'de los usuarios tenían problemas para recordar sus datos.'],
        ],
        caption: 'Estimaciones iniciales del equipo. Cada fila representa un grupo distinto.',
      },
    },
    {
      anchor: 'discovery',
      title: 'Cuatro puntos de entrada',
      paragraphs: [
        'Revisé el embudo de inicio de sesión con una pregunta en mente. ¿Qué estaba tratando de hacer cada persona cuando le pedíamos entrar a su cuenta? Al trazar el recorrido desde la bienvenida, las tiendas, el carrito y la cuenta, vi que un mismo paso de verificación tenía que dar continuidad a intenciones distintas.',
        'En 2020, Cornershop adaptó su tienda web, pensada originalmente para computadores, para que las personas pudieran hacer sus compras de supermercado desde Uber Eats. Dos años después, al diseñar la verificación para la web, también había que pensar en quien estaba a punto de pagar desde el celular.',
        'Acordé el alcance con los responsables de diseño y producto. En el equipo de cuatro trabajé junto a un asistente de diseño, un product manager y un desarrollador. Usé Figma y Maze para trabajar en el flujo y los componentes.',
      ],
      image: { image: cornershopFlow, alt: 'Mapa del flujo desde la bienvenida, la tienda, el carrito y la cuenta hasta la verificación por correo', caption: 'Puntos de entrada y recorridos de la verificación por correo' },
    },
    {
      anchor: 'verification',
      title: 'Un código de seis dígitos',
      paragraphs: [
        'Mis primeros bocetos dedicaban demasiado texto a explicar el proceso. En la siguiente versión, la pantalla mostraba el correo de destino, seis espacios para ingresar el código y la opción de pedir otro.',
        'Diseñé el campo como un componente reutilizable. Al completar los seis dígitos, la propia interfaz indicaba que estaba comprobando el código. Si algo fallaba, el mensaje tenía que orientar la siguiente acción.',
      ],
      image: { image: cornershopVerification, alt: 'Animación de la verificación por correo en la app móvil de Cornershop', caption: 'Verificación por correo en la app de Cornershop' },
    },
    {
      anchor: 'prototyping',
      title: 'Qué pasa si el código falla',
      paragraphs: [
        'Empecé por iOS para entender cómo se comportaban las pantallas que ya existían. Prototipé qué vería la persona con un código correcto, uno equivocado y uno vencido. Un caso requería un tratamiento distinto. Tras varios intentos fallidos, una cuenta regresiva indicaba cuándo se podía volver a escribir.',
        'Revisé los estados con diseño, producto y desarrollo para acordar el alcance e identificar otros flujos afectados. Después adapté la interacción a Android y preparé una versión para la web.',
      ],
      diagram: {
        start: 'Comprobar código',
        paths: [
          ['check', 'Correcto', 'Continuar'],
          ['retry', 'Incorrecto', 'Volver a intentar'],
          ['clock', 'Vencido', 'Pedir otro código'],
        ],
        caption: 'Mapa de los estados de verificación. Los intentos fallidos repetidos activan una pausa temporal.',
      },
    },
    {
      anchor: 'validation',
      title: 'Seguridad y confianza',
      paragraphs: [
        'En las entrevistas internas, colegas de Cornershop dijeron que el paso adicional les daba más confianza al iniciar sesión. La verificación por correo ayudó a reforzar la seguridad de la app para millones de usuarios.',
        'El detalle que mejor resume el trabajo está al final del recorrido. Quien venía de la cuenta volvía a ella. Quien estaba haciendo un pedido podía retomar la compra después de verificar su correo.',
      ],
      image: { image: cornershopFlow, viewBox: '1360 84 408 225', alt: 'Detalle del flujo con las pantallas de confirmación en la cuenta y en el pago.', caption: 'Detalle del mapa original. La verificación termina en la cuenta o en la compra, según el punto de partida.' },
    },
    {
      anchor: 'spid',
      title: 'Spid y el despacho rápido',
      paragraphs: [
        'En otro proyecto, ayudé a integrar comercios con despacho rápido para usuarios de Santiago a través de una alianza con Cencosud. Spid apareció en el mismo catálogo donde las personas ya elegían su tienda.',
        'La decisión clave fue mostrar la estimación de entrega antes de abrir la tienda. En la captura, Spid indica 15 minutos y las opciones vecinas muestran 60. Para alguien que necesitaba comprar rápido, esa diferencia importaba justo en el momento de comparar.',
      ],
      image: { image: cornershopSpid, alt: 'Catálogo de tiendas de Cornershop en Santiago con un estimado de entrega de 15 minutos en la tarjeta de Spid', caption: 'Spid en el catálogo de tiendas de Cornershop en Santiago' },
    },
  ],
};

const topsortProject = {
  stack: ['figma'],
  id: 'topsort', title: 'Topsort', year: '2026', logo: topsortLogo,
};

const topsortEn = {
  ...topsortProject,
  stackExtras: ['Design tokens', 'Component library'],
  category: 'Design Leadership · Brand & Product Systems',
  skills: ['Design leadership', 'Brand strategy', 'Product design', 'Design systems'],
  cover: { image: topsortCover, alt: 'Person jumping against a blue sky with pink balloons' },
  website: { label: 'Visit Topsort', href: 'https://www.topsort.com/' },
  body: 'A Topsort ad needs to catch your eye. In the campaign dashboard, you need that same attention to choose between impressions, clicks and conversions. I led a team of four designers at Topsort. Together we decided which parts of the identity should carry across both settings and which should change with the task.',
  sections: [
    {
      anchor: 'previous-brand',
      title: 'Reading the old identity',
      paragraphs: [
        'I put campaign materials next to the product navigation. In an ad, saturated blue and orange drew the eye to one idea. In the dark sidebar, shortcuts to tools like Toppie and Data Room competed for attention with the button to create a campaign.',
        'That comparison gave me a way to judge the redesign. On each screen, I wanted to be able to point to the first thing someone using it should notice.',
      ],
      image: { image: topsortPreviousBrand, alt: 'Previous Topsort campaign graphics, dark navigation, and wordmark', caption: 'The identity before the refresh' },
    },
    {
      anchor: 'brand',
      title: 'What had to stay consistent',
      paragraphs: [
        'The website, events, AI tools and ads dashboard needed a shared identity. One of our first decisions was how far we could move from the previous brand and still feel familiar.',
        'We explored a constellation as a way to connect data, intelligence and commerce infrastructure. In the identity system, we considered how much space the brand would have in each setting. The symbol stands alone in a small space, while horizontal and vertical versions pair it with the name when there’s more room.',
      ],
      image: { image: topsortBrand, alt: 'Topsort visual identity board with wordmark variations and a color palette', caption: 'Visual identity exploration for Topsort' },
    },
    {
      anchor: 'moodboard',
      title: 'A voice for each product',
      paragraphs: [
        'The role of each product guided our search for visual references. Clouds and soft gradients made a friendly starting point for Tomi, the AI assistant. For Toppie we explored brighter pinks and an expressive character. Night skies gave us a darker palette for talking about T-Brain and the commerce model.',
        'Looking at the references together helped us discuss how much each product could vary while keeping the family recognizable.',
      ],
      image: { image: topsortMoodboard, alt: 'Moodboard with color references, clouds, and night skies', caption: 'Visual exploration for Tomi, Toppie, and T-Brain' },
    },
    {
      anchor: 'campaigns',
      title: 'Taking the idea into campaigns',
      paragraphs: [
        'I tried two ways to tell a story about how people discover products. In the jumping portrait, the photograph takes center stage and the copy wraps around the figure. In the Toppie illustration, shopping bags help tell the story before you read the headline.',
        'Looking across the series, I wanted a type-only execution to work just as well. The typography and use of color in the headlines connected the pieces even as the subject changed.',
      ],
      image: { image: topsortCampaigns, alt: 'Campaign cards with the jumping portrait, gradient headlines, and illustrated characters', caption: 'Campaign explorations for the new identity' },
    },
    {
      anchor: 'product',
      title: 'Choosing a campaign objective',
      paragraphs: [
        'Sponsored listings, banners and reporting had grown at different speeds. To bring the new identity into the product, I focused on one decision in campaign setup. After preparing the creative, the advertiser needs to tell the automated bidding system what to optimize for.',
        'With manual bidding, an advertiser sets the most they’ll pay in an auction. With automated bidding, Topsort adjusts bids to pursue a goal. That changes what the screen needs to explain. Someone introducing a new product may care about getting it seen, while someone promoting a familiar item may want shoppers to take a specific action.',
        'The design gives three options equal weight until the advertiser picks one. Choosing impressions puts a blue outline around the selection. A panel alongside it explains that the campaign will prioritize exposure. The progress indicator above shows that launch is still a step away.',
      ],
      image: { image: topsortDashboard, alt: 'Topsort dashboard concept with navigation and a campaign setup flow', caption: 'Applying the new visual direction to a campaign workflow' },
      diagram: {
        start: 'Creative ready · Choose objective',
        paths: [
          ['eye', 'Impressions', 'Show the ad'],
          ['pointer', 'Clicks', 'Drive visits'],
          ['target', 'Conversions', 'Prompt an action'],
        ],
        end: 'Launch campaign',
        caption: 'Campaign flow map. The selected objective guides automated bidding.',
      },
    },
    {
      anchor: 'product-experience',
      title: 'From sign-in to the dashboard',
      paragraphs: [
        'At sign-in, the person has one immediate task. I left room for Tomi and soft gradients beside the form. The other side groups the ways to sign in, including Google or Microsoft, email and enterprise single sign-on.',
        'Once inside, the question changes. To understand how a campaign is doing, an advertiser needs to read the clicks chart alongside spend, sales and the status of recent campaigns. On that screen I reserved color for distinguishing data and actions.',
        'Reading those figures together takes some care. A shopper can click an ad today and buy days later. Topsort lets teams set an attribution window for each ad format, so a sale can still count toward the campaign after the day of the click.',
      ],
      image: { image: topsortExperience, alt: 'Topsort dashboard and sign-in screen with the Tomi character', caption: 'The visual system across sign-in and the dashboard' },
      diagram: {
        start: 'Sign in',
        paths: [
          ['profile', 'Account', 'Google or Microsoft'],
          ['mail', 'Email', 'Password or magic link'],
          ['key', 'Enterprise', 'Single sign-on'],
        ],
        end: 'Campaign dashboard',
        caption: 'Sign-in map. Each authentication method leads to the same dashboard.',
      },
    },
    {
      anchor: 'foundations',
      title: 'Decisions the team could reuse',
      paragraphs: [
        'Together we translated these decisions into design tokens, components and interaction patterns. The gradient for creating a campaign has a different name from the one associated with Tomi. The account menu shows which view is active and how to switch between marketplace and vendor views.',
        'For me, the value of the system was making it clear when to use each element. Design and engineering could start from the same rule on the next screen, including when working with AI tools.',
      ],
      image: { image: topsortComponents, alt: 'Design tokens, navigation states, and account menus for Topsort', caption: 'Color tokens and reusable navigation components' },
    },
  ],
};

const topsortEs = {
  ...topsortProject,
  stackExtras: ['Tokens de diseño', 'Biblioteca de componentes'],
  category: 'Liderazgo de diseño · Marca y sistemas de producto',
  skills: ['Liderazgo de diseño', 'Estrategia de marca', 'Diseño de producto', 'Sistemas de diseño'],
  cover: { image: topsortCover, alt: 'Persona saltando con globos rosados sobre un cielo azul' },
  website: { label: 'Visitar Topsort', href: 'https://www.topsort.com/' },
  body: 'Una campaña de Topsort tenía que captar la atención. En el panel de campañas, esa misma atención hacía falta para elegir entre impresiones, clics y conversiones. Como Design Lead, estuve a cargo de cuatro diseñadores. Juntos decidimos qué partes de la identidad debían mantenerse en ambos lugares y cuáles debían cambiar según la tarea.',
  sections: [
    {
      anchor: 'previous-brand',
      title: 'Qué mostraba la marca anterior',
      paragraphs: [
        'Puse las piezas de campaña junto a la navegación del producto. En una pieza comercial, el azul y el naranja intensos dirigían la mirada hacia una sola idea. En la barra lateral oscura, los accesos a herramientas como Toppie y Data Room compartían protagonismo con el botón para crear una campaña.',
        'Esa comparación me dio un criterio para la renovación. En cada pantalla tenía que poder identificar qué debía mirar primero la persona que la usaba.',
      ],
      image: { image: topsortPreviousBrand, alt: 'Piezas de campaña, navegación oscura y logotipo anterior de Topsort', caption: 'La identidad antes de la renovación' },
    },
    {
      anchor: 'brand',
      title: 'Qué debía mantenerse',
      paragraphs: [
        'El sitio, los eventos, las herramientas de IA y el panel de anuncios necesitaban una identidad común. Una de las primeras decisiones del equipo fue definir cuánto podíamos alejarnos de la marca anterior sin perder reconocimiento.',
        'Exploramos la idea de una constelación para conectar datos, inteligencia e infraestructura de comercio. Al diseñar el sistema, tuvimos en cuenta cuánto espacio tendría la marca en cada contexto. El símbolo funciona solo en un espacio pequeño y las versiones horizontal y vertical permiten acompañarlo con el nombre cuando hay más espacio.',
      ],
      image: { image: topsortBrand, alt: 'Exploración de la identidad visual de Topsort con variantes del logotipo y paleta de color', caption: 'Exploración de la identidad visual de Topsort' },
    },
    {
      anchor: 'moodboard',
      title: 'Un tono para cada producto',
      paragraphs: [
        'La función de cada producto orientó nuestra búsqueda de referencias. Para Tomi, el asistente de IA, buscamos la cercanía de las nubes y los degradados suaves. Para Toppie exploramos rosas más intensos y un personaje expresivo. Las referencias de cielos nocturnos nos dieron un registro más oscuro para hablar de T-Brain y del modelo de comercio.',
        'Comparar las referencias juntas nos permitió discutir qué podía variar de una pieza a otra sin tener que rediseñar la marca en cada ocasión.',
      ],
      image: { image: topsortMoodboard, alt: 'Tablero de referencias con paletas de color, nubes y cielos nocturnos', caption: 'Exploración visual para Tomi, Toppie y T-Brain' },
    },
    {
      anchor: 'campaigns',
      title: 'Del concepto a las campañas',
      paragraphs: [
        'Probé dos maneras de contar cómo las personas descubren productos. En la pieza del salto, la fotografía ocupa el centro y el texto se reparte alrededor de la figura. En la de Toppie, las bolsas de compra ayudan a explicar el mensaje antes de leer el titular.',
        'Al ver la serie completa, me interesaba que también funcionara una pieza hecha solo con palabras. La tipografía y el uso del color en los titulares daban continuidad a la serie cuando cambiaba el protagonista.',
      ],
      image: { image: topsortCampaigns, alt: 'Piezas de campaña con la foto del salto, titulares con degradados y personajes', caption: 'Exploraciones de campaña con la nueva identidad' },
    },
    {
      anchor: 'product',
      title: 'Elegir el objetivo de campaña',
      paragraphs: [
        'Los anuncios patrocinados, los banners y los reportes habían crecido a ritmos distintos. Para llevar la nueva identidad al producto, trabajé sobre una decisión concreta del flujo de creación de campañas. Después de preparar las piezas, el anunciante tiene que decirle al sistema de pujas automáticas qué quiere optimizar.',
        'En una puja manual, el anunciante fija cuánto está dispuesto a pagar como máximo en una subasta. En una automática, Topsort ajusta las pujas según la meta. Eso cambia lo que la pantalla tiene que explicar. Al lanzar un producto puede interesar que más personas lo vean, mientras que para uno conocido puede importar que hagan una compra.',
        'En el diseño, las tres opciones tienen el mismo peso hasta que se elige una. Al seleccionar impresiones, el borde azul identifica la elección y el panel lateral explica que la campaña priorizará la exposición del anuncio. El indicador superior deja claro que todavía falta el lanzamiento.',
      ],
      image: { image: topsortDashboard, alt: 'Concepto del dashboard de Topsort con navegación y un flujo de configuración de campaña', caption: 'La nueva dirección visual aplicada a un flujo de campañas' },
      diagram: {
        start: 'Piezas listas · Elegir objetivo',
        paths: [
          ['eye', 'Impresiones', 'Mostrar el anuncio'],
          ['pointer', 'Clics', 'Generar visitas'],
          ['target', 'Conversiones', 'Lograr una acción'],
        ],
        end: 'Lanzar campaña',
        caption: 'Mapa conceptual del flujo de campaña. El objetivo elegido guía las pujas automáticas.',
      },
    },
    {
      anchor: 'product-experience',
      title: 'Del acceso al panel',
      paragraphs: [
        'Al iniciar sesión, la persona tiene una tarea acotada. Dejé espacio para Tomi y los degradados junto al formulario. Las opciones de acceso se agrupan en el otro lado, donde se puede elegir una cuenta de Google o Microsoft, ingresar con correo o usar el acceso corporativo.',
        'Una vez dentro, la pregunta cambia. Para saber cómo va una campaña hay que relacionar el gráfico de clics con el gasto, las ventas y el estado de las campañas recientes. En esa pantalla reservé el color para distinguir los datos y las acciones.',
        'Para interpretar esas cifras importa el tiempo. Alguien puede hacer clic en un anuncio hoy y comprar varios días después. Topsort permite definir para cada formato de anuncio durante cuántos días se puede atribuir esa compra a la campaña.',
      ],
      image: { image: topsortExperience, alt: 'Dashboard y pantalla de inicio de sesión de Topsort con el personaje Tomi', caption: 'El sistema visual en el inicio de sesión y el dashboard' },
      diagram: {
        start: 'Iniciar sesión',
        paths: [
          ['profile', 'Cuenta', 'Google o Microsoft'],
          ['mail', 'Correo', 'Contraseña o enlace de acceso'],
          ['key', 'Empresa', 'Inicio de sesión único'],
        ],
        end: 'Panel de campañas',
        caption: 'Mapa de acceso. Los métodos de identificación convergen en el mismo panel.',
      },
    },
    {
      anchor: 'foundations',
      title: 'Decisiones que se pueden reutilizar',
      paragraphs: [
        'Con el equipo tradujimos estas decisiones en tokens de diseño, componentes y patrones de interacción. Por ejemplo, el degradado del botón para crear una campaña tiene un nombre distinto del que identifica a Tomi. El menú de cuenta muestra qué vista está activa y cómo cambiar entre marketplace y vendedor.',
        'Para mí, el aporte del sistema fue dejar claro cuándo usar cada recurso. Diseño e ingeniería podían partir de la misma regla al construir otra pantalla, incluso al trabajar con herramientas de IA.',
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
    pauseCover: 'Pausar animación de portada',
    playCover: 'Reanudar animación de portada',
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
        { text: 'Topsort', company: 'topsort', href: 'https://www.topsort.com' },
        { text: ' como líder de diseño, donde lideré un equipo de cuatro diseñadores.' },
      ],
      [
        { text: 'Anteriormente trabajé en ' },
        { text: 'Get Justo', company: 'justo', href: 'https://www.getjusto.com' },
        { text: ', ' },
        { text: 'Cornershop', company: 'cornershop', href: 'https://techcrunch.com/2021/06/21/uber-to-become-the-sole-owner-of-grocery-delivery-startup-cornershop/' },
        { text: ' y en otros proyectos como ' },
        { text: 'Itaú Chile', company: 'itau', href: 'https://www.itau.cl/personas' },
        { text: ' e ' },
        { text: 'I MILLE Italia', company: 'imille', href: 'https://imille.co/' },
        { text: '.' },
      ],
      [
        { text: 'En mi tiempo libre me gusta crear música con mi ' },
        { text: 'alterego', emoji: '🎤', href: 'https://music.apple.com/cl/artist/franentrenubes/1821644643' },
        { text: '. Estoy en ' },
        { text: 'Instagram', emoji: '📷', href: 'https://www.instagram.com/franentrenubes/' },
        { text: ' y en ' },
        { text: 'X', href: 'https://x.com/franentrenubes' },
        { text: '.' },
      ],
      [
        { text: 'Puedes escribirme a mi ' },
        { text: 'email', emoji: '✉️', href: 'mailto:' },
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
    pauseCover: 'Pause cover animation',
    playCover: 'Resume cover animation',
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
        { text: 'Topsort', company: 'topsort', href: 'https://www.topsort.com' },
        { text: ' as Design Lead, where I led a team of four designers.' },
      ],
      [
        { text: 'Previously, I worked at ' },
        { text: 'Get Justo', company: 'justo', href: 'https://www.getjusto.com' },
        { text: ', ' },
        { text: 'Cornershop', company: 'cornershop', href: 'https://techcrunch.com/2021/06/21/uber-to-become-the-sole-owner-of-grocery-delivery-startup-cornershop/' },
        { text: ', and on other projects with ' },
        { text: 'Itaú Chile', company: 'itau', href: 'https://www.itau.cl/personas' },
        { text: ' and ' },
        { text: 'I MILLE Italy', company: 'imille', href: 'https://imille.co/' },
        { text: '.' },
      ],
      [
        { text: 'In my free time, I like making music with my ' },
        { text: 'alter ego', emoji: '🎤', href: 'https://music.apple.com/cl/artist/franentrenubes/1821644643' },
        { text: '. Find me on ' },
        { text: 'Instagram', emoji: '📷', href: 'https://www.instagram.com/franentrenubes/' },
        { text: ' and ' },
        { text: 'X', href: 'https://x.com/franentrenubes' },
        { text: '.' },
      ],
      [
        { text: 'You can reach me by ' },
        { text: 'email', emoji: '✉️', href: 'mailto:' },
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
