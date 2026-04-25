const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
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
    }
  });

  const services = [
    {
      title: 'Blanchiment dentaire',
      slug: 'blanchiment-dentaire',
      excerpt: 'Éclaircissez votre sourire grâce à des protocoles sûrs et encadrés.',
      content: 'Le blanchiment dentaire est une solution esthétique permettant d’éclaircir la teinte des dents tout en respectant l’émail. Un examen préalable est réalisé pour garantir l’indication et la sécurité du soin.',
      benefits: 'Sourire plus lumineux\nRésultat rapide\nProcédure non invasive',
      indications: 'Coloration liée au café ou au thé\nJaunissement naturel\nPréparation à un événement',
      steps: 'Consultation et bilan\nDétartrage si nécessaire\nApplication du protocole de blanchiment\nConseils post-soin',
      faqs: 'Est-ce douloureux ? | Le soin est généralement bien toléré.\nCombien de temps dure le résultat ? | Cela dépend de l’hygiène et des habitudes alimentaires.',
      heroImage: '/placeholders/service.svg',
      icon: 'sparkles',
      order: 1
    },
    {
      title: 'Implantologie',
      slug: 'implantologie',
      excerpt: 'Remplacez une ou plusieurs dents de façon durable et naturelle.',
      content: 'L’implant dentaire permet de remplacer une dent absente par une racine artificielle stable, sur laquelle sera fixée une couronne.',
      benefits: 'Stabilité durable\nConfort au quotidien\nPréservation de l’os',
      indications: 'Dent absente\nÉdentement partiel\nAmélioration fonctionnelle et esthétique',
      steps: 'Bilan radiologique\nPlan de traitement\nPose de l’implant\nPériode d’ostéointégration\nMise en place de la couronne',
      faqs: 'L’implant est-il visible ? | Non, le résultat est conçu pour être naturel.\nFaut-il plusieurs séances ? | Oui, selon le cas clinique.',
      heroImage: '/placeholders/service.svg',
      icon: 'plus-circle',
      order: 2
    },
    {
      title: 'Orthodontie / Invisalign',
      slug: 'orthodontie-invisalign',
      excerpt: 'Alignez les dents avec une solution adaptée à votre sourire et votre rythme.',
      content: 'Nous proposons des solutions orthodontiques modernes pour les adolescents et les adultes, avec une attention particulière à l’esthétique et au confort.',
      benefits: 'Alignement progressif\nAmélioration fonctionnelle\nMeilleure harmonie du sourire',
      indications: 'Chevauchement dentaire\nEspaces interdentaires\nMauvais alignement',
      steps: 'Bilan orthodontique\nPlanification\nPose ou remise des aligneurs\nContrôles réguliers',
      faqs: 'Les aligneurs sont-ils amovibles ? | Oui, dans la plupart des cas.\nLe traitement est-il visible ? | Peu visible avec les aligneurs transparents.',
      heroImage: '/placeholders/service.svg',
      icon: 'layout-grid',
      order: 3
    }
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service
    });
  }

  const doctors = [
    {
      fullName: 'Dr Nadia El Mansouri',
      slug: 'dr-nadia-el-mansouri',
      specialty: 'Dentisterie esthétique et réhabilitation orale',
      bio: 'Le Dr Nadia accompagne les patients dans une approche rassurante et personnalisée, avec un intérêt particulier pour l’esthétique du sourire.',
      yearsExperience: 12,
      photo: '/placeholders/doctor.svg',
      order: 1
    },
    {
      fullName: 'Dr Youssef Benali',
      slug: 'dr-youssef-benali',
      specialty: 'Implantologie et chirurgie orale',
      bio: 'Le Dr Youssef intervient sur les plans de traitement complexes avec un protocole structuré et un accompagnement clair à chaque étape.',
      yearsExperience: 10,
      photo: '/placeholders/doctor.svg',
      order: 2
    }
  ];

  for (const doctor of doctors) {
    await prisma.doctor.upsert({
      where: { slug: doctor.slug },
      update: doctor,
      create: doctor
    });
  }

  const faqs = [
    {
      question: 'Comment prendre rendez-vous ?',
      answer: 'Vous pouvez remplir le formulaire en ligne ou nous contacter par téléphone ou WhatsApp.',
      order: 1
    },
    {
      question: 'Acceptez-vous les urgences dentaires ?',
      answer: 'Oui, selon les disponibilités du jour. Nous vous conseillons de nous appeler directement.',
      order: 2
    },
    {
      question: 'Proposez-vous des plans de traitement détaillés ?',
      answer: 'Oui, chaque patient reçoit une explication claire des étapes, délais et recommandations.',
      order: 3
    }
  ];

  for (const item of faqs) {
    await prisma.faqItem.create({ data: item }).catch(() => {});
  }

  const gallery = [
    { title: 'Salle de consultation', imageUrl: '/placeholders/gallery.svg', altText: 'Salle de consultation moderne', category: 'Clinique', order: 1 },
    { title: 'Espace accueil', imageUrl: '/placeholders/gallery.svg', altText: 'Accueil lumineux', category: 'Clinique', order: 2 },
    { title: 'Plateau technique', imageUrl: '/placeholders/gallery.svg', altText: 'Équipement clinique', category: 'Équipement', order: 3 }
  ];

  for (const item of gallery) {
    await prisma.galleryItem.create({ data: item }).catch(() => {});
  }

  const testimonials = [
    { name: 'Sara B.', role: 'Patiente', quote: 'Une équipe douce, ponctuelle et très professionnelle. J’ai enfin retrouvé confiance en mon sourire.', rating: 5, order: 1 },
    { name: 'Omar T.', role: 'Patient', quote: 'Explications très claires avant le traitement. Le résultat est naturel et le suivi excellent.', rating: 5, order: 2 }
  ];

  for (const item of testimonials) {
    await prisma.testimonial.create({ data: item }).catch(() => {});
  }

  const posts = [
    {
      title: 'Pourquoi le détartrage reste essentiel',
      slug: 'pourquoi-le-detartrage-reste-essentiel',
      excerpt: 'Le détartrage ne sert pas uniquement à blanchir les dents. Il aide surtout à prévenir l’inflammation gingivale.',
      content: 'Un détartrage régulier participe à une bonne santé bucco-dentaire. Il élimine les dépôts qui ne partent pas au brossage et réduit le risque de gingivite.',
      coverImage: '/placeholders/blog.svg',
      featured: true,
      published: true,
      publishedAt: new Date()
    },
    {
      title: 'Facettes dentaires : pour qui ?',
      slug: 'facettes-dentaires-pour-qui',
      excerpt: 'Les facettes permettent de corriger certaines imperfections esthétiques de façon ciblée.',
      content: 'Les facettes peuvent améliorer la forme, la couleur ou l’alignement visuel des dents dans certaines indications.',
      coverImage: '/placeholders/blog.svg',
      published: true,
      publishedAt: new Date()
    }
  ];

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: post,
      create: post
    });
  }

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: 'Site Admin', passwordHash },
    create: {
      name: 'Site Admin',
      email: adminEmail,
      passwordHash
    }
  });

  console.log('Database seeded successfully.');
  console.log(`Admin email: ${adminEmail}`);
  console.log(`Admin password: ${adminPassword}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
