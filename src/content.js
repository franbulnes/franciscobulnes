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
    projects: [justoEs],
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
    projects: [justoEn],
    notes: [
      { id: 'note-one', title: 'Making room for the unexpected', date: 'Oct 12, 2026', readingTime: '3 min', body: 'Some days, the best idea shows up just after we stop looking for it.', details: 'This is sample copy for a future note. It can hold a thought about the creative process, an observation, or something worth a second look.', type: 'note' },
      { id: 'note-two', title: 'Small things matter too', date: 'Sep 28, 2026', readingTime: '2 min', body: 'A nearly invisible detail can change how an entire experience feels.', details: 'A sample note about paying attention to spaces, pauses, and the small decisions that make something feel right.', type: 'note' },
      { id: 'note-three', title: 'A notebook without too many rules', date: 'Sep 03, 2026', readingTime: '4 min', body: 'A place to try, cross things out, and start again without needing everything to be finished.', details: 'This space will soon hold original ideas. For now, this sample helps set the rhythm of the page and imagine what it will feel like to read.', type: 'note' },
    ],
  },
};
