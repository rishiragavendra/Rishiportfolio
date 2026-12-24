/* ------------------------------------------------------------------
   YOUR CONTENT. Change words here; the 3D world follows.
   Certifications and gallery are NOT listed here: they come from the
   "certifications" and "gallery" folders by themselves.
------------------------------------------------------------------- */
export const ME = {
  name: 'Rishi Ragavendra\u00a0R',
  brand: 'Rishi',
  role: 'Cybersecurity & full-stack development',
  intro: 'I build secure applications, explore how systems fail and ship resilient software across web, blockchain and IoT.',
  // the motto under the links on Home
  line: 'I break systems to find out how they die. Then I build the ones that refuse to.',
  // shown by whoami in the terminal
  sub: 'Offensive security. Full stack. Still root at 3 am.',
  email: 'rishrag18@gmail.com',
  // the key for the Contact form, from https://web3forms.com. It is meant to be public: it can only send to your own inbox.
  // While it is empty the form uses FormSubmit, which is slower.
  formKey: '1bf69616-75b6-4b6f-93b8-40c2f127826c',
  phone: '+91 79043 61250',
  resume: 'assets/Rishi_Ragavendra_R_Resume.pdf',
  github: 'https://github.com/rishiragavendra',
  linkedin: 'https://www.linkedin.com/in/rishi-ragavendra-rajasekaran-b93801381/',
};
export const ABOUT = {
  title: "Hi, I'm Rishi.",
  text: "I'm a 3x CTF winner studying cyber security at Chennai Institute of Technology. I build full-stack apps, then test them the way an attacker would. Along the way I've won a bug bounty, reached three national hackathon finals and built projects across web, blockchain, IoT and machine learning.",
  // the lines on the About page. The items below are the longer version, used by the terminal and search engines.
  facts: [['CTF record', '3x winner, 5x finalist, 4th of 1,500+ at Null Origin'], ['Problem solving', '400+ on LeetCode, 12th of 2,500+ at CIT Codeathon'], ['Education', 'B.E. CSE (Cyber Security), CGPA 8.41'], ['SafeNServe', 'Web Developer Intern'], ['Yuva Technologies', 'Full Stack Intern'], ['Certified', 'VAPT, WAPT, Google AI, Cisco CyberOps, NVIDIA Networking']],
  items: [
    {name: 'SafeNServe', big: 'Web Developer Intern', text: 'Built responsive, cross-browser interfaces for SafeNServe and connected them to REST APIs. Debugged and tested features before release, working in Agile sprints with regular reviews.', tags: ['HTML and CSS', 'JavaScript', 'REST APIs', 'Git', 'Agile']},
    {name: 'Yuva Technologies', big: 'Full Stack Intern', text: 'Built complete modules from end to end: database schema, server routes, validation and front end.', tags: ['Node.js', 'SQL', 'REST APIs', 'JavaScript']},
    {name: 'Education', big: 'B.E. CSE (Cyber Security), CGPA 8.41', text: 'Chennai Institute of Technology. Before that, 88% in Class XII at Narayana E Techno School and 89% in Class X at Velammal Vidyashram.'},
    {name: 'Off the keyboard', big: 'District cricketer, U-16', text: 'Played for Chengalpattu district. Same instincts as security work: read the field, wait, then commit. I speak English, Hindi and Tamil. One more thing: a picture remembers more than it shows. Ask mine.'},
  ]};
/* used: the projects shown for a skill, by name. Their repos and live links come from PROJECTS below. */
export const SKILLS = {
  title: 'Skills', text: 'The tools I use and the projects I built with them.',
  items: [
    {name: 'Offensive security', short: 'OFFSEC', text: 'VAPT and WAPT certified, each through a 12-hour practical. I find the flaw, prove it, and write the report that gets it fixed.', tags: ['Burp Suite', 'Nmap', 'Wireshark', 'Metasploit', 'Linux'], used: ['MandateTrail', 'EXIT', 'TRACE']},
    {name: 'Full stack', short: 'STACK', text: 'From database schema to interface: APIs, dashboards and deployment.', tags: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'MongoDB'], used: ['EXIT', 'Honey Chain', 'METRA', 'MandateTrail', 'CredEcho', 'FloodFax AI', 'AuraCampus', 'Abyssal Sync']},
    {name: 'AI and ML', short: 'AI / ML', text: 'Models that have to explain themselves. Credit scores, flood risk and grid demand, each with the reasons attached.', tags: ['Python', 'XGBoost', 'SHAP', 'GeoPandas'], used: ['Green Grid Allocator', 'CredEcho', 'The Pink Citadel', 'CareGuard', 'FloodFax AI', 'TRACE']},
    {name: 'Blockchain', short: 'CHAIN', text: 'Contracts where cheating leaves a mark. Role-gated custody, passkey smart accounts, and tests that try to rob them.', tags: ['Solidity', 'Hardhat', 'ERC-4337', 'WebAuthn'], used: ['EXIT', 'Honey Chain']},
    {name: 'Languages and tools', short: 'TOOLS', keys: true, text: 'What I build and test with, from systems code to smart contracts. Pick a key.', tags: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C', 'C++', 'Solidity', 'SQL'], used: []},
    {name: 'Problem solving', short: 'DSA', text: '400+ problems solved on LeetCode, with a contest rating of 1,720. That is the top 13%.', tags: ['Algorithms', 'Data structures', 'DBMS', 'Networks', 'Operating systems'], used: ['LeetCode', 'CodeChef']},
  ]};
/* The keyboard on Skills, in rows of eight. The logos are one picture, assets/keys.jpg, in this same order.
   used: the projects whose code uses it. note: shown instead when there are none. glow: the light under the key when it is picked. */
export const TOOLS = [
  {name: 'Python', glow: '#ffc93d', used: ['Green Grid Allocator', 'The Pink Citadel', 'MandateTrail', 'CareGuard', 'TRACE', 'METRA', 'CredEcho', 'FloodFax AI']},
  {name: 'JavaScript', glow: '#ffc93d', used: ['EXIT', 'Honey Chain', 'Green Grid Allocator', 'CareGuard', 'TRACE', 'Abyssal Sync']},
  {name: 'TypeScript', glow: '#4a9dff', used: ['EXIT', 'Honey Chain', 'The Pink Citadel', 'MandateTrail', 'METRA', 'CredEcho', 'FloodFax AI', 'AuraCampus']},
  {name: 'Java', glow: '#ff8a3d', note: 'Used in coursework'},
  {name: 'C', glow: '#4a9dff', note: 'Used in coursework'},
  {name: 'C++', glow: '#4a9dff', note: 'Practised on CodeChef'},
  {name: 'Solidity', glow: '#cfe3ea', used: ['EXIT', 'Honey Chain']},
  {name: 'SQL', glow: '#4a9dff', used: ['TRACE', 'CredEcho', 'FloodFax AI']},
  {name: 'HTML', glow: '#ff8a3d', used: ['Green Grid Allocator', 'CareGuard', 'TRACE', 'Abyssal Sync']},
  {name: 'CSS', glow: '#4a9dff', used: ['EXIT', 'Honey Chain', 'Green Grid Allocator', 'The Pink Citadel', 'MandateTrail', 'CareGuard', 'TRACE', 'METRA', 'CredEcho', 'FloodFax AI', 'AuraCampus', 'Abyssal Sync']},
  {name: 'React', glow: '#4fd6ff', used: ['EXIT', 'Honey Chain', 'The Pink Citadel', 'MandateTrail', 'METRA', 'CredEcho', 'FloodFax AI', 'AuraCampus']},
  {name: 'Next.js', glow: '#cfe3ea', used: ['The Pink Citadel', 'MandateTrail', 'METRA', 'CredEcho', 'FloodFax AI', 'AuraCampus']},
  {name: 'Node.js', glow: '#5fd06a', used: ['EXIT', 'Honey Chain', 'Abyssal Sync']},
  {name: 'Express', glow: '#cfe3ea', used: ['Honey Chain', 'Abyssal Sync']},
  {name: 'FastAPI', glow: '#2fd0b0', used: ['Green Grid Allocator', 'The Pink Citadel', 'MandateTrail', 'TRACE', 'METRA', 'CredEcho', 'FloodFax AI']},
  {name: 'Tailwind CSS', glow: '#4fd6ff', used: ['Honey Chain', 'The Pink Citadel', 'MandateTrail', 'METRA', 'CredEcho', 'FloodFax AI', 'AuraCampus']},
  {name: 'MongoDB', glow: '#5fd06a', used: ['Abyssal Sync']},
  {name: 'PostgreSQL', glow: '#4a9dff', used: ['EXIT', 'Honey Chain', 'MandateTrail', 'METRA', 'FloodFax AI']},
  {name: 'SQLite', glow: '#4a9dff', used: ['Honey Chain', 'MandateTrail', 'TRACE', 'METRA']},
  {name: 'Docker', glow: '#4a9dff', used: ['EXIT', 'Honey Chain', 'MandateTrail', 'CareGuard', 'METRA', 'CredEcho', 'FloodFax AI']},
  {name: 'NumPy', glow: '#4a9dff', used: ['Green Grid Allocator', 'The Pink Citadel', 'CareGuard', 'TRACE', 'CredEcho']},
  {name: 'pandas', glow: '#9d95ff', used: ['Green Grid Allocator', 'The Pink Citadel', 'CredEcho']},
  {name: 'scikit-learn', glow: '#ff8a3d', used: ['Green Grid Allocator', 'The Pink Citadel', 'CareGuard', 'TRACE', 'CredEcho']},
  {name: 'XGBoost', glow: '#4a9dff', used: ['Green Grid Allocator', 'CredEcho']},
  {name: 'Ethereum', glow: '#9fb0ff', used: ['EXIT', 'Honey Chain']},
  {name: 'Hardhat', glow: '#ffc93d', used: ['Honey Chain']},
  {name: 'OpenZeppelin', glow: '#9d95ff', used: ['Honey Chain']},
  {name: 'Linux', glow: '#ffc93d', note: 'Security testing'},
  {name: 'Burp Suite', glow: '#ff8a3d', note: 'Security testing'},
  {name: 'Wireshark', glow: '#4a9dff', note: 'Security testing'},
  {name: 'Metasploit', glow: '#4a9dff', note: 'Security testing'},
  {name: 'Nmap', glow: '#7ff5dc', note: 'Security testing'},
];
/* Profiles shown on the Skills ring, by name, like projects. The ring turns by itself when a skill shows only these. */
export const PROFILES = [
  {name: 'LeetCode', id: 'Rishi_Ragavendra_R', live: 'https://leetcode.com/u/Rishi_Ragavendra_R/', shot: 'assets/live/leetcode.jpg', cat: '400+ solved, contest rating 1,720'},
  {name: 'CodeChef', id: 'rishi_rag_18', live: 'https://www.codechef.com/users/rishi_rag_18', shot: 'assets/live/codechef.jpg', cat: '260+ problems solved'},
];
const gh = r => 'https://github.com/rishiragavendra/' + r;
/* live: the deployed site. shot: its picture. cover: the picture used on the Skills screens when there is no shot. embed:false = that site blocks being shown inside other pages.
   at: a place on the globe. A project with one is a beacon there; without one it gets a screen beside the globe (there is room for four).
   cat: the line under the name. featured: marks a flagship. Case studies are in cases.js. */
export const PROJECTS = {
  title: 'Projects', text: 'Twelve are live, and you can open them all from here. Pick a screen, or a beacon on the globe.',
  items: [
    {name: 'EXIT', cat: 'Fintech, passkeys, smart accounts', featured: true, live: 'https://exit-proof-wallet.vercel.app/', shot: 'assets/live/exit.jpg', embed: false, repo: gh('exit'), text: 'A wallet designed to survive its own shutdown. Pay with a phone number and a fingerprint, then prove on chain that you can still get your money out if the app vanishes. A testnet prototype.', tags: ['TypeScript', 'ERC-4337', 'Passkeys', 'Base Sepolia']},
    {name: 'Honey Chain', cat: 'Blockchain, IoT, supply chain', featured: true, live: 'https://chainbeesure.vercel.app/', shot: 'assets/live/beesure.jpg', repo: gh('Beesure'), text: 'BeeSure traces honey from hive to jar. Hive sensor data, lab results and every handover are tied to a smart contract, and one QR scan shows the buyer what is really inside.', tags: ['Solidity', 'TypeScript', 'Hardhat', 'IoT', 'PWA']},
    {name: 'Green Grid Allocator', cat: 'Machine learning, energy', featured: true, live: 'https://green-grid-allocator.vercel.app/', shot: 'assets/live/greengrid.jpg', repo: gh('GreenGridAllocator'), text: 'A smart-grid simulator that forecasts demand, sun and wind every hour, then uses clean energy first and fossil fuel last.', tags: ['Python', 'XGBoost', 'FastAPI', 'Machine learning']},
    {name: 'The Pink Citadel', cat: 'Sports analytics', live: 'https://the-pink-citadel.vercel.app/', shot: 'assets/live/pinkcitadel.jpg', text: 'Auction intelligence for IPL 2027. It analyses 200,961 deliveries to find the players who perform best under pressure.', tags: ['Sports analytics', 'Data modelling', 'Dashboard']},
    {name: 'MandateTrail', live: 'https://mandatetrail.vercel.app/', shot: 'assets/live/mandatetrail.jpg', embed: false, cat: 'AI agent security', featured: true, at: [40.7, -74], repo: gh('MandateTrail'), text: 'A security sandbox for AI agents that handle money: signed authority, traced data and human approval on the exact payload. Simulated payments only.', tags: ['Python', 'Next.js', 'Agent security']},
    {name: 'CareGuard', live: 'https://careguard-er.vercel.app/', shot: 'assets/live/careguard.jpg', cat: 'Healthcare, optimisation', at: [51.5, -.1], repo: gh('CareGuard'), text: 'Emergency coordination that starts before the ambulance arrives. It picks the most suitable hospital, routes to it and alerts the team. Uses synthetic patient data.', tags: ['Python', 'Optimisation', 'Healthcare']},
    {name: 'TRACE', live: 'https://trace-intel-black.vercel.app/', shot: 'assets/live/trace.jpg', cat: 'Digital forensics', at: [30.7, 76.8], repo: gh('TRACE'), text: 'A drug-intelligence workbench for the Chandigarh Police Hackathon: coded slang, vendor networks, crypto trails and a hashed evidence locker.', tags: ['Python', 'FastAPI', 'Forensics']},
    {name: 'METRA', live: 'https://metra-nawi.vercel.app/', shot: 'assets/live/metra.jpg', cat: 'Metrology, compliance', featured: true, at: [35.7, 139.7], repo: gh('METRA'), text: 'Built for Smart India Hackathon 2026. Weighing-instrument testing without the spreadsheets, on a rules engine aligned to OIML R 76.', tags: ['TypeScript', 'FastAPI', 'PostgreSQL']},
    {name: 'CredEcho', live: 'https://credecho.vercel.app/', shot: 'assets/live/credecho.jpg', cat: 'Fintech, explainable AI', at: [25.2, 55.3], repo: gh('CRED-ECHO'), text: 'Credit scoring for small businesses with no credit history. It turns GST, UPI and cash-flow signals into a 0 to 100 score and explains the reasons.', tags: ['XGBoost', 'SHAP', 'Next.js', 'FastAPI']},
    {name: 'FloodFax AI', live: 'https://floodfax-ai.vercel.app/', shot: 'assets/live/floodfax-ai.jpg', cat: 'Geospatial risk', at: [-23.5, -46.6], repo: gh('FLOOD-FAX-AI'), text: 'Flood risk for one exact address, from terrain, rainfall and flood history.', tags: ['GeoPandas', 'PostGIS', 'FastAPI', 'Next.js']},
    {name: 'AuraCampus', live: 'https://auracampus-livid.vercel.app/', shot: 'assets/live/auracampus.jpg', cat: 'Education, interface design', at: [1.35, 103.8], repo: gh('AURA-CAMPUS'), text: 'A redesigned school portal with student, parent and admin dashboards, running on demo data.', tags: ['Next.js', 'TypeScript', 'Framer Motion']},
    {name: 'Abyssal Sync', live: 'https://abyssal-sync.vercel.app/', shot: 'assets/live/abyssal-sync.jpg', cat: 'Real-time systems', at: [-1.3, 36.8], repo: gh('Abyssal-Sync'), text: 'A clinic queue that moves in real time on every screen, and keeps going when the database does not.', tags: ['Node.js', 'Socket.io', 'Express']},
  ]};
export const CERTS = {title: 'Certifications', text: 'Courses and exams I have passed, and the competitions I have played.', items: []};
/* name: list and heading. big: large text on the 3D plate. tag: small text on the plate. */
export const WINS = {
  title: 'Achievements', text: 'CTFs, bug bounties, hackathons and coding contests.',
  items: [
    {name: '3x CTF winner', tag: 'Capture the flag', big: '3X CTF WINS', text: '2nd place and Best Writeup at MassX CTF 2026. 3rd prize at Mirage CTF, Amrita Vishwa Vidyapeetham. 3rd at ExoQuest.'},
    {name: '1x Bug bounty winner', tag: 'Bug hunting', big: '1X BUG BOUNTY', text: '336 vulnerability reports went in to MyOnne. Six were accepted, and one was mine. Also 7th in the Multiverse bug bounty, my first ever.'},
    {name: '3x National hackathon finalist', tag: 'National level', big: '3X FINALIST', text: 'Reached the finals of three national-level hackathons.'},
    {name: '12th place, CIT Codeathon', tag: 'Competitive coding', big: '12TH PLACE', text: 'Three rounds of algorithms against more than 2,500 coders. Finished 12th.'},
    {name: '5x CTF finalist', tag: 'Capture the flag', big: '5X FINALIST', text: 'Five finals, including 4th of 1,500+ teams at Null Origin, top 10 at PINAKA, 8th at UNI6CTF and the finals at Zodiak, VIT Vellore.'},
  ]};
export const GALLERY = {title: 'Gallery', text: 'Competitions and the people I played them with. Drag across, or pick one to open it.', items: []};
export const CONNECT = {title: 'Let\'s build something secure', text: 'Hiring, or have something in mind? Write to me here and it lands straight in my inbox.', note: 'Messages reach my Gmail through Web3Forms, with FormSubmit as a backup. Also, one of these dishes is blinking out of step.'};
