// Everything the site shows lives here. Edit this file, not the HTML.
// One exception: index.html keeps a plain-text copy of the bio, projects and contact
// details (#nb-static) for search engines. When you change those here, update it too.

window.PORTFOLIO = {
  name: 'Stylianos Kyriakou',
  firstName: 'Stylianos',
  handle: 'HotVaDer',
  location: 'Limassol, Cyprus',

  githubUser: 'HotVaDer',
  avatar: 'https://github.com/HotVaDer.png?size=400',
  photo: 'assets/img/me.jpg',
  passPhoto: 'assets/img/me-pass.jpg', // tight square crop of the photo for the paddock pass
  email: 'sk@stylianoskyriakou.com',
  phone: '+357 99 216265',
  linkedin: 'https://www.linkedin.com/in/stylianos-kyriakou-66a716300/',

  // Keep it short: the about page has room for about 400 characters
  bio: [
    "I'm Stylianos, a Computer Science student at the University of Cyprus and a web developer in Limassol. I build web apps and online stores with Next.js, Supabase and Stripe, from a scribble in a notebook to the live launch.",
    'My work so far: PhysioPath, a Greek-first assistant for physiotherapists, plus Exotic Lives, Fancy Accessories and the POAA Sea Marathon fundraiser.',
  ],

  // The list next to the photo on the about page
  aboutMe: [
    'studying Computer Science',
    'calisthenics addict',
    'cars, especially Porsches',
    'passionate about excellent work',
  ],

  // The boarding pass on the first page
  ticket: {
    flight: 'GT2RS',
    from: 'LIM', fromCity: 'Limassol, CY',
    to: 'ANY', toCity: 'Anywhere',
    passenger: 'KYRIAKOU/S',
  },

  // One notebook page per project
  projects: [
    {
      title: 'PhysioPath',
      kind: 'Startup · Healthcare AI',
      description: 'A Greek-first assistant for physiotherapists. At the end of a session the physio talks for 30 seconds, and PhysioPath writes the GeSY clinical note and a home exercise program the patient opens on their phone. The physio approves everything.',
      tags: ['Next.js', 'Supabase', 'Whisper + Claude'],
      note: 'you talk, it does the paperwork',
      repo: 'https://github.com/HotVaDer/PhysioPath',
      live: 'https://physio-path-nine.vercel.app',
      image: 'assets/img/physiopath.jpg',
    },
    {
      title: 'Exotic Lives',
      kind: 'E-commerce · Reptile shop',
      description: 'Online reptile shop in Cyprus: food, terrariums, lighting and habitat supplies, delivered across Cyprus and to Greece, plus a custom bioactive terrarium building service.',
      tags: ['Next.js', 'Supabase', 'Stripe'],
      note: 'bioactive terrariums, built to order',
      repo: '', // private
      live: 'https://exoticlives.com',
      image: 'assets/img/exoticlives.jpg',
    },
    {
      title: 'Fancy Accessories',
      kind: 'E-commerce · Beauty',
      description: 'Online store for gold-toned jewellery, Arabic perfumes and Korean cosmetics, with free shipping to Greece and Cyprus on orders over €100.',
      tags: ['Next.js', 'Supabase', 'Vercel'],
      note: 'everyday luxury, honestly priced',
      repo: '', // private
      live: 'https://fancy-accessories.vercel.app',
      image: 'assets/img/fancy-accessories.jpg',
    },
    {
      title: 'POAA Marathon',
      kind: 'Charity · Fundraiser',
      description: 'Greek-language fundraising site for the 2026 YGEIA Sea Marathon in Limassol, where 30 volunteers swam 8.5 km and ran 21 km to support POAA Limassol, which works for people with disabilities.',
      tags: ['Next.js', 'Static export', 'Charity'],
      note: '8.5\u00a0km swim + 21\u00a0km run',
      repo: '', // private
      live: 'https://poaa-marathon.vercel.app',
      image: 'assets/img/poaa.jpg',
    },
  ],

  // "More in the garage": live list of public repos
  repoCount: 6,
  hiddenRepos: [
    'HotVaDer.github.io', 'HotVaDer', 'skills-review-pull-requests',
    // university coursework
    'EPL231-Data-Structures', 'EPL232--Programming-Techniques-and-Tools', 'NTUA-Databases', 'DATABASES', 'OPERATINGSYSTEMS',
  ],

  contactBlurb: 'Got an idea, a project, or a spare seat in a GT2 RS? My inbox is open.',

  // The scribbled to-do list on the notes page
  notes: [
    { text: 'ship the next idea', done: false },
    { text: 'learn Robin Hood hashing', done: true },
    { text: 'hot lap on the Nordschleife', done: false },
    { text: 'GT2 RS (saving up…)', done: false },
  ],
};
