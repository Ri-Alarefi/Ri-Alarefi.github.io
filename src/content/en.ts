import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Riad Al-Arefi — IT Systems, Networks and Security',
    description:
      'Riad Al-Arefi — Business IT graduate working in IT systems, network infrastructure and technical support across a four-branch company. Based in Jeddah, Saudi Arabia.'
  },
  nav: {
    sections: {
      about: 'About',
      expertise: 'What I do',
      work: 'Work',
      labs: 'Labs',
      skills: 'Skills',
      journey: 'Experience',
      certifications: 'Certifications',
      research: 'Research',
      contact: 'Contact'
    },
    primary: ['about', 'work', 'labs', 'research', 'contact'],
    switchLang: 'عربي',
    switchLangAria: 'Switch to Arabic',
    skip: 'Skip to content',
    menu: 'Open menu',
    close: 'Close menu'
  },
  hero: {
    name: 'Riad Al-Arefi',
    lede: 'I help keep a four-branch company network secure and running, and I build the internal systems its teams rely on every day.',
    primary: 'See my work',
    secondary: 'Get in touch',
    statusLabel: 'Preparing for',
    statusValue: 'CCNA 200-301',
    location: 'Jeddah, Saudi Arabia',
    topologyAria: 'Abstract animation of four branch networks connected through one central security node'
  },
  about: {
    title: 'A Business IT graduate, working where networks meet daily operations.',
    body: [
      'I studied Business Information Technology at the International University of Technology Twintech in Sana’a, graduating with a CGPA of 3.44 out of 4.00 (Second Class Upper). The degree was taught in English and covered networking, information-systems security, operating systems and databases.',
      'Since March 2025 I have worked at Al-Arefi Medical Services & Hospital Supplies in a role that combines technical and administrative work. As part of the IT team, alongside a senior network engineer, I help operate the infrastructure that links the company’s four branches, and I am the first point of contact for day-to-day user support.',
      'I also build the internal systems the company runs on. My next step is a Master’s degree in network security, where I want to study how AI tools can be used safely in network operations.'
    ],
    photoAlt: 'Portrait of Riad Al-Arefi',
    facts: [
      { value: '3.44', label: 'CGPA out of 4.00, Second Class Upper' },
      { value: '4', label: 'Branches whose network I help operate' },
      { value: '14', label: 'Professional certificates' },
      { value: 'AR / EN', label: 'Arabic native, professional English' }
    ]
  },
  expertise: {
    title: 'Three kinds of work, one company network.',
    intro: 'My role combines infrastructure, user support and the business systems people use every day.',
    items: [
      {
        key: 'net',
        title: 'Network and security operations',
        body: 'Day-to-day work on the infrastructure that links four branches. It was designed before I joined; I help operate it alongside a senior network engineer.',
        points: [
          'Sophos XG firewall policies and SSL VPN',
          'MikroTik routing and switching',
          'VMware ESXi 8 and Windows Server',
          'Citrix access to the Onyx ERP across branches'
        ]
      },
      {
        key: 'it',
        title: 'IT support and systems',
        body: 'The first person employees call when something stops working, and the person who writes down how it was fixed.',
        points: [
          'First- and second-level user support',
          'Windows installation and configuration',
          'Hardware, printers and network cabling',
          'CCTV installation and technical documentation'
        ]
      },
      {
        key: 'biz',
        title: 'Business systems and automation',
        body: 'Tools that turn collections, contracts and field visits into data that management can act on.',
        points: [
          'Collections and contract tracking',
          'Sales-rep visit reconciliation with GPS data',
          'Automated daily management reports',
          'Google Apps Script, Sheets and JavaScript'
        ]
      }
    ]
  },
  work: {
    title: 'Systems built for the people who use them.',
    intro: 'Internal tools I designed and built for real teams at work. They belong to the company, so they are described here rather than linked.',
    items: [
      {
        lead: true,
        title: 'Sales-rep visit reconciliation',
        body: 'Compares the routes planned for sales representatives in the Onyx ERP with GPS tracking data and Google Forms check-ins. Google Apps Script automates the comparison and flags visits that cannot be verified, so managers review exceptions instead of raw logs.',
        tags: ['Google Apps Script', 'Google Forms', 'GPS data', 'Onyx ERP'],
        badge: 'Internal tool'
      },
      {
        title: 'Collections and debt follow-up app',
        body: 'A single-page app that works offline and tracks customers, contracts, instalments, field visits and collection reports.',
        tags: ['JavaScript', 'HTML and CSS', 'Offline'],
        badge: 'Internal tool'
      },
      {
        title: 'Contracts and guarantees system',
        body: 'An Arabic, right-to-left tool built from scratch as one offline HTML file to create and track sales contracts and guarantees.',
        tags: ['JavaScript', 'RTL interface', 'Offline'],
        badge: 'Internal tool'
      },
      {
        title: 'Telegram reports bot',
        body: 'Sends daily collection and sales-rep performance reports to management on Telegram.',
        tags: ['Telegram Bot API', 'Automation'],
        badge: 'Internal tool'
      },
      {
        title: 'Yemen Service Finder',
        body: 'My graduation project, built on my own: a mobile app and website that connect service providers with clients across Yemen.',
        tags: ['Dart', 'Firebase', 'PHP', 'MySQL'],
        badge: 'Graduation project'
      }
    ]
  },
  labs: {
    title: 'Technical labs and practical exploration',
    intro: 'Where I practise and test outside production. These are learning environments, not deployments, and they grow as I study.',
    items: [
      {
        title: 'Network simulation',
        tools: ['Cisco Packet Tracer', 'GNS3'],
        body: 'Simulated and emulated networks where I practise the routing, switching and addressing topics covered in my CCNA 200-301 preparation.',
        status: 'Ongoing practice'
      },
      {
        title: 'Firewall test environment',
        tools: ['Sophos XG Firewall', 'VMware'],
        body: 'A virtual copy of the firewall setup I work with, kept isolated from the live network, so that configuration changes can be tried and understood before they are made at work.',
        status: 'Learning environment'
      }
    ],
    note: 'Sophos XG and VMware ESXi are also part of my daily work, where I operate them as part of a team. That experience is described under What I do.'
  },
  skills: {
    title: 'The tools I work with.',
    intro: 'Grouped by area. Simulation tools are listed as practice tools, not production experience.',
    groups: [
      { title: 'Networking and security', items: ['Sophos XG Firewall', 'SSL VPN', 'Firewall policies and ACLs', 'MikroTik', 'Switching', 'TCP/IP and subnetting'] },
      { title: 'Systems and virtualization', items: ['VMware ESXi 8', 'VMware Workstation', 'Windows Server', 'Citrix', 'Windows deployment'] },
      { title: 'Practice and simulation', items: ['Cisco Packet Tracer', 'GNS3'] },
      { title: 'Support and operations', items: ['User support, L1 and L2', 'Hardware troubleshooting', 'CCTV and iVMS', 'Technical documentation'] },
      { title: 'Programming', items: ['Python', 'JavaScript', 'HTML and CSS', 'PHP', 'Dart', 'Java', 'SQL'] },
      { title: 'Data and business systems', items: ['Advanced Excel', 'Google Sheets and Forms', 'Google Apps Script', 'Onyx Pro ERP', 'Reporting'] }
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Professional, English-medium degree' }
    ]
  },
  journey: {
    title: 'Experience and education',
    items: [
      {
        date: '2026 — Present',
        title: 'Preparing for CCNA 200-301',
        org: 'Cisco Networking Academy and Jeremy’s IT Lab',
        body: 'Earned Cisco Networking Basics in March 2026 and now studying for the CCNA exam.'
      },
      {
        date: 'Mar 2025 — Present',
        title: 'Administrative and Technical Coordinator',
        org: 'Al-Arefi Medical Services & Hospital Supplies, Sana’a, Yemen',
        points: [
          'Help operate the network that links four branches, including the Sophos XG firewall, SSL VPN, MikroTik, switching, VMware ESXi 8 and Citrix, alongside a senior network engineer.',
          'Provide first- and second-level IT support: Windows setup, hardware, cabling, printers and CCTV.',
          'Designed and built internal systems for collections, contracts, visit reconciliation and automated reports.',
          'Follow up client collections, prepare daily sales-rep reports and check GPS data against reported visits.'
        ]
      },
      {
        date: '2020 — 2024',
        title: 'BSc (Hons) Business Information Technology',
        org: 'International University of Technology Twintech (IUTT), Sana’a',
        body: 'CGPA 3.44 out of 4.00, Second Class Upper, taught in English. Coursework included data communications and networking, information systems security and audit, operating systems, database management and IT project management.'
      },
      {
        date: '2022 — 2024',
        title: 'Graduation project: Yemen Service Finder',
        body: 'Designed and built a mobile app and website on my own.'
      },
      {
        date: 'Sep 2023',
        title: 'INJAZ Al-Arab Company Program',
        org: 'INJAZ Yemen',
        body: 'Certificate of achievement for completing the student-company programme as part of a team.'
      }
    ]
  },
  certs: {
    title: 'Certifications',
    intro: 'From Cisco, ISC2, IBM, Palo Alto Networks, Google, Microsoft and Meta. Most open a public verification page.',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'sec', label: 'Security' },
      { key: 'net', label: 'Networking' },
      { key: 'it', label: 'IT and data' }
    ],
    verify: 'Verify',
    count: n => `${n} certificate${n === 1 ? '' : 's'}`
  },
  research: {
    section: 'Proposed research direction',
    title: 'Can AI Replace Documentation? LLM Assistance, Overreliance, and Misconfiguration Risk in Inherited Network Security Policy',
    status: 'A direction I intend to develop during my Master’s studies. It is not a completed, published or ongoing formal study.',
    paragraphs: [
      'Many organisations run network security policies they inherited: firewall rules and VPN settings written by people who have since left, often with little documentation. Before anyone can change such a policy safely, they first have to work out what each rule is for.',
      'Large Language Models are increasingly used to explain configurations like these. They can describe the likely intent of a rule set in seconds, but they can also give confident explanations that are wrong. If engineers accept those explanations without checking them, a tool meant to reduce risk could introduce new misconfigurations.',
      'The proposed study would examine how far LLM assistance can stand in for missing documentation, and where it cannot. The idea comes from my own work operating a network that was designed before I joined.'
    ],
    questionsTitle: 'Questions it would explore',
    questions: [
      'How accurately can LLMs explain the purpose of inherited firewall and VPN policies?',
      'When do engineers over-trust these explanations, and what signals that the trust is misplaced?',
      'Does LLM assistance lower or raise the risk of misconfiguration when a policy is changed?'
    ],
    whyTitle: 'Why it matters',
    why: 'Inherited, undocumented policy is common in small and multi-branch organisations, where one misconfigured rule can expose a whole network. Knowing how far LLM explanations can be trusted could inform safer ways to use them in security operations.'
  },
  contact: {
    title: 'Let’s talk.',
    body: 'Open to IT systems, network and support roles, and to Master’s opportunities in network security and AI.',
    email: 'Send an email',
    copy: 'Copy address',
    copied: 'Copied',
    location: 'Based in',
    locationValue: 'Jeddah, Saudi Arabia'
  },
  footer: {
    rights: 'Riad Al-Arefi',
    built: 'Built with React and TypeScript.',
    credit: 'Cursor effects adapted from React Bits.'
  }
};
