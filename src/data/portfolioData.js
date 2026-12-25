export const PROFILE = {
  name: 'Pratiush Kumar',
  firstName: 'Pratiush',
  lastName: 'Kumar',
  tagline: 'Aspiring Engineer | AI & Machine Learning | Quantitative Finance | Quantum Computing',
  motto: 'Be intentional with your curiosity.',
  email: 'pratiushkumar2007@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pratiush-kumar-228414420/',
  github: 'https://github.com/Pratiush-K',
  institution: 'RIT (M S Ramaiah Institute of Technology)',
  skills: [
    'C',
    'C++',
    'Python',
    'AI & Machine Learning',
    'Quantitative Finance',
    'Quantum Computing',
    'Computer Vision',
    'ROS 2',
    'HTML / CSS / JS',
    'Flask',
    'Supabase & Postgres',
  ],
};

export const CATEGORIES = [
  'Quantum Computing',
  'AI & ML',
  'Full-Stack',
  'Security',
  'Quant Finance',
  'Computer Vision',
  'Python',
  'C / C++',
  'Career',
];

export const POSTS = [
  {
    slug: 'crypt-post-quantum-cryptography',
    title: 'Crypt: Post-Quantum Cryptography Toolkit',
    subtitle: 'Built for Q-Hack India 2026 — fighting “harvest now, decrypt later”',
    excerpt:
      'An open-source toolkit that scans codebases for quantum-vulnerable cryptography, inspects TLS configurations for hybrid PQC key exchange, models Mosca’s inequality and Shor’s algorithm, and benchmarks X25519 + ML-KEM-768 hybrid encryption.',
    categories: ['Quantum Computing', 'Security', 'Python', 'AI & ML'],
    kind: 'Project',
    liveUrl: 'https://cryptpqc.vercel.app',
    githubUrl: 'https://github.com/Pratiush-K/cryptpqc',
    techTags: ['Python', 'Flask API', 'ML-KEM-768', 'X25519', 'AES-256-GCM', 'Groq AI', 'GitHub Actions'],
    popular: true,
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'Crypt is an open-source toolkit, built for Q-Hack India 2026, that finds cryptography vulnerable to quantum computers, measures the exposure and shows what to switch to.',
          'It targets “harvest now, decrypt later”, where attackers store encrypted data today to decrypt it in the future.',
        ],
      },
      {
        heading: 'What we integrated',
        bullets: [
          {
            label: 'Code scanner',
            text: 'Finds RSA, elliptic-curve and weak-hash usage, suggests fixes and gives a risk score from 0 to 100.',
          },
          {
            label: 'Website checker',
            text: 'Reads a site’s TLS settings and certificate, and tests for hybrid post-quantum key exchange.',
          },
          {
            label: 'Risk calculator and attack demo',
            text: 'Applies Mosca’s inequality and simulates Shor’s algorithm on a toy RSA key.',
          },
          {
            label: 'Hybrid encryption',
            text: 'X25519 + ML-KEM-768 with AES-256-GCM, plus tamper testing and benchmarks.',
          },
          {
            label: 'AI assistant',
            text: '“Ask Crypt”, powered by Groq, answers questions about your scan results.',
          },
          {
            label: 'Platform',
            text: 'Python library, command-line tool, Flask API, HTML/CSS/JavaScript front end, Vercel deployment and GitHub Actions tests.',
          },
        ],
      },
      {
        heading: 'How it can help in future',
        paragraphs: [
          'Organisations can use it as a starting point to list their vulnerable cryptography, decide what to fix first and trial hybrid encryption.',
          'In India, a government task force roadmap asks critical infrastructure to lay foundations by December 2027 and complete migration by December 2029. It is guidance rather than a legal mandate.',
        ],
      },
      {
        heading: 'Market',
        paragraphs: [
          'Forecasts for the global post-quantum cryptography market in 2030 range from $2.23 billion to $4.60 billion. Likely users include banks, government, telecom, software companies and educators.',
        ],
      },
    ],
  },
  {
    slug: 'spam-n-medical-platform',
    title: 'SPAM-N: Simple Place for All Medical Needs',
    subtitle: 'Patient-controlled ABHA health records, consent & clinical workflows',
    excerpt:
      'A web platform connecting patients and doctors—bringing appointments, Jitsi video consultations, multi-medicine prescriptions, emergency cards, and Supabase row-level security into one unified system.',
    categories: ['Full-Stack'],
    kind: 'Project',
    liveUrl: 'https://spam-n.vercel.app/',
    githubUrl: 'https://github.com/akshith8/spam-n',
    techTags: ['HTML / CSS / JS', 'Supabase Postgres', 'Row-Level Security', 'Jitsi Meet', 'jsPDF', 'FHIR JSON'],
    popular: true,
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'SPAM-N is a web platform that connects patients and doctors. It brings appointments, consultations, prescriptions and health records into one system, while patients control who can see their history.',
        ],
      },
      {
        heading: 'What we built',
        paragraphs: [
          'Patients can sign up with an ABHA number, find doctors, book in-person or video appointments and view their records. They can share a record for a limited time, approve or revoke consent requests, keep an emergency card with blood group, allergies and contacts, and delete their data or account.',
          'Doctors get a workspace to manage appointments, record vitals and consultation notes, write multi-medicine prescriptions and track follow-ups. Signed prescriptions and completed visits are added to the patient’s records automatically.',
        ],
      },
      {
        heading: 'What we integrated',
        paragraphs: [
          'The front end uses HTML, CSS and JavaScript. Supabase provides the Postgres database, authentication and row-level security, which enforces record access inside the database. We added Jitsi Meet video rooms for doctors, PDF downloads with jsPDF, FHIR-style JSON export and tap-to-call emergency numbers.',
        ],
      },
      {
        heading: 'How it helps in today’s market',
        paragraphs: [
          'India’s health system is rapidly going digital. The Health Ministry reported more than 98 crore ABHA IDs and over 131 crore linked health records as of 30 November 2026. SPAM-N shows how a small clinic could manage its daily workflow while patients carry their history and decide who sees it. This can reduce lost paperwork and repeated explanations between visits.',
        ],
      },
    ],
  },
  {
    slug: 'interview-wallah-voice-studio',
    title: 'Interview Wallah: Voice-Based Interview Practice',
    subtitle: 'Browser speech-to-text, live audio waveforms & delivery coaching',
    excerpt:
      'A zero-build-step browser practice studio where you answer interview questions aloud or in text and receive an instant delivery report—tracking speaking pace, filler words, and a 100-point score.',
    categories: ['AI & ML', 'Full-Stack'],
    kind: 'Project',
    liveUrl: 'https://interview-wallah-3bvlwsk3a-pkj12.vercel.app/',
    githubUrl: 'https://github.com/akshith8/interview-wallah',
    techTags: ['Web Speech API', 'Web Audio API', 'Plain HTML/CSS/JS', 'Local Storage'],
    popular: true,
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Interview Wallah is a browser-based practice studio where you answer interview questions aloud or in text and get a report on your delivery.',
        ],
      },
      {
        heading: 'What we integrated',
        bullets: [
          {
            label: 'Practice studio',
            text: 'Five common interview questions plus custom prompts, with a timer and a live waveform.',
          },
          {
            label: 'Speech-to-text',
            text: 'The browser’s Web Speech API, set to Indian English, with microphone visuals through the Web Audio API.',
          },
          {
            label: 'Delivery analysis',
            text: 'Live word count, speaking pace and filler word tracking.',
          },
          {
            label: 'Report',
            text: 'A score out of 100, a pace gauge, a transcript with fillers highlighted and coaching tips.',
          },
          {
            label: 'Design and storage',
            text: 'Plain HTML, CSS and JavaScript with no build step. Sessions are saved in the browser.',
          },
        ],
      },
      {
        heading: 'How it can help in future',
        paragraphs: [
          'It can give students and job seekers low-pressure practice before placements and interviews. Possible next steps are AI feedback on answer content, role-specific questions, progress tracking and Indian language support.',
        ],
      },
      {
        heading: 'Market',
        paragraphs: [
          'One research firm values the global interview preparation tool market at $3.16 billion in 2026, projected to reach $5.03 billion by 2030. Likely users include students, job seekers, colleges and training institutes.',
        ],
      },
    ],
  },
  {
    slug: 'team-edhitha-msrit-ics',
    title: 'Team Edhitha, MSRIT — Imagery & Cyber Systems',
    subtitle: 'Autonomous search-and-rescue drones, computer vision & ROS 2 🚁',
    excerpt:
      'Contributing to the Imagery & Cyber Systems (ICS) subteam of MSRIT’s student UAS team—building computer vision, onboard computing, camera calibration, and ROS 2 pipelines for autonomous search-and-rescue drones.',
    categories: ['Computer Vision', 'AI & ML', 'Python', 'C / C++'],
    kind: 'Team & Experience',
    techTags: ['ROS 2', 'Computer Vision', 'Camera Calibration', 'Onboard Computing', 'Autonomous UAS'],
    popular: true,
    sections: [
      {
        heading: 'Imagery & Cyber Systems (ICS)',
        paragraphs: [
          'I’m part of Team Edhitha, the student UAS team at M S Ramaiah Institute of Technology, as a member of the Imagery & Cyber Systems (ICS) subteam.',
          'The team builds autonomous drones for search and rescue, and ICS handles the computer vision, onboard computing and software behind them. I’m excited to learn about AI/ML, camera calibration and ROS 2 while helping build systems that work in the real world. 🚁',
        ],
      },
    ],
  },
  {
    slug: 'about-pratiush-kumar',
    title: 'About Me: Systems, Math & Intelligent Computing',
    subtitle: 'First-year student at RIT exploring AI/ML, Quant Finance & Quantum Computing',
    excerpt:
      'I enjoy understanding how complex systems work and exploring how computing can solve real-world problems—combining a foundation in C, C++, and Python with analytical thinking and mathematical reasoning.',
    categories: ['Career', 'Quant Finance', 'C / C++', 'Python'],
    kind: 'About',
    techTags: ['C', 'C++', 'Python', 'Quantitative Finance', 'AI & ML', 'Quantum Computing'],
    popular: true,
    sections: [
      {
        heading: 'Who I am',
        paragraphs: [
          'I am Pratiush Kumar, a first-year student at RIT with a strong interest in technology, mathematics, and problem-solving. I enjoy understanding how complex systems work and exploring how computing can be used to solve challenging real-world problems.',
          'I have a good grasp of C programming and am currently expanding my skills in C++ and Python. Beyond programming, I am particularly interested in quantitative finance, artificial intelligence, machine learning, and quantum computing — fields where analytical thinking, mathematical reasoning, and technological innovation come together.',
        ],
      },
      {
        heading: 'Mindset & Goal',
        paragraphs: [
          'I consider myself a curious, analytical, and persistent learner who enjoys taking on challenges, exploring new ideas, and building a strong foundation through practical experience. My focus is on continuously improving my technical abilities, working on meaningful projects, and developing the skills needed to contribute to some of the most exciting areas of technology.',
        ],
        callout:
          'My goal is simple: to keep learning, build things that matter, and eventually contribute to the future of intelligent computing and quantitative technology.',
      },
    ],
  },
  {
    slug: 'education-and-schooling',
    title: 'Education & Schooling',
    subtitle: 'RIT (MSRIT) & Satluj Public School, Sector 4, Panchkula',
    excerpt:
      'Currently a first-year student at M S Ramaiah Institute of Technology (RIT / MSRIT). Completed schooling at Satluj Public School, Sector 4, Panchkula with 96% in Class 10th and 94% in Class 12th.',
    categories: ['Career'],
    kind: 'Education',
    techTags: ['RIT / MSRIT', 'Satluj Public School', 'Class 12th: 94%', 'Class 10th: 96%'],
    popular: true,
    sections: [
      {
        heading: 'Undergraduate Studies',
        bullets: [
          {
            label: 'M S Ramaiah Institute of Technology (RIT / MSRIT)',
            text: 'First-year undergraduate student · Member of Team Edhitha (Imagery & Cyber Systems subteam).',
          },
        ],
      },
      {
        heading: 'Schooling',
        bullets: [
          {
            label: 'Satluj Public School — Sector 4, Panchkula',
            text: 'Class 12th: 94% · Class 10th: 96%.',
          },
        ],
      },
    ],
  },
];

export const POPULAR_SLUGS = [
  'crypt-post-quantum-cryptography',
  'spam-n-medical-platform',
  'interview-wallah-voice-studio',
  'team-edhitha-msrit-ics',
  'about-pratiush-kumar',
  'education-and-schooling',
];
