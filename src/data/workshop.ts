export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface Person {
  name: string;
  initials: string;
  photo?: string;
  affiliation: string;
  focus: string;
  bio: string;
  links: LinkItem[];
}

export interface ScheduleItem {
  time: string;
  title: string;
  label?: string;
  speaker?: string;
  // For multi-author talks: the author list, with the presenter shown in bold.
  authors?: string[];
  presenter?: string;
  href?: string;
  category: 'talk' | 'discussion' | 'poster' | 'break' | 'community';
}

export interface SpotlightPaper {
  title: string;
  href: string;
  authors: string;
  presenter: string;
}

// Listed in presentation order.
export const spotlightPapers: SpotlightPaper[] = [
  {
    title: 'Treating the Symptom, Missing the Cause: Anatomy of a Scientific Reasoning Failure',
    href: 'https://neurips.cc/virtual/2026/169436',
    authors: 'Anna Gogleva ⋅ Martin Balla ⋅ Thomas Charman ⋅ Karl Gemayel',
    presenter: 'Anna Gogleva',
  },
  {
    title: 'Open-Weight MLLMs Cannot Compare What They Cannot Name',
    href: 'https://neurips.cc/virtual/2026/169426',
    authors: 'Wenxin Su ⋅ Anna Kreshuk',
    presenter: 'Wenxin Su',
  },
  {
    title: 'Knowledge graphs beat foundation models for gene perturbation prediction, but only the non-causal ones.',
    href: 'https://neurips.cc/virtual/2026/169450',
    authors: 'Sebastien Boyer ⋅ AMIAUD--PLACHY Ilann ⋅ Oliver Bent',
    presenter: 'Sebastien Boyer',
  },
  {
    title: 'Causal variant underestimation is a major overlooked driver of sequence-to-function model underperformance',
    href: 'https://neurips.cc/virtual/2026/169406',
    authors: 'Shiron Drusinsky ⋅ Katherine S Pollard',
    presenter: 'Shiron Drusinsky',
  },
  {
    title: 'Misalignments in Generative Protein Design: Thermodynamic Filtering Fails to Predict Specificity',
    href: 'https://neurips.cc/virtual/2026/169461',
    authors: 'Safwan Diwan ⋅ Mattias Tolhurst ⋅ Jeff Nivala',
    presenter: 'Safwan Diwan',
  },
  {
    title: 'Sparse crosscoders identify antibody features gained during fine-tuning of protein language models',
    href: 'https://neurips.cc/virtual/2026/169457',
    authors: 'Wiona Glänzer ⋅ Sai Reddy ⋅ Alexander Yermanos',
    presenter: 'Wiona Glänzer',
  },
];

const spotlightSlot = (index: number, time: string): ScheduleItem => {
  const paper = spotlightPapers[index];
  const authors = paper.authors.split(' ⋅ ');
  if (!authors.includes(paper.presenter)) {
    throw new Error(`Presenter ${paper.presenter} is not an author of "${paper.title}"`);
  }
  return {
    time,
    label: `Spotlight talk ${index + 1}`,
    speaker: paper.authors,
    authors,
    presenter: paper.presenter,
    title: paper.title,
    href: paper.href,
    category: 'talk',
  };
};

export const workshop = {
  name: "I Can't Believe It's Not Better: Failure Modes of AI in Biology",
  shortName: 'ICBINB-BIO',
  eventLine: 'Workshop at NeurIPS 2026 in Sydney',
  tagline:
    'Stress-testing AI for biology in the real world ~failure modes, robustness, and trustworthy scientific discovery~',
  contact: 'icbinbbio@gmail.com',
  venue: {
    month: 'December 11, 2026',
    status: 'Confirmed',
    room: 'MRC4.8',
    detail: 'Sydney, Australia · Room MRC4.8 · 8:50 a.m.–5:00 p.m. Australia time',
    noticeLabel: 'Workshop Date and Time',
    publicDetail: 'The workshop will run from 8:50 a.m. to 5:00 p.m. Australia time.',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Submit', href: '/submit/' },
    { label: 'Speakers', href: '/speakers/' },
    { label: 'Schedule', href: '/schedule/' },
    { label: 'Papers', href: '/papers/' },
    { label: 'Reviewer Guidelines', href: '/reviewer-guidelines/' },
    { label: 'Organizers', href: '/organizers/' },
    { label: 'ICBINB', href: 'https://icbinb.cc/', external: true },
  ] satisfies NavItem[],
  dates: [
    {
      label: 'Paper submission',
      previousValue: 'August 29, 2026',
      value: 'September 2, 2026',
      note: '11:59 p.m. AoE',
    },
    {
      label: 'Review period',
      previousValue: 'August 29 - September 21, 2026',
      value: 'September 2, 2026 - September 21, 2026',
    },
    { label: 'Acceptance notification', value: 'September 29, 2026' },
    {
      label: 'Camera-ready & poster',
      previousValue: 'October 20, 2026',
      value: 'November 11, 2026',
      note: '11:59 p.m. AoE',
      tentative: true,
    },
    { label: 'In-person workshop', value: 'December 11, 2026', note: 'Sydney, Australia · Room MRC4.8 · 8:50 a.m.–5:00 p.m. Australia time' },
  ],
  topics: [
    'Out-of-distribution generalization and domain shift',
    'Failure under weak or confounded supervision',
    'Causal mechanisms versus spurious correlation',
    'Uncertainty, calibration, and decision-aware reliability',
    'Interpretability and trustworthy biological inference',
    'Learning with limited data and distribution shift',
    'Deployment-relevant evaluation beyond benchmarks',
    'Limits of foundation, multimodal, and agentic models for biology',
    'Causal intervention and experimental design',
  ],
  schedule: [
    { time: '08:50–09:00', title: 'Opening talk', category: 'community' },
    {
      time: '09:00–09:30',
      label: 'Invited talk 1',
      speaker: 'Caroline Uhler',
      title: 'Causal principles for multi-modal data integration and translation',
      category: 'talk',
    },
    {
      time: '09:30–10:00',
      label: 'Invited talk 2',
      speaker: 'Anshul Kundaje',
      title: 'Multi-task sequence-to-omics models learn spurious off-target motif associations across cell contexts',
      category: 'talk',
    },
    {
      time: '10:00–10:30',
      label: 'Invited talk 3',
      speaker: 'Hoifung Poon',
      title: 'Toward Virtual Patient: AI for Accelerating Biomedical Discovery',
      category: 'talk',
    },
    { time: '10:30–10:45', title: 'Coffee break', category: 'break' },
    spotlightSlot(0, '10:45–11:00'),
    spotlightSlot(1, '11:00–11:15'),
    spotlightSlot(2, '11:15–11:30'),
    {
      time: '11:30–11:40',
      label: 'Sponsor talk',
      title: 'Flagship Pioneering',
      href: 'https://www.flagshippioneering.com/',
      category: 'talk',
    },
    { time: '11:40–13:00', title: 'Poster session', category: 'poster' },
    { time: '13:00–13:50', title: 'Lunch break', category: 'break' },
    {
      time: '13:50–14:00',
      label: 'Short invited talk',
      title: 'Cradle',
      href: 'https://www.cradle.bio/',
      category: 'talk',
    },
    {
      time: '14:00–14:30',
      label: 'Invited talk 4',
      speaker: 'Mona Singh',
      title: 'When Do Protein Language Models Work Well?',
      category: 'talk',
    },
    {
      time: '14:30–15:00',
      label: 'Invited talk 5',
      speaker: 'Barbara Engelhardt',
      title: 'Designing antibiotics with AI: Progress, Challenges, and Next Steps',
      category: 'talk',
    },
    { time: '15:00–15:15', title: 'Coffee break', category: 'break' },
    spotlightSlot(3, '15:15–15:30'),
    spotlightSlot(4, '15:30–15:45'),
    spotlightSlot(5, '15:45–16:00'),
    { time: '16:00–16:45', title: 'Panel discussion', category: 'discussion' },
    { time: '16:45–17:00', title: 'Closing', category: 'community' },
  ] satisfies ScheduleItem[],
  speakers: [
    {
      name: 'Anshul Kundaje',
      initials: 'AK',
      photo: '/images/speakers/anshul-kundaje.jpg',
      affiliation: 'Stanford University',
      focus: 'Regulatory genomics · Real-world deployment',
      bio: 'Develops deep-learning methods and interpretation frameworks for biological sequences, molecular interactions, and genetic variation.',
      links: [
        { label: 'Homepage', href: 'https://profiles.stanford.edu/anshul-kundaje' },
        { label: 'ORCID', href: 'https://orcid.org/0000-0003-3084-2287' },
      ],
    },
    {
      name: 'Caroline Uhler',
      initials: 'CU',
      photo: '/images/speakers/caroline-uhler.jpg',
      affiliation: 'MIT - Broad Institute (EWSC)',
      focus: 'Causal inference · Multimodal learning · Active learning',
      bio: 'Caroline’s research lies at the intersection of machine learning, statistics, and genomics, with a particular focus on causal inference, representation learning, and gene regulation.',
      links: [
        { label: 'Homepage', href: 'https://www.carolineuhler.com/caroline-uhler' },
        { label: 'ORCID', href: 'https://orcid.org/0000-0002-7008-0216' },
      ],
    },
    {
      name: 'Barbara Engelhardt',
      initials: 'BE',
      photo: '/images/speakers/barbara-engelhardt.jpg',
      affiliation: 'Stanford University - Gladstone Institutes ',
      focus: 'Bayesian ML · Computational genomics · Experimental design',
      bio: 'Barbara E Engelhardt is a Senior Investigator at Gladstone Institutes and Professor at Stanford University in the Department of Biomedical Data Science. She received her B.S. (Symbolic Systems) and M.S. (Computer Science) from Stanford University and her PhD from UC Berkeley (EECS) advised my Prof. Michael I Jordan. She was a postdoctoral fellow with Prof. Matthew Stephens at the University of Chicago. She was an Assistant Professor at Duke University from 2011-2014, and an Assistant, Associate, and then Full Professor at Princeton University in Computer Science from 2014-2022. She has worked at Jet Propulsion Labs, Google Research, 23andMe, and Genomics plc. In her career, she received an NSF GRFP, the Google Anita Borg Scholarship, the SMBE Walter M. Fitch Prize (2004), a Sloan Faculty Fellowship, an NSF CAREER, and the ISCB Overton Prize (2021). Her research is focused on developing and applying models for structured biomedical data that capture patterns in the data, predict results of interventions to the system, assist with decision-making support, and prioritize experiments for design and engineering of biological systems.',
      links: [
        { label: 'Homepage', href: 'https://profiles.stanford.edu/barbara-engelhardt' },
        { label: 'ORCID', href: 'https://orcid.org/0000-0002-6139-7334' },
      ],
    },

    // {
    //   name: 'Marzyeh Ghassemi',
    //   initials: 'MG',
    //   affiliation: 'MIT',
    //   focus: 'Health fairness · Clinical AI',
    //   bio: 'Designs robust, private, and fair learning methods for health and studies the evaluation challenges of clinical machine learning.',
    //   links: [
    //     { label: 'Homepage', href: 'https://healthyml.org/marzyeh/' },
    //     { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=9RyeFYwAAAAJ&hl=en' },
    //   ],
    // },
    {
      name: 'Hoifung Poon',
      initials: 'HP',
      photo: '/images/speakers/hoifung-poon.jpg',
      affiliation: 'Microsoft Research',
      focus: 'Tissue pathology · Virtual patients',
      bio: 'Leads precision-health research spanning causal learning across biological sequences, radiology, pathology, and genomics.',
      links: [
        { label: 'Homepage', href: 'https://www.microsoft.com/en-us/research/people/hoifung/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=yqqmVbkAAAAJ&hl=en' },
      ],
    },
    {
      name: 'Mona Singh',
      initials: 'MS',
      photo: '/images/speakers/mona-singh.jpg',
      affiliation: 'Princeton - Lewis Sigler Institute for Integrative Genomics',
      focus: 'Computational molecular biology · Machine learning',
      bio: 'Mona Singh is a professor of computer science and the Lewis Sigler Institute for Integrative Genomics. She is also affiliated with the Department of Molecular Biology and the Omenn-Darling Bioengineering Institute.  Her group works broadly in computational molecular biology, as well as its interface with machine learning and algorithms. She has been on the faculty at Princeton University since 1999. She received her A.B. and S.M. degrees from Harvard University and her Ph.D. from MIT, all in computer science. Among her awards are the Presidential Early Career Award for Scientists and Engineers (PECASE) and the Rheinstein Junior Faculty Award from Princeton’s School of Engineering and Applied Science. She was named a Fellow of the ACM in 2019, and of the ISCB in 2018.',
      links: [
        { label: 'Homepage', href: 'https://www.cs.princeton.edu/~mona/' },
      ],
    },
    // {
    //   name: 'Sergey Ovchinnikov',
    //   initials: 'SO',
    //   affiliation: 'MIT',
    //   focus: 'Protein evolution',
    //   bio: 'Combines phylogenetic inference, protein structure prediction and design, deep learning, and differentiable programming.',
    //   links: [
    //     { label: 'Homepage', href: 'https://biology.mit.edu/profile/sergey-ovchinnikov/' },
    //     { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=8KJ9gf4AAAAJ&hl=en' },
    //   ],
    // },
  ] satisfies Person[],
  organizers: [
    {
      name: 'Maria Brbić',
      initials: 'MB',
      photo: '/images/organizers/maria-brbic.jpg',
      affiliation: 'EPFL',
      focus: 'AI for biology and biomedicine',
      bio: 'Develops AI methods that drive advances in biology and biomedicine.',
      links: [
        { label: 'Homepage', href: 'https://brbiclab.epfl.ch/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?hl=en&user=ltxmeroAAAAJ' },
      ],
    },
    {
      name: 'Peter Koo',
      initials: 'PK',
      photo: '/images/organizers/peter-koo.jpg',
      affiliation: 'Cold Spring Harbor Laboratory',
      focus: 'Interpretable and generative genomics',
      bio: 'Develops interpretable and generative machine-learning methods for regulatory genomics.',
      links: [
        { label: 'Homepage', href: 'https://koo-lab.github.io/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=zoAsQGwAAAAJ&hl=en&oi=ao' },
      ],
    },
    {
      name: 'Bianca M. Dumitrascu',
      initials: 'BD',
      photo: '/images/organizers/bianca-dumitrascu.jpg',
      affiliation: 'Columbia University',
      focus: 'Physical AI · Probabilistic machine learning · Spatiotemporal biology',
      bio: 'Studies how local molecular rules give rise to emergent spatial patterns in biological dynamical systems.',
      links: [
        { label: 'Homepage', href: 'https://www.morpho-lab.com/bianca.html' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=wF23N-4AAAAJ&hl=en' },
      ],
    },
    {
      name: 'Su-In Lee',
      initials: 'SL',
      photo: '/images/organizers/su-in-lee.jpg',
      affiliation: 'University of Washington',
      focus: 'Explainable AI · Molecular and clinical applications',
      bio: 'Advances explainable AI principles for molecular biology and clinical medicine.',
      links: [
        { label: 'Homepage', href: 'https://suinlee.cs.washington.edu/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=3ifikJ0AAAAJ&hl=en' },
      ],
    },
    {
      name: 'Siba Smarak Panigrahi',
      initials: 'SP',
      photo: '/images/organizers/siba-smarak-panigrahi.jpg',
      affiliation: 'EPFL',
      focus: 'Multimodal single-cell models · Scientific agents',
      bio: 'Develops multimodal models for single-cell multi-omics and benchmarks agentic scientific systems.',
      links: [
        { label: 'Homepage', href: 'https://sibasmarak.github.io/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=X0n6DHoAAAAJ&hl=en' },
      ],
    },
    {
      name: 'Masayuki Nagai (Moon)',
      initials: 'MN',
      photo: '/images/organizers/masayuki-nagai.jpg',
      affiliation: 'Cold Spring Harbor Laboratory',
      focus: 'Continual learning · Genomic foundation models',
      bio: 'Studies continual learning for genomic foundation models using perturbation data.',
      links: [
        { label: 'Homepage', href: 'https://masayukinagai.github.io/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=dvXFid8AAAAJ&hl=en&oi=sra' },
      ],
    },
    {
      name: 'Ozgur Yilmaz Beker (Oz)',
      initials: 'OB',
      photo: '/images/organizers/ozgur-yilmaz-beker.png',
      affiliation: 'Columbia University',
      focus: 'Probabilistic single-cell models · Biophysical emulation',
      bio: 'Develops probabilistic models for multi-condition single-cell omics and interpretable conditional effects.',
      links: [
        { label: 'Homepage', href: 'https://zgr2788.github.io/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=VZaP4FIAAAAJ&hl=en&oi=ao' },
      ],
    },
    {
      name: 'Soham Gadgil',
      initials: 'SG',
      photo: '/images/organizers/soham-gadgil.jpg',
      affiliation: 'University of Washington',
      focus: 'Explainable clinical foundation models',
      bio: 'Develops explainable AI methods that connect clinical foundation models to human-understandable concepts.',
      links: [
        { label: 'Homepage', href: 'https://sohamgadgil.com/' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=Tg2VT2UAAAAJ&hl=en&oi=ao' },
      ],
    },
  ] satisfies Person[],
};
