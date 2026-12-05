/* Canonical site content. Edit copy, figures and events here. */

export const org = {
  name: 'GPN DIGITAL GENZ',
  shortName: 'GPN',
  unit: 'Digital Genz',
  city: 'Kampala, Uganda',
  email: 'hello@gpndigitalgenz.org',
  hours: 'Mon–Fri, 9:00–17:00 EAT',
  foundedBy: 'Madam Cissy',
  signoff: "Empowering minds. Connecting girls. Transforming Uganda's digital future.",
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Girl Power', href: '#girl-power' },
  { label: 'Impact', href: '#impact' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  lineOne: 'THE FUTURE IS DIGITAL.',
  lineTwo: 'SHE IS PART OF IT.',
  sub: "Empowering Uganda's next generation through technology, digital education, innovation and the unstoppable power of girls.",
  meta: ['Kampala, Uganda', 'Girl Power Network'],
  photo: {
    src: '/images/hero.webp',
    alt: 'Three young Ugandan women working together at a laptop in a darkened training room',
    caption: 'Coding club, Kampala',
  },
}

export const about = {
  label: 'Who we are',
  headline: [
    'WE ARE NOT JUST',
    'TEACHING TECHNOLOGY.',
    'WE ARE OPENING DOORS',
    'TO THE FUTURE.',
  ],
  paragraphs: [
    'GPN DIGITAL GENZ is a technology education and girl empowerment organisation working across Uganda. We run practical training in digital skills, coding, robotics and artificial intelligence for young people who have been left out of the digital economy.',
    'Learners use real tools, build real projects and meet mentors who work in the industry. For girls, the programme is also a network: a place to keep learning, find work and lead.',
    'Training takes place in schools, community centres and partner labs in Kampala and upcountry districts.',
  ],
  facts: [
    { label: 'Founded by', value: 'Madam Cissy' },
    { label: 'Based in', value: 'Kampala, Uganda' },
    { label: 'Focus', value: 'Girls first' },
  ],
  photos: [
    {
      src: '/images/about-1.webp',
      alt: 'Two secondary schoolgirls in blue uniforms working at a classroom desk, Fatima Yusuf on Unsplash',
    },
    {
      src: '/images/about-2.webp',
      alt: 'Two schoolboys sharing a laptop in a classroom with a purple wall, ROMAN ODINTSOV on Pexels',
    },
  ],
}

/* Biography and leadership message are editable placeholders supplied for launch.
   The portrait slot is intentionally open until Madam Cissy's own photograph is provided. */
export const founder = {
  headline: 'THE VISION BEHIND THE MOVEMENT.',
  name: 'MADAM CISSY',
  role: 'Founder & Visionary Leader',
  quote:
    'Technology is the fastest route to opportunity in Uganda. Our job is to make sure girls are on that route early, with the skills and the confidence to stay.',
  bio: 'GPN DIGITAL GENZ was built to connect schools, trainers and partners around one goal: young people, especially girls, leaving our programmes with skills they can use for work.',
  mark: 'Girl Power Network · Kampala',
  portrait: null, // e.g. '/images/madam-cissy.webp' once supplied
  portraitAlt: 'Portrait of Madam Cissy, founder of GPN DIGITAL GENZ',
}

export const initiatives = [
  {
    title: 'Girls in Technology',
    desc: 'After-school code clubs for secondary school girls, running through the school year.',
    img: '/images/gp-lead.webp',
    alt: 'A young woman mentoring three teenage girls around a table with laptops and a robot',
    lead: true,
  },
  {
    title: 'Women in Digital Leadership',
    desc: 'Workshops on leading teams and projects in technology.',
    img: '/images/gp-2.webp',
    alt: 'Three African women working together on laptops, PICHA Stock on Pexels',
  },
  {
    title: 'Mentorship',
    desc: 'Learners paired with women working in the industry.',
    img: '/images/gp-3.webp',
    alt: 'Women seated around a table in discussion, Ninthgrid on Unsplash',
  },
  {
    title: 'Digital Skills Empowerment',
    desc: 'Everyday computer, internet and data skills.',
    img: '/images/gp-4.webp',
    alt: 'Three smiling young women in patterned headscarves, abubakar mamman on Pexels',
  },
  {
    title: 'Innovation and Entrepreneurship',
    desc: 'Turning an idea into a product and a business.',
    img: '/images/gp-5.webp',
    alt: 'African women working together at a long table, PICHA Stock on Pexels',
  },
  {
    title: 'Confidence and Career Development',
    desc: 'Interviews, CVs, public speaking and work experience.',
    img: '/images/gp-6.webp',
    alt: 'Three women reviewing work on a laptop, Christina Morillo on Pexels',
  },
]

/* Programmes. `span` and `height` are the desktop bento placement. */
export const programs = [
  {
    no: '01',
    name: 'Digital Literacy',
    desc: 'Using devices, the internet and online services safely.',
    level: 'Foundation',
    duration: '6 weeks',
    img: '/images/prog-digital-literacy.webp',
    alt: 'Students working across a school computer lab, Kenneth Chiamaka Ejiofor on Pexels',
    span: 7,
    height: 470,
  },
  {
    no: '02',
    name: 'Computer Skills',
    desc: 'Documents, spreadsheets, presentations and file management.',
    level: 'Foundation',
    duration: '8 weeks',
    span: 5,
    height: 300,
    offset: 56,
  },
  {
    no: '03',
    name: 'Coding and Programming',
    desc: 'Python fundamentals through small working projects.',
    level: 'Core',
    duration: '10 weeks',
    img: '/images/prog-coding.webp',
    alt: 'Woman coding at a laptop, Christina Morillo on Pexels',
    span: 5,
    height: 420,
  },
  {
    no: '04',
    name: 'Web Development',
    desc: 'HTML, CSS and JavaScript; build and publish a site.',
    level: 'Core',
    duration: '12 weeks',
    span: 3,
    height: 300,
    offset: 78,
  },
  {
    no: '05',
    name: 'Mobile Application Development',
    desc: 'Design and ship an Android app.',
    level: 'Advanced',
    duration: '12 weeks',
    span: 4,
    height: 300,
    offset: 78,
  },
  {
    no: '06',
    name: 'Artificial Intelligence',
    desc: 'Data, model basics and useful prompt practice.',
    level: 'Advanced',
    duration: '8 weeks',
    span: 4,
    height: 330,
    offset: 38,
  },
  {
    no: '07',
    name: 'Robotics',
    desc: 'Sensors, motors and Arduino builds.',
    level: 'Core',
    duration: '8 weeks',
    img: '/images/prog-robotics.webp',
    alt: 'Robot car chassis, motors and wiring laid out on a yellow surface, Tanha Tamanna Syed on Pexels',
    span: 5,
    height: 440,
  },
  {
    no: '08',
    name: 'Cybersecurity Awareness',
    desc: 'Passwords, phishing, data protection and digital safety.',
    level: 'Foundation',
    duration: '4 weeks',
    img: '/images/prog-cyber.webp',
    alt: 'Woman at a laptop lit by a dark screen, ThisIsEngineering on Pexels',
    span: 3,
    height: 340,
    offset: 62,
  },
  {
    no: '09',
    name: 'Digital Entrepreneurship',
    desc: 'Product ideas, pricing and selling online.',
    level: 'Core',
    duration: '6 weeks',
    img: '/images/prog-entrepreneurship.webp',
    alt: 'Woman with a laptop smiling in a bright workspace, RDNE Stock project on Pexels',
    span: 4,
    height: 450,
    offset: 6,
  },
  {
    no: '10',
    name: 'Technology Mentorship',
    desc: 'A mentor, a plan and monthly check-ins — for learners who want to keep going after a course ends.',
    level: 'All levels',
    duration: '6 months',
    span: 8,
    height: 450,
    offset: 6,
    wide: true,
  },
]

/* Impact figures are editable placeholders until audited organisational figures are supplied.
   Regional rows sum to the four totals: 2,400 / 1,600 / 38 / 120. */
export const stats = [
  { value: 2400, label: 'Young people reached' },
  { value: 1600, label: 'Girls empowered' },
  { value: 38, label: 'Communities reached' },
  { value: 120, label: 'Training sessions' },
]

export const regions = [
  { id: 'central', name: 'Central', people: 980, girls: 640, communities: 14, sessions: 48 },
  { id: 'eastern', name: 'Eastern', people: 520, girls: 360, communities: 9, sessions: 26 },
  { id: 'northern', name: 'Northern', people: 460, girls: 320, communities: 8, sessions: 24 },
  { id: 'western', name: 'Western', people: 440, girls: 280, communities: 7, sessions: 22 },
]

export const cities = [
  { name: 'Kampala', x: 423.1, y: 541.4, region: 'central', hub: true },
  { name: 'Jinja', x: 509, y: 530.8, region: 'central' },
  { name: 'Masaka', x: 305.9, y: 635.5, region: 'central' },
  { name: 'Mbale', x: 643.1, y: 440.1, region: 'eastern' },
  { name: 'Soroti', x: 565.2, y: 352.4, region: 'eastern' },
  { name: 'Gulu', x: 384, y: 205.9, region: 'northern' },
  { name: 'Arua', x: 192.2, y: 170.5, region: 'northern' },
  { name: 'Lira', x: 467, y: 278.4, region: 'northern' },
  { name: 'Mbarara', x: 156.9, y: 673.4, region: 'western' },
  { name: 'Fort Portal', x: 104.5, y: 496.7, region: 'western' },
  { name: 'Hoima', x: 252.9, y: 391.3, region: 'western' },
  { name: 'Kabale', x: 65.1, y: 761, region: 'western' },
]

export const gallery = [
  {
    id: 'g1',
    src: '/images/gal-1.webp',
    alt: 'Four women collaborating around a laptop with folders, Christina Morillo on Pexels',
    tag: 'Kampala',
    title: 'Coding club',
  },
  {
    id: 'g2',
    src: '/images/gal-5.jpg',
    alt: 'Three girls assembling a wheeled robot at a table, UK Black Tech on Unsplash',
    tag: 'Workshop',
    title: 'Robotics build',
  },
  {
    id: 'g3',
    src: '/images/gal-3.webp',
    alt: 'Three secondary schoolgirls in hijabs reading together, Fatima Yusuf on Unsplash',
    tag: 'Cohort',
    title: 'Girls in Technology',
  },
  {
    id: 'g4',
    src: '/images/gal-4.webp',
    alt: 'Two women working side by side at a laptop, Kampus Production on Pexels',
    tag: 'Mbale',
    title: 'Digital skills',
  },
  {
    id: 'g5',
    src: '/images/gal-2.jpg',
    alt: 'An instructor guiding two learners as they wire a small electronics circuit, Zeal Creative Studios on Pexels',
    tag: 'Mentorship',
    title: 'Mentorship circle',
  },
  {
    id: 'g6',
    src: '/images/gal-6.webp',
    alt: 'Group of young African women standing together outdoors, Kaybee Photography on Pexels',
    tag: 'Gulu',
    title: 'Community outreach',
  },
  {
    id: 'g7',
    src: '/images/gal-7.webp',
    alt: 'Students focused at laptops in a school lab, Mikhail Nilov on Pexels',
    tag: 'Bootcamp',
    title: 'Holiday bootcamp',
  },
  {
    id: 'g8',
    src: '/images/gal-8.webp',
    alt: 'A woman presenting at a whiteboard to colleagues, PICHA Stock on Pexels',
    tag: 'Session',
    title: 'Founder session',
  },
]

export const eventFilters = ['All', 'Workshops', 'Bootcamps', 'Mentorship', 'Challenges']

export const events = [
  {
    id: 'e1',
    day: '12',
    month: 'Jan 2027',
    dateTime: '2027-01-12',
    type: 'Bootcamps',
    tag: 'Bootcamp',
    title: 'Digital Skills Bootcamp',
    place: 'Kampala',
  },
  {
    id: 'e2',
    day: '24',
    month: 'Jan 2027',
    dateTime: '2027-01-24',
    type: 'Workshops',
    tag: 'Workshop',
    title: 'Girls in Technology Open Day',
    place: 'Kampala',
  },
  {
    id: 'e3',
    day: '07',
    month: 'Feb 2027',
    dateTime: '2027-02-07',
    type: 'Challenges',
    tag: 'Challenge',
    title: 'Robotics Build Weekend',
    place: 'Jinja',
  },
  {
    id: 'e4',
    day: '21',
    month: 'Feb 2027',
    dateTime: '2027-02-21',
    type: 'Mentorship',
    tag: 'Mentorship',
    title: 'Women in Digital Leadership',
    place: 'Mbarara',
  },
]

export const ways = [
  {
    title: 'Join the community',
    desc: 'Train, build and meet other young technologists.',
    role: 'Learner',
  },
  { title: 'Volunteer', desc: 'Support sessions, logistics and learner follow-up.', role: 'Volunteer' },
  { title: 'Become a mentor', desc: 'Guide one learner or a small group.', role: 'Mentor' },
  { title: 'Partner with us', desc: 'Schools, labs, companies and funders.', role: 'Partner' },
  { title: 'Take a training', desc: 'Request a programme for your school or centre.', role: 'School' },
  {
    title: 'Support girls in technology',
    desc: 'Sponsor a learner or a cohort.',
    role: 'Sponsor',
  },
]

export const intents = [
  'Join the community',
  'Volunteer',
  'Become a mentor',
  'Partner with us',
  'Take a training',
  'Support girls in technology',
]

export const footerColumns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Programs', href: '#programs' },
      { label: 'Girl Power', href: '#girl-power' },
      { label: 'Impact', href: '#impact' },
      { label: 'Gallery', href: '#gallery' },
    ],
  },
  {
    title: 'Take part',
    links: [
      { label: 'Join the community', href: '#contact' },
      { label: 'Volunteer', href: '#contact' },
      { label: 'Become a mentor', href: '#contact' },
      { label: 'Partner with us', href: '#contact' },
      { label: 'Take a training', href: '#contact' },
      { label: 'Support girls in technology', href: '#contact' },
    ],
  },
  {
    title: 'Programmes',
    links: [
      { label: 'Digital Literacy', href: '#programs' },
      { label: 'Coding and Programming', href: '#programs' },
      { label: 'Web Development', href: '#programs' },
      { label: 'Artificial Intelligence', href: '#programs' },
      { label: 'Robotics', href: '#programs' },
      { label: 'Technology Mentorship', href: '#programs' },
    ],
  },
]
