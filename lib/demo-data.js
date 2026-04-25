export const demoSiteSettings = {
  id: 1,
  clinicName: 'DEMTIS Dental Clinic',
  tagline: 'Sourires sains, soins humains.',
  city: 'Casablanca',
  country: 'Maroc',
  phone: '+212 6 00 00 00 00',
  whatsapp: '+212600000000',
  email: 'contact@demtis.ma',
  address: '123 Boulevard Exemple, Casablanca, Maroc',
  openingHours: 'Lun - Ven : 09:00 - 19:00\nSam : 09:00 - 14:00\nDim : Fermé',
  heroTitle: 'Clinique dentaire moderne au service de votre sourire',
  heroSubtitle: 'Soins esthétiques, implantologie, orthodontie et suivi personnalisé dans un cadre rassurant, lumineux et professionnel.',
  aboutTitle: 'Une expérience dentaire plus sereine',
  aboutText: 'Notre clinique propose une approche globale : écoute, diagnostic précis, explications claires et soins adaptés à chaque patient. Nous mettons l’accent sur l’hygiène, le confort et la prévention.',
  mapEmbedUrl: 'https://www.google.com/maps?q=Casablanca&output=embed',
  seoTitle: 'DEMTIS Dental Clinic | Clinique dentaire moderne',
  seoDescription: 'Clinique dentaire premium au Maroc : implantologie, orthodontie, blanchiment, facettes et soins complets sur rendez-vous.'
};

export const demoServices = [
  {
    id: 1,
    title: 'Blanchiment dentaire',
    slug: 'blanchiment-dentaire',
    excerpt: 'Éclaircissez votre sourire grâce à des protocoles sûrs et encadrés.',
    content: 'Le blanchiment dentaire est une solution esthétique permettant d’éclaircir la teinte des dents tout en respectant l’émail.',
    benefits: 'Sourire plus lumineux\nRésultat rapide\nProcédure non invasive',
    indications: 'Jaunissement naturel\nTaches liées au café ou au thé\nPréparation à un événement',
    steps: 'Consultation et bilan\nPréparation\nApplication du protocole\nConseils post-soin',
    faqs: 'Est-ce douloureux ? | Le soin est généralement bien toléré.\nLe résultat dure-t-il ? | Oui, selon l’hygiène et les habitudes.',
    heroImage: '/placeholders/service.svg',
    published: true,
    order: 1
  },
  {
    id: 2,
    title: 'Implantologie',
    slug: 'implantologie',
    excerpt: 'Remplacez une ou plusieurs dents de façon durable et naturelle.',
    content: 'L’implantologie permet de restaurer la fonction et l’esthétique avec une solution stable et durable.',
    benefits: 'Stabilité durable\nConfort\nPréservation de l’os',
    indications: 'Dent absente\nÉdentement partiel\nBesoin de réhabilitation',
    steps: 'Bilan\nPlanification\nPose\nCicatrisation\nCouronne',
    faqs: 'Est-ce une solution durable ? | Oui, avec un bon suivi.\nFaut-il plusieurs séances ? | Souvent oui, selon le cas.',
    heroImage: '/placeholders/service.svg',
    published: true,
    order: 2
  },
  {
    id: 3,
    title: 'Orthodontie / Invisalign',
    slug: 'orthodontie-invisalign',
    excerpt: 'Alignez les dents avec une solution adaptée à votre sourire.',
    content: 'Nous proposons des solutions modernes pour corriger l’alignement dentaire.',
    benefits: 'Alignement progressif\nConfort\nRésultat harmonieux',
    indications: 'Chevauchement\nEspaces\nMauvais alignement',
    steps: 'Bilan\nPlanification\nMise en place\nContrôles réguliers',
    faqs: 'Les aligneurs sont-ils amovibles ? | Oui, dans la plupart des cas.',
    heroImage: '/placeholders/service.svg',
    published: true,
    order: 3
  }
];

export const demoDoctors = [
  {
    id: 1,
    fullName: 'Dr Nadia El Mansouri',
    slug: 'dr-nadia-el-mansouri',
    specialty: 'Dentisterie esthétique',
    bio: 'Approche douce, explications claires et accompagnement personnalisé.',
    yearsExperience: 12,
    photo: '/placeholders/doctor.svg',
    published: true,
    order: 1
  },
  {
    id: 2,
    fullName: 'Dr Youssef Benali',
    slug: 'dr-youssef-benali',
    specialty: 'Implantologie et chirurgie orale',
    bio: 'Plan de traitement structuré et suivi rigoureux.',
    yearsExperience: 10,
    photo: '/placeholders/doctor.svg',
    published: true,
    order: 2
  }
];

export const demoFaqs = [
  { id: 1, question: 'Comment prendre rendez-vous ?', answer: 'Vous pouvez remplir le formulaire en ligne ou nous appeler directement.', published: true, order: 1 },
  { id: 2, question: 'Acceptez-vous les urgences ?', answer: 'Oui, selon les disponibilités. Nous vous conseillons de nous appeler.', published: true, order: 2 },
  { id: 3, question: 'Proposez-vous un plan de traitement ?', answer: 'Oui, chaque patient reçoit une explication détaillée des étapes.', published: true, order: 3 }
];

export const demoGallery = [
  { id: 1, title: 'Salle de consultation', imageUrl: '/placeholders/gallery.svg', altText: 'Salle de consultation', category: 'Clinique', published: true, order: 1 },
  { id: 2, title: 'Accueil', imageUrl: '/placeholders/gallery.svg', altText: 'Espace accueil', category: 'Clinique', published: true, order: 2 },
  { id: 3, title: 'Équipement', imageUrl: '/placeholders/gallery.svg', altText: 'Équipement dentaire', category: 'Équipement', published: true, order: 3 }
];

export const demoTestimonials = [
  { id: 1, name: 'Sara B.', role: 'Patiente', quote: 'Une équipe douce et très professionnelle. Je recommande.', rating: 5, published: true, order: 1 },
  { id: 2, name: 'Omar T.', role: 'Patient', quote: 'Excellent accueil et résultat naturel.', rating: 5, published: true, order: 2 }
];

export const demoPosts = [
  {
    id: 1,
    title: 'Pourquoi le détartrage reste essentiel',
    slug: 'pourquoi-le-detartrage-reste-essentiel',
    excerpt: 'Le détartrage aide à prévenir l’inflammation gingivale et améliore l’hygiène bucco-dentaire.',
    content: 'Un détartrage régulier participe à une bonne santé bucco-dentaire et complète les gestes quotidiens d’hygiène.',
    coverImage: '/placeholders/blog.svg',
    featured: true,
    published: true,
    publishedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Facettes dentaires : pour qui ?',
    slug: 'facettes-dentaires-pour-qui',
    excerpt: 'Les facettes permettent de corriger certaines imperfections esthétiques de façon ciblée.',
    content: 'Les facettes dentaires sont indiquées dans certaines situations pour améliorer l’esthétique du sourire.',
    coverImage: '/placeholders/blog.svg',
    featured: false,
    published: true,
    publishedAt: new Date().toISOString()
  }
];
