import type { ProfileData, RoadmapItem, SkillCategory } from '../types/index.js';

export const profile: ProfileData = {
  name: 'NERO ALFARO',
  identity: 'GLOBAL-MINDED YOUNG ACHIEVER',
  identityId: 'PENCAPAI MUDA BERWAWASAN GLOBAL',
  positioning: 'Student | English Communication | Technology & AI Explorer',
  positioningId: 'Siswa | Komunikasi Bahasa Inggris | Penjelajah Teknologi & AI',
  school: 'SMAN 1 Nguter',
  grade: 'Grade X',
  tagline: 'Think Globally. Communicate Confidently. Innovate Continuously.',
  taglineId: 'Berpikir Global. Berkomunikasi dengan Percaya Diri. Berinovasi Tanpa Henti.',
  about: {
    en: [
      'I am Nero Alfaro, a Grade X student at SMAN 1 Nguter with a strong passion for English communication, emerging technologies, artificial intelligence, and continuous personal development.',
      'My journey in English extends beyond academic learning. Through public speaking, presentations, and my experience as an English-speaking tour guide for international visitors at Prambanan Temple, I have developed an appreciation for cross-cultural communication and the power of language in connecting people.',
      'One of my notable achievements is earning a Gold Medal in the English Puskasnas national-level competition.',
      'Beyond communication, I actively explore technology and artificial intelligence, including creating and configuring AI agents and using digital creative tools such as Canva and CapCut.',
      'I am always eager to embrace new challenges, explore opportunities, and turn ideas into meaningful experiences.',
    ],
    id: [
      'Saya Nero Alfaro, siswa kelas X di SMAN 1 Nguter dengan minat besar pada komunikasi bahasa Inggris, teknologi baru, kecerdasan buatan, dan pengembangan diri yang berkelanjutan.',
      'Perjalanan saya dalam bahasa Inggris melampaui pembelajaran di kelas. Melalui public speaking, presentasi, dan pengalaman saya sebagai pemandu wisata berbahasa Inggris untuk pengunjung internasional di Candi Prambanan, saya belajar menghargai komunikasi lintas budaya dan kekuatan bahasa dalam menghubungkan orang.',
      'Salah satu pencapaian yang saya banggakan adalah meraih Medali Emas dalam kompetisi English Puskasnas tingkat nasional.',
      'Di luar komunikasi, saya aktif mengeksplorasi teknologi dan kecerdasan buatan, termasuk membuat dan mengonfigurasi AI agent serta menggunakan alat kreatif digital seperti Canva dan CapCut.',
      'Saya selalu bersemangat menyambut tantangan baru, mengeksplorasi peluang, dan mengubah ide menjadi pengalaman yang bermakna.',
    ],
  },
};

export const skills: SkillCategory[] = [
  {
    id: 'communication',
    title: 'Communication',
    titleId: 'Komunikasi',
    items: ['English Speaking', 'Public Speaking', 'Presentation', 'Cross-Cultural Communication'],
  },
  {
    id: 'technology-digital',
    title: 'Technology & Digital',
    titleId: 'Teknologi & Digital',
    items: ['AI Agent Creation and Configuration', 'Canva', 'CapCut', 'Computer Skills'],
  },
  {
    id: 'personal-effectiveness',
    title: 'Personal Effectiveness',
    titleId: 'Efektivitas Pribadi',
    items: ['Adaptability', 'Initiative', 'Attention to Detail', 'Continuous Learning'],
  },
];

export const roadmap: RoadmapItem[] = [
  {
    step: 1,
    title: 'Academic & English Excellence',
    titleId: 'Keunggulan Akademik & Bahasa Inggris',
    description: 'Keep building strong academic foundations and English communication skills.',
    descriptionId: 'Terus membangun fondasi akademik yang kuat dan keterampilan komunikasi bahasa Inggris.',
  },
  {
    step: 2,
    title: 'Technology Development',
    titleId: 'Pengembangan Teknologi',
    description: 'Continue creating and configuring AI agents and learning computer technology.',
    descriptionId: 'Terus membuat dan mengonfigurasi AI agent serta mempelajari teknologi komputer.',
  },
  {
    step: 3,
    title: 'Leadership Experience',
    titleId: 'Pengalaman Kepemimpinan',
    description: 'Grow through responsibilities that involve guiding, presenting, and collaborating with others.',
    descriptionId: 'Berkembang melalui tanggung jawab yang melibatkan membimbing, mempresentasikan, dan berkolaborasi dengan orang lain.',
  },
  {
    step: 4,
    title: 'Global Opportunities',
    titleId: 'Peluang Global',
    description: 'Pursue educational opportunities that connect people, knowledge, and ideas across borders.',
    descriptionId: 'Mengejar peluang pendidikan yang menghubungkan orang, pengetahuan, dan gagasan lintas batas.',
  },
];

export const experiencePoints: { title: string; titleId: string }[] = [
  { title: 'English communication in real situations', titleId: 'Komunikasi bahasa Inggris dalam situasi nyata' },
  { title: 'Interaction with international visitors', titleId: 'Interaksi dengan pengunjung internasional' },
  { title: 'Cultural exchange', titleId: 'Pertukaran budaya' },
  { title: 'Public speaking and explanation', titleId: 'Public speaking dan penjelasan' },
  { title: 'Confidence and adaptability', titleId: 'Kepercayaan diri dan kemampuan beradaptasi' },
];
