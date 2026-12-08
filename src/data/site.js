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
  { label: 'Outreach', href: '#outreach' },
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
    src: '/images/hero/girls-coding-night.webp',
    alt: 'GPN Digital GenZ girls participating in computer training session',
    caption: 'Computer training, Kampala',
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
    'Through partnerships with Sanyu Babies\' Home, Ssebulo Foundation Bulando, and community centres across Uganda, we bring technology education directly to underserved communities. Our programs include holiday bootcamps, sports activities, arts and crafts workshops, and ongoing mentorship.',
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
      src: '/images/programs/computer-training-1.webp',
      alt: 'GPN Digital GenZ computer training session with young participants',
    },
    {
      src: '/images/programs/computer-training-2.webp',
      alt: 'Girls learning computer skills at GPN Digital GenZ workshop',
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
  portrait: '/images/team/founder-madam-cissy.webp',
  portraitAlt: 'Portrait of Madam Cissy, founder of GPN DIGITAL GENZ',
}

export const initiatives = [
  {
    title: 'Girls in Technology',
    desc: 'After-school code clubs for secondary school girls, running through the school year.',
    img: '/images/programs/holiday-group-photo.webp',
    alt: 'GPN Digital GenZ girls in technology program group photo',
    lead: true,
  },
  {
    title: 'Holiday Programs',
    desc: 'Comprehensive bootcamps featuring computer training, sports, baking, crafts, and performing arts.',
    img: '/images/programs/holiday-baking-1.webp',
    alt: 'Holiday program participants learning baking skills',
  },
  {
    title: 'Sports & Wellness',
    desc: 'Netball teams and physical activities promoting health and teamwork.',
    img: '/images/programs/netball-team-1.webp',
    alt: 'GPN Digital GenZ netball team members',
  },
  {
    title: 'Digital Skills Empowerment',
    desc: 'Hands-on computer training and internet literacy for all ages.',
    img: '/images/programs/computer-training-1.webp',
    alt: 'Computer skills training session in progress',
  },
  {
    title: 'Arts & Crafts Workshops',
    desc: 'Creative skills development through bottle crafts, beadwork, and handmade products.',
    img: '/images/programs/handmade-beaded-crafts.webp',
    alt: 'Handmade beaded crafts created by program participants',
  },
  {
    title: 'Mentorship & Leadership',
    desc: 'Learners paired with women working in the industry for guidance and career development.',
    img: '/images/team/team-gpn-shirts-1.webp',
    alt: 'GPN team members and mentors in official shirts',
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

/* Community outreach partnerships */
export const outreach = {
  headline: 'PARTNERSHIPS THAT TRANSFORM COMMUNITIES.',
  intro: 'Through strategic partnerships with community organizations, children\'s homes, and foundations, we bring technology education and life skills to underserved communities across Uganda.',
  partners: [
    {
      name: 'Sanyu Babies\' Home',
      desc: 'Regular technology training and mentorship visits, providing digital literacy education to children and caregivers.',
      img: '/images/outreach/sanyu-babies-home-visit-1.webp',
      alt: 'GPN team at Sanyu Babies Home outreach visit',
      activities: ['Computer training', 'Digital literacy', 'Mentorship sessions'],
    },
    {
      name: 'Ssebulo Foundation Bulando',
      desc: 'Holiday programs and Christmas outreach bringing education, supplies, and joy to rural communities.',
      img: '/images/outreach/christmas-outreach-ssebulo.webp',
      alt: 'Christmas outreach program with Ssebulo Foundation',
      activities: ['Holiday bootcamps', 'Community giveback', 'Educational supplies'],
    },
    {
      name: 'Community Distribution Programs',
      desc: 'Direct support to families and children through distribution of educational materials, technology resources, and essential supplies.',
      img: '/images/events/community-distribution-1.webp',
      alt: 'Community distribution event providing supplies to children',
      activities: ['School supplies', 'Technology resources', 'Community support'],
    },
  ],
  campaigns: [
    {
      title: '16 Days of Activism Against Gender Violence',
      desc: 'Annual advocacy campaign raising awareness and taking action against gender-based violence through education and community mobilization.',
      img: '/images/activism/16-days-activism-poster-1.webp',
      alt: '16 Days of Activism campaign poster',
      impact: 'Reaching communities across Uganda with critical education on preventing gender-based violence',
    },
  ],
}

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
    src: '/images/programs/computer-training-1.webp',
    alt: 'GPN Digital GenZ computer training session with young participants',
    tag: 'Kampala',
    title: 'Computer Skills Training',
  },
  {
    id: 'g2',
    src: '/images/outreach/sanyu-babies-home-visit-1.webp',
    alt: 'GPN team visiting Sanyu Babies Home for community outreach',
    tag: 'Outreach',
    title: 'Sanyu Babies Home Partnership',
  },
  {
    id: 'g3',
    src: '/images/programs/netball-team-1.webp',
    alt: 'GPN Digital GenZ netball team members in action',
    tag: 'Sports',
    title: 'Netball Program',
  },
  {
    id: 'g4',
    src: '/images/programs/holiday-baking-1.webp',
    alt: 'Holiday program participants learning baking skills',
    tag: 'Holiday Program',
    title: 'Baking Workshop',
  },
  {
    id: 'g5',
    src: '/images/programs/dance-performance-1.webp',
    alt: 'GPN participants showcasing dance performance',
    tag: 'Arts',
    title: 'Performing Arts',
  },
  {
    id: 'g6',
    src: '/images/events/community-distribution-1.webp',
    alt: 'Community giveback event distributing supplies',
    tag: 'Community',
    title: 'Community Giveback',
  },
  {
    id: 'g7',
    src: '/images/programs/handmade-beaded-crafts.webp',
    alt: 'Handmade beaded jewelry and crafts by program participants',
    tag: 'Crafts',
    title: 'Handmade Crafts',
  },
  {
    id: 'g8',
    src: '/images/activism/16-days-activism-poster-1.webp',
    alt: '16 Days of Activism Against Gender Violence campaign poster',
    tag: 'Advocacy',
    title: 'Gender Violence Activism',
  },
  {
    id: 'g9',
    src: '/images/programs/holiday-bottle-crafts-1.webp',
    alt: 'Creative bottle crafts workshop during holiday program',
    tag: 'Workshop',
    title: 'Bottle Crafts Workshop',
  },
  {
    id: 'g10',
    src: '/images/team/team-gpn-shirts-1.webp',
    alt: 'GPN Digital GenZ team members in official shirts',
    tag: 'Team',
    title: 'GPN Team',
  },
  {
    id: 'g11',
    src: '/images/outreach/christmas-outreach-ssebulo.webp',
    alt: 'Christmas outreach program with Ssebulo Foundation Bulando',
    tag: 'Partnership',
    title: 'Ssebulo Foundation Outreach',
  },
  {
    id: 'g12',
    src: '/images/programs/holiday-group-photo.webp',
    alt: 'GPN Digital GenZ holiday program group photo',
    tag: 'Bootcamp',
    title: 'Holiday Bootcamp 2026',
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
      { label: 'Outreach', href: '#outreach' },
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
