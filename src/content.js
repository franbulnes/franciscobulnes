import justoCover from './assets/projects/justo-cover.webp?progressive';
import justoSocialGrid from './assets/projects/justo-social-grid.webp?progressive';
import justoWebsite from './assets/projects/justo-website.mp4';
import justoWebsitePoster from './assets/projects/justo-website-poster.webp';

const justoWebsiteVideo = { src: justoWebsite, poster: justoWebsitePoster, width: 1280, height: 708 };

const justoProject = {
  id: 'justo',
  title: 'Justo',
  year: '2025',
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
      paragraphs: ['I worked on the design of Justo’s AI-powered inventory tool. Inventory made the broader promise of AI concrete. It gave the work a real question to address from the perspective of a restaurant team: how can AI help me keep track of stock during a busy day?'],
    },
    {
      anchor: 'seccion-2',
      title: 'Plan upgrades',
      paragraphs: ['I worked on the flow that lets customers upgrade their Justo subscription. I focused on explaining what changes when a restaurant moves to a different plan, so owners can judge whether the added tools fit the way their business operates before deciding.'],
    },
    {
      anchor: 'seccion-3',
      title: 'Restaurant self-service kiosk',
      paragraphs: ['I worked on the interface for a self-service kiosk that lets guests place orders inside the restaurant. Designing for a shared screen meant thinking about someone using it for the first time, often while others were waiting. I focused on making it easy to browse the menu, review a selection, and see what to do next.'],
    },
    {
      anchor: 'seccion-4',
      title: 'Social media and marketing',
      paragraphs: ['I carried the new visual direction into Justo’s social feed. I simplified the grid and used AI-generated assets alongside restaurant photography, product screens, and customer stories. A clearer hierarchy helped give each post one main idea while keeping the feed recognizable as Justo.'],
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
      paragraphs: ['Trabajé en el diseño de la herramienta de inventario con IA de Justo. El inventario aterrizaba la promesa de la IA en una tarea concreta. La pregunta, desde el punto de vista del equipo de un restaurante, era cómo la IA podía ayudar a llevar el control del stock en medio de una jornada agitada.'],
    },
    {
      anchor: 'seccion-2',
      title: 'Actualización de planes',
      paragraphs: ['Trabajé en el flujo que permite a los clientes actualizar su suscripción a Justo. Me enfoqué en explicar qué cambia al pasar a otro plan, para que cada restaurante pudiera evaluar si las herramientas adicionales le servían antes de decidir.'],
    },
    {
      anchor: 'seccion-3',
      title: 'Tótem de autoatención',
      paragraphs: ['Trabajé en la interfaz de un tótem que permite hacer pedidos dentro del restaurante. Diseñar para una pantalla compartida implicaba pensar en alguien que la usa por primera vez, muchas veces con otras personas esperando. Me enfoqué en que fuera fácil recorrer el menú, revisar la selección y entender cómo seguir.'],
    },
    {
      anchor: 'seccion-4',
      title: 'Redes sociales y marketing',
      paragraphs: ['Llevé la nueva línea gráfica a las redes sociales de Justo. Simplifiqué la grilla y usé recursos generados con IA junto con fotografías de restaurantes, pantallas del producto e historias de clientes. Una jerarquía más clara permitió darle una idea principal a cada pieza y mantener una identidad reconocible en el conjunto.'],
      image: { image: justoSocialGrid, alt: 'Grilla de 24 publicaciones de Justo con funciones del producto, fotos de restaurantes e historias de clientes', caption: 'La nueva grilla de redes sociales de Justo' },
    },
  ],
};

const cornershopProject = {
  id: 'cornershop',
  title: 'Cornershop by Uber',
};

const cornershopEn = {
  ...cornershopProject,
  category: 'Product Design · Account Verification',
  skills: ['UX/UI', 'Design decisions', 'UI components', 'Flow design', 'Prototyping'],
  body: 'I designed an email verification step for Cornershop’s grocery app. The goal was to make it harder for someone else to access an account while keeping sign-in familiar for customers who just wanted to get back to their order.',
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
    },
    {
      anchor: 'verification',
      title: 'Designing email verification',
      paragraphs: [
        'The proposal added a screen for entering a one-time code sent by email. I designed a reusable code field and gave customers clear feedback while verification was in progress and when it succeeded. The flow also covered incorrect or expired codes, resending a code, and a temporary pause after repeated failed attempts.',
        'The first drafts leaned on text to explain what was happening. I simplified the final proposal so the code field and messaging made the next action clear. The component could also support a future passwordless sign-in flow.',
      ],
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
      title: 'Early feedback',
      paragraphs: [
        'In a few rounds of internal interviews, Cornershop colleagues said the extra verification step made sign-in feel more secure. The design was in peer review and the project was in late development at the time of this case study, with launch and production measurement still ahead.',
      ],
    },
  ],
};

const cornershopEs = {
  ...cornershopProject,
  category: 'Diseño de producto · Verificación de cuentas',
  skills: ['UX/UI', 'Decisiones de diseño', 'Componentes de interfaz', 'Diseño de flujos', 'Prototipado'],
  body: 'Diseñé un paso de verificación por correo para la app de compras de Cornershop. Buscábamos proteger el acceso a las cuentas y mantener un inicio de sesión familiar para quienes solo querían retomar su pedido.',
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
    },
    {
      anchor: 'verification',
      title: 'Diseño de la verificación por correo',
      paragraphs: [
        'La propuesta sumaba una pantalla para ingresar un código de un solo uso enviado por correo. Diseñé un campo reutilizable y estados que indicaban cuándo se estaba verificando el código y cuándo la verificación había sido exitosa. El flujo también contemplaba códigos incorrectos o vencidos, el reenvío del código y una pausa temporal tras varios intentos fallidos.',
        'Los primeros bocetos dependían de mucho texto para explicar qué estaba pasando. Simplifiqué la propuesta final para que el campo y los mensajes dejaran clara la siguiente acción. El componente también podía servir como base para un futuro inicio de sesión sin contraseña.',
      ],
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
      title: 'Primeras impresiones',
      paragraphs: [
        'En varias rondas de entrevistas internas, colegas de Cornershop comentaron que el paso de verificación les daba más confianza al iniciar sesión. Cuando documenté el caso, el diseño estaba en revisión por pares y el proyecto se encontraba en su etapa final de desarrollo, con el lanzamiento y la medición en producción aún pendientes.',
      ],
    },
  ],
};

// Keep project IDs aligned across languages, including projects with a single language.
export const content = {
  es: {
    languageLabel: 'Idioma',
    cvLabel: 'Ver CV (PDF, se abre en otra pestaña)',
    projectSkills: 'Habilidades',
    avatarAlt: 'Avatar de',
    name: 'fran bulnes',
    location: 'Santiago, Chile',
    timeZone: 'America/Santiago',
    email: 'fbulnes93@gmail.com',
    introduction: 'Diseño cosas para la pantalla y, a veces, para fuera de ella.',
    biography: [
      [
        { text: 'Nacído y criado en Santiago de Chile (donde vivo actualmente). Hoy trabajo en ' },
        { text: 'Topsort', href: 'https://www.topsort.com' },
        { text: ' como Lider de Diseño.' },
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
    updated: 'Actualizado en octubre del 2026',
    closeDialog: 'Cerrar detalle',
    home: 'Inicio',
    projectSections: 'Secciones de',
    projectIntroduction: 'Introducción',
    projectImageUnavailable: 'Imagen no disponible',
    projects: [justoEs, cornershopEs],
    notes: [
      { id: 'nota-uno', title: 'Sobre hacer espacio para lo inesperado', date: '12 oct, 2026', readingTime: '3 min', body: 'Hay días en los que la mejor idea aparece justo cuando dejamos de buscarla.', details: 'Este texto es un placeholder para una futura nota. Aquí podremos escribir sobre el proceso creativo, compartir una observación o guardar algo que merezca una segunda mirada.', type: 'note' },
      { id: 'nota-dos', title: 'Las cosas pequeñas también cuentan', date: '28 sep, 2026', readingTime: '2 min', body: 'Un detalle casi invisible puede cambiar cómo se siente una experiencia entera.', details: 'Una nota de ejemplo sobre prestar atención: a los espacios, a los silencios y a las pequeñas decisiones que hacen que algo se sienta bien.', type: 'note' },
      { id: 'nota-tres', title: 'Un cuaderno sin demasiadas reglas', date: '03 sep, 2026', readingTime: '4 min', body: 'Un lugar para probar, tachar y volver a empezar. Sin necesidad de que todo esté terminado.', details: 'Pronto este espacio tendrá ideas propias. Mientras tanto, estas palabras nos ayudan a ver el ritmo de la página y a imaginar cómo se sentirá leerla.', type: 'note' },
    ],
  },
  en: {
    languageLabel: 'Language',
    cvLabel: 'View CV (PDF, opens in a new tab)',
    projectSkills: 'Skills',
    avatarAlt: 'Avatar of',
    name: 'fran bulnes',
    location: 'Santiago, Chile',
    timeZone: 'America/Santiago',
    email: 'fbulnes93@gmail.com',
    introduction: 'I design things for screens and, sometimes, beyond them.',
    biography: [
      [
        { text: 'Born and raised in Santiago, Chile, where I still live. I currently work at ' },
        { text: 'Topsort', href: 'https://www.topsort.com' },
        { text: ' as a Design Lead.' },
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
    updated: 'Updated October 2026',
    closeDialog: 'Close project details',
    home: 'Home',
    projectSections: 'Sections in',
    projectIntroduction: 'Introduction',
    projectImageUnavailable: 'Image unavailable',
    projects: [justoEn, cornershopEn],
    notes: [
      { id: 'note-one', title: 'Making room for the unexpected', date: 'Oct 12, 2026', readingTime: '3 min', body: 'Some days, the best idea shows up just after we stop looking for it.', details: 'This is sample copy for a future note. It can hold a thought about the creative process, an observation, or something worth a second look.', type: 'note' },
      { id: 'note-two', title: 'Small things matter too', date: 'Sep 28, 2026', readingTime: '2 min', body: 'A nearly invisible detail can change how an entire experience feels.', details: 'A sample note about paying attention to spaces, pauses, and the small decisions that make something feel right.', type: 'note' },
      { id: 'note-three', title: 'A notebook without too many rules', date: 'Sep 03, 2026', readingTime: '4 min', body: 'A place to try, cross things out, and start again without needing everything to be finished.', details: 'This space will soon hold original ideas. For now, this sample helps set the rhythm of the page and imagine what it will feel like to read.', type: 'note' },
    ],
  },
};
