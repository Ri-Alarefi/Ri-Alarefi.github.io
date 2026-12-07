import type { CertCategory } from './types';

// Facts that are the same in every language.
export const profile = {
  email: 'r.scholarship.27@gmail.com',
  github: 'https://github.com/Ri-Alarefi',
  linkedin: 'https://www.linkedin.com/in/riad-al-arefi-4ab49428b',
  photo: { webp: 'assets/riad-portrait-1000.webp', jpg: 'assets/riad-portrait-1000.jpg', small: 'assets/riad-portrait-600.webp', width: 1000, height: 1329 }
} as const;

export type Cert = { title: string; issuer: string; year: number; month: number; cat: CertCategory; url?: string };

// Official certificate names stay in English in both languages.
export const certs: Cert[] = [
  { title: 'Networking Basics', issuer: 'Cisco Networking Academy', year: 2026, month: 3, cat: 'net', url: 'https://www.credly.com/badges/9019b33a-20db-47b4-b9a9-834f960431af/public_url' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', year: 2024, month: 9, cat: 'sec', url: 'https://www.credly.com/badges/bf4ceb14-065d-427d-882c-33886d47e05d/public_url' },
  { title: 'Ethical Hacker', issuer: 'Cisco Networking Academy', year: 2024, month: 9, cat: 'sec', url: 'https://www.credly.com/badges/643823e7-b474-4607-930c-46a0c809c496/public_url' },
  { title: 'Palo Alto Networks Cybersecurity Foundation', issuer: 'Palo Alto Networks, via Coursera', year: 2024, month: 10, cat: 'sec', url: 'https://coursera.org/verify/MWEAFVYMFOED' },
  { title: 'Security Principles', issuer: 'ISC2, via Coursera', year: 2024, month: 10, cat: 'sec' },
  { title: 'Access Control Concepts', issuer: 'ISC2, via Coursera', year: 2024, month: 10, cat: 'sec' },
  { title: 'Incident Response, BC and DR Concepts', issuer: 'ISC2, via Coursera', year: 2024, month: 10, cat: 'sec' },
  { title: 'Introduction to Cybersecurity Tools & Cyberattacks', issuer: 'IBM, via Coursera', year: 2024, month: 10, cat: 'sec', url: 'https://coursera.org/verify/55Y3SEJOAK5Y' },
  { title: 'Incident Response and Digital Forensics', issuer: 'IBM, via Coursera', year: 2024, month: 10, cat: 'sec', url: 'https://coursera.org/verify/XMG658SOF80S' },
  { title: 'Introduction to Cybersecurity Careers', issuer: 'IBM, via Coursera', year: 2024, month: 10, cat: 'sec', url: 'https://coursera.org/verify/SU0YPKEIEKJ4' },
  { title: 'Technical Support Fundamentals', issuer: 'Google, via Coursera', year: 2024, month: 10, cat: 'it', url: 'https://coursera.org/verify/P8FS6JJRIA9M' },
  { title: 'Introduction to Computers, Operating Systems and Security', issuer: 'Microsoft, via Coursera', year: 2024, month: 10, cat: 'it', url: 'https://coursera.org/verify/PKMT9K8U0YRJ' },
  { title: 'Introduction to Data Analytics in Google Cloud', issuer: 'Google Cloud, via Coursera', year: 2024, month: 10, cat: 'it', url: 'https://coursera.org/verify/LS72CDATQDX0' },
  { title: 'Introduction to Databases', issuer: 'Meta, via Coursera', year: 2024, month: 10, cat: 'it' }
];
