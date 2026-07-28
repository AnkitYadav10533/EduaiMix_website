/* ==========================================================================
   Eudaimix Website Architecture - Master JavaScript Controller
   ========================================================================== */

/* --- Real Eudaimix Team Members Data Array --- */
const TEAM_MEMBERS_DATA = [
  {
    id: 'abhay-shanker-tiwari',
    name: 'Abhay Shanker Tiwari',
    role: 'FOUNDER & CEO',
    photo: 'assets/abhay_tiwari.jpg',
    bio: 'Founder & CEO driving Eudaimix strategic vision, artificial intelligence innovations, and high-impact software architecture.',
    tags: ['Founder & CEO', 'AI Strategy', 'Leadership'],
    social: {
      linkedin: 'https://www.linkedin.com/in/abhay-shanker-tiwari-0a8031213/',
      github: 'https://github.com/mrgraciz123',
      email: 'mailto:abhaylibra15@gmail.com'
    }
  },
  {
    id: 'abhishek-soni',
    name: 'Abhishek Soni',
    role: 'CO-FOUNDER & COO',
    photo: 'assets/abhishek_soni.jpg',
    bio: 'Co-Founder & COO directing operations, business strategy, engineering workflows, and team execution.',
    tags: ['Co-Founder & COO', 'Operations', 'Strategy'],
    social: {
      linkedin: 'https://www.linkedin.com/in/abhishek-soni-06725326b/',
      github: 'https://github.com/akaabhi2005',
      email: 'mailto:iamabhi.as0001@gmail.com'
    }
  },
  {
    id: 'abhinav-singh',
    name: 'Abhinav Singh',
    role: 'FOUNDING MEMBER',
    photo: 'assets/abhinav_singh.jpg',
    bio: 'Founding Member overseeing core cloud system architecture, distributed engineering, and technical development.',
    tags: ['Founding Member'],
    social: {
      linkedin: 'https://www.linkedin.com/in/abhinav-singh-a70542328',
      github: 'https://github.com/Abhi324-pixel',
      email: 'mailto:abhinavsingh.gmx2@gmail.com'
    }
  },
  {
    id: 'vanshika-saxena',
    name: 'Vanshika Saxena',
    role: 'FOUNDING MEMBER',
    photo: 'assets/vanshika_saxena.png',
    bio: 'Founding Member leading marketing strategy, brand positioning, and digital engagement outreach.',
    tags: ['Founding Member'],
    social: {
      linkedin: 'https://www.linkedin.com/in/vanshika-saxena-039518329/',
      github: 'https://github.com/vanshikacs',
      email: 'mailto:vs.vs9411@gmail.com'
    }
  },
  {
    id: 'ankit-yadav',
    name: 'Ankit Yadav',
    role: 'FOUNDING MEMBER',
    photo: 'assets/ankit_yadav.png',
    bio: 'Founding Member overseeing corporate finance, capital allocation, investments, and fiscal growth strategy.',
    tags: ['Founding Member'],
    social: {
      linkedin: 'https://www.linkedin.com/in/ankit-yadav-a83094306/',
      github: 'https://github.com/AnkitYadav10533',
      email: 'mailto:adityayadav10533@gmail.com'
    }
  },
  {
    id: 'aman-verma',
    name: 'Aman Verma',
    role: 'FOUNDING MEMBER',
    photo: 'assets/aman_verma.jpg',
    bio: 'Founding Member overseeing software engineering, full-stack systems development, and open-source innovations.',
    tags: ['Founding Member'],
    social: {
      linkedin: 'https://www.linkedin.com/in/aman-verma-4b740333a',
      github: 'https://github.com/amannvermaaa',
      email: 'mailto:vishuverma0515@gmail.com'
    }
  }
];

/* --- Real Eudaimix Projects Data (Extracted directly from awadh_forge_website repository) --- */
const PROJECTS_DATA = [
  {
    id: 'fittyfit',
    title: 'FittyFit',
    category: 'health',
    categoryLabel: 'Health & AI',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    shortDesc: 'A comprehensive fitness tracking and personalized workout recommendation platform using AI.',
    fullDesc: 'FittyFit leverages machine learning to provide personalized fitness recommendations based on user metrics, goals, and preferences. Features include workout tracking, progress analytics, and AI-powered coaching.',
    accent: 'orange',
    techStack: ['React', 'Node.js', 'MongoDB', 'TensorFlow'],
    github: 'https://github.com/vanshikacs/FittyFit',
    liveLink: 'https://fittyfit.app',
    metrics: [
      { label: 'Category', value: 'Health AI' },
      { label: 'Status', value: 'Completed' },
      { label: 'Repository', value: 'vanshikacs/FittyFit' }
    ],
    architectureHighlights: [
      'Machine learning recommendation engine generating custom workout routines',
      'Progress analytics dashboard tracking cardiovascular and telemetry performance',
      'Real-time AI coaching assistant delivering form & habit feedback'
    ]
  },
  {
    id: 'ascend-id',
    title: 'Ascend ID',
    category: 'security',
    categoryLabel: 'Security & Web3',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    shortDesc: 'A blockchain-based digital identity verification system ensuring secure and tamper-proof credential management.',
    fullDesc: 'Ascend ID provides a decentralized identity solution for educational institutions using blockchain technology. It enables instant verification of academic credentials without relying on centralized single points of failure.',
    accent: 'default',
    techStack: ['Ethereum', 'React', 'Solidity', 'Web3.js'],
    github: 'https://github.com/mrgraciz123/Ascend_ID',
    liveLink: 'https://ascendid.app',
    metrics: [
      { label: 'Network', value: 'Ethereum' },
      { label: 'Verification', value: 'Decentralized' },
      { label: 'Status', value: 'Completed' }
    ],
    architectureHighlights: [
      'Decentralized Identifier (DID) standard implementation over Ethereum smart contracts',
      'Tamper-proof cryptographic credential hashing for academic degrees',
      'Web3 wallet integration for self-sovereign user identity control'
    ]
  },
  {
    id: 'gridmind-ai-2',
    title: 'GridMind AI 2.0',
    category: 'ai',
    categoryLabel: 'Artificial Intelligence',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    shortDesc: 'An advanced AI-powered grid optimization engine predicting and balancing energy distribution across smart grids.',
    fullDesc: 'GridMind AI uses deep learning models to optimize energy distribution in smart grids, reducing waste, predicting consumption spikes, and improving power distribution efficiency.',
    accent: 'orange',
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'Node.js'],
    github: 'https://github.com/mrgraciz123/gridmind-ai-2.0',
    liveLink: 'https://gridmind.ai',
    metrics: [
      { label: 'Model Architecture', value: 'Deep Neural Nets' },
      { label: 'Efficiency', value: 'Grid Optimization' },
      { label: 'Status', value: 'Completed' }
    ],
    architectureHighlights: [
      'Time-series forecasting models predicting power consumption patterns',
      'Distributed multi-node edge sensor telemetry integration',
      'Automated load-shedding and micro-grid routing algorithms'
    ]
  },
  {
    id: 'proofpass',
    title: 'ProofPass',
    category: 'security',
    categoryLabel: 'Zero-Knowledge Security',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    shortDesc: 'A zero-knowledge proof authentication framework enabling secure, privacy-preserving user verification.',
    fullDesc: 'ProofPass uses cryptographic zero-knowledge proofs (zk-SNARKs) to enable seamless user authentication without exposing passwords, biometric data, or sensitive credentials to verifying servers.',
    accent: 'default',
    techStack: ['Rust', 'JavaScript', 'Cryptography', 'Zero-Knowledge Proofs'],
    github: 'https://github.com/mrgraciz123/ProofPass-hackathon-MVP',
    liveLink: 'https://proofpass.app',
    metrics: [
      { label: 'Privacy', value: 'Zero Plaintext' },
      { label: 'Protocol', value: 'zk-SNARKs' },
      { label: 'Status', value: 'Completed' }
    ],
    architectureHighlights: [
      'Rust-compiled WebAssembly zk-proof generation directly inside client browser',
      'Zero-knowledge challenge-response verification protocol',
      'Eliminates database password breach risks across web applications'
    ]
  },
  {
    id: 'bargainbaba',
    title: 'BargainBaba',
    category: 'web',
    categoryLabel: 'E-Commerce & Web',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>`,
    shortDesc: 'An intelligent e-commerce price comparison platform helping users find the best deals across retailers.',
    fullDesc: 'BargainBaba aggregates prices from multiple online retailers in real-time, using predictive price analytics and automated web scrapers to alert users of historical price drops.',
    accent: 'default',
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'Web Scraping'],
    github: 'https://github.com/mrgraciz123/bargainbaba',
    liveLink: 'https://bargainbaba.com',
    metrics: [
      { label: 'Monitoring', value: 'Multi-Retailer' },
      { label: 'Sync', value: 'Real-Time Scraping' },
      { label: 'Status', value: 'Completed' }
    ],
    architectureHighlights: [
      'High-scale distributed headless scraper fleet extracting structured product pricing',
      'Historical price trend visualization and automated price drop triggers',
      'Server-Side Rendered Next.js web portal with instant search index'
    ]
  },
  {
    id: 'chhatrachhaya',
    title: 'Chhatrachhaya',
    category: 'web',
    categoryLabel: 'EdTech & Accessibility',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
    shortDesc: 'An inclusive education technology platform providing accessible learning resources for diverse learning needs.',
    fullDesc: 'Chhatrachhaya makes quality education accessible to all students, integrating screen reader accessibility, audio transcriptions, and simplified adaptive learning resources.',
    accent: 'orange',
    techStack: ['React', 'Node.js', 'MongoDB', 'Accessibility APIs'],
    github: 'https://github.com/mrgraciz123/chhatrachhayaa',
    liveLink: 'https://chhatrachhaya.edu',
    metrics: [
      { label: 'Compliance', value: 'WCAG Accessible' },
      { label: 'Focus', value: 'Inclusive EdTech' },
      { label: 'Status', value: 'Completed' }
    ],
    architectureHighlights: [
      'Built according to web accessibility guidelines for screen reader integration',
      'Text simplification and audio narration layer for neurodiverse learners',
      'Inclusive user interface designed for intuitive keyboard navigation'
    ]
  },
  {
    id: 'vanicode',
    title: 'VaniCode',
    category: 'web',
    categoryLabel: 'Developer Tools',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    shortDesc: 'A developer-first API documentation and code collaboration tool streamlining technical specification sharing.',
    fullDesc: 'VaniCode provides an intuitive platform for developers to document, test, share, and collaborate on API endpoints in real-time with automated interactive testing.',
    accent: 'default',
    techStack: ['React', 'Express', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/mrgraciz123/vanicode',
    liveLink: 'https://vanicode.dev',
    metrics: [
      { label: 'Type', value: 'Developer Tools' },
      { label: 'Deployment', value: 'Docker Enclave' },
      { label: 'Status', value: 'Completed' }
    ],
    architectureHighlights: [
      'Interactive OpenAPI specification generator and endpoint test runner',
      'Collaborative real-time API contract documentation editor',
      'Containerized mock server deployment for rapid frontend prototyping'
    ]
  },
  {
    id: 'fincoach',
    title: 'FinCoach',
    category: 'health',
    categoryLabel: 'FinTech & AI',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
    shortDesc: 'An AI-driven personal finance advisor providing real-time investment insights and financial planning.',
    fullDesc: 'FinCoach uses machine learning algorithms to evaluate personal spending habits, model portfolio growth, and deliver tailored financial strategies based on market trends.',
    accent: 'orange',
    techStack: ['Python', 'TensorFlow', 'React', 'Financial APIs'],
    github: 'https://github.com/mrgraciz123/FinCoach',
    liveLink: 'https://fincoach.ai',
    metrics: [
      { label: 'Domain', value: 'WealthTech AI' },
      { label: 'Analytics', value: 'Portfolio Models' },
      { label: 'Status', value: 'Completed' }
    ],
    architectureHighlights: [
      'Automated expense categorization using NLP transaction analysis',
      'Simulation engine forecasting multi-year financial trajectories',
      'Real-time financial telemetry integration for personalized insights'
    ]
  },
  {
    id: 'sachai',
    title: 'SACHAI',
    category: 'ai',
    categoryLabel: 'Multimodal AI & Security',
    iconSvg: `<svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    shortDesc: 'Multimodal deepfake detection and authenticity engine evaluating images, videos, audio, and text via Gemini 2.5 Flash.',
    fullDesc: 'SACHAI is an enterprise-grade AI authenticity verification engine built to detect synthetic media, face swaps, voice cloning, and AI hallucinations. Streamlined via React, Express, and Google Gemini 2.5 Flash.',
    accent: 'orange',
    techStack: ['React + Vite', 'Node.js / Express', 'Gemini 2.5 Flash API', 'Render Cloud'],
    github: 'https://github.com/AnkitYadav10533/SACHAI',
    liveLink: 'https://sachai.render.com',
    metrics: [
      { label: 'Latency', value: 'Sub-200ms' },
      { label: 'Engine', value: 'Gemini 2.5 Flash' },
      { label: 'Status', value: 'Active' }
    ],
    architectureHighlights: [
      'Chunked asynchronous upload pipeline for images, audio, video, and text',
      'Google Gemini 2.5 Flash multi-modal prompt orchestration',
      'Automated confidence score breakdown and authenticity verdict rendering'
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNavDrawer();
  init3DOrbitCarouselComponent();
  initTeamFlipCardsComponent();
  initProjectsComponent();
  initStackDiagramInteractivity();
  initModals();
  initContactForm();
  initScrollLinkedFlyingLogoComponent();
});

/* --- Header Scroll & Mobile Menu Controller --- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initMobileNavDrawer() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = toggleBtn.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('open') && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });

  function openMobileMenu() {
    toggleBtn.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    toggleBtn.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = 'auto';
  }
}

/* ==========================================================================
   Realistic 3D Circular Orbit Carousel System (Android Responsive)
   ========================================================================== */
function init3DOrbitCarouselComponent() {
  const stage = document.getElementById('orbitStage3D');
  if (!stage) return;

  const members = TEAM_MEMBERS_DATA;
  const total = members.length;
  let currentAngle = 0;
  let isPaused = false;
  let expandedCard = null;
  let animTime = 0;

  // Build 3D Stage Markup
  stage.innerHTML = `
    <!-- 3D Carousel Ring -->
    <div class="orbit-carousel-ring" id="orbitCarouselRing">
      ${members.map((member, index) => create3DOrbitCardHTML(member, index)).join('')}
    </div>
  `;

  const ring = document.getElementById('orbitCarouselRing');
  const cards = Array.from(ring.querySelectorAll('.orbit-card-3d'));

  // Attach Click & Keyboard Accessibility Handlers
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target.closest('.orbit-close-btn') || e.target.closest('.flip-social-btn')) {
        collapseExpandedCard();
        return;
      }
      if (expandedCard === card) {
        collapseExpandedCard();
      } else {
        expand3DCard(card);
      }
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (expandedCard === card) {
          collapseExpandedCard();
        } else {
          expand3DCard(card);
        }
      } else if (e.key === 'Escape' && expandedCard) {
        collapseExpandedCard();
      }
    });

    // 3D Parallax Mouse Tilt-on-Hover for Active Expanded Card
    card.addEventListener('mousemove', (e) => {
      if (expandedCard !== card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (-y / rect.height) * 16;
      const tiltY = (x / rect.width) * 16;

      const surface = card.querySelector('.orbit-card-surface');
      if (surface) {
        surface.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.04)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      const surface = card.querySelector('.orbit-card-surface');
      if (surface) {
        surface.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
      }
    });
  });

  // Close expanded card when clicking outside
  document.addEventListener('click', (e) => {
    if (expandedCard && !stage.contains(e.target)) {
      collapseExpandedCard();
    }
  });

  function expand3DCard(card) {
    if (expandedCard) collapseExpandedCard();
    expandedCard = card;
    isPaused = true;

    card.classList.add('expanded-3d');
    cards.forEach(c => {
      if (c !== card) c.classList.add('dimmed-3d');
    });

    const memberId = card.getAttribute('data-id');
    const memberData = members.find(m => m.id === memberId);
    if (memberData) {
      showMemberDetailModal(memberData);
    }
  }

  function collapseExpandedCard() {
    if (!expandedCard) return;
    expandedCard.classList.remove('expanded-3d');
    cards.forEach(c => c.classList.remove('dimmed-3d'));
    expandedCard = null;
    isPaused = false;
  }

  function get3DRadius() {
    if (window.innerWidth < 600) return 140; // Android Phone Radius
    if (window.innerWidth < 900) return 220; // Tablet Radius
    return 330; // Desktop 3D Ring Radius
  }

  // 60 FPS Continuous 3D Orbital Physics Loop
  function animate3DOrbit() {
    if (!isPaused) {
      currentAngle += 0.35; // Increment angle by 0.35 degrees per frame for continuous smooth rotation
    }
    animTime += 0.03;

    const radius = get3DRadius();

    cards.forEach((card, index) => {
      if (card === expandedCard) {
        // Active card moves smoothly forward to focal front in 3D space
        const targetZ = window.innerWidth < 600 ? 220 : 360;
        card.style.transform = `rotateY(0deg) translateZ(${targetZ}px) translateY(0px) scale(1.12)`;
        card.style.opacity = '1';
        card.style.filter = 'blur(0px)';
        card.style.zIndex = '500';
      } else {
        const angleDeg = currentAngle + (index * (360 / total));
        const angleRad = (angleDeg * Math.PI) / 180;

        // Idle gentle floating bobbing offset
        const floatY = Math.sin(animTime + index * 1.2) * (window.innerWidth < 600 ? 4 : 6);

        // Calculate Z-depth relative to viewer (front is positive, back is negative)
        const zDepth = Math.cos(angleRad) * radius;
        // Depth ratio ranges from 0 (far back) to 1 (front center)
        const depthRatio = (zDepth + radius) / (2 * radius);

        const scale = 0.74 + (0.28 * depthRatio);
        const opacity = 0.32 + (0.68 * depthRatio);
        const blur = (1 - depthRatio) * (window.innerWidth < 600 ? 2 : 3.5);
        const zIndex = Math.round(zDepth + 500);

        // 3D positioning: rotateY(angle) -> translateZ(radius) -> counter-rotateY(-angle) to stay upright
        card.style.transform = `rotateY(${angleDeg.toFixed(2)}deg) translateZ(${radius}px) rotateY(${-angleDeg.toFixed(2)}deg) translateY(${floatY.toFixed(2)}px) scale(${scale.toFixed(2)})`;
        card.style.opacity = opacity.toFixed(2);
        card.style.filter = `blur(${blur.toFixed(1)}px)`;
        card.style.zIndex = zIndex.toString();
      }
    });

    requestAnimationFrame(animate3DOrbit);
  }

  // Start continuous rotation immediately
  requestAnimationFrame(animate3DOrbit);
}

/* Helper function to generate 3D Orbit Card HTML */
function create3DOrbitCardHTML(member, index) {
  const tagsHTML = member.tags.map(t => `<span class="back-tag-pill">${t}</span>`).join('');

  return `
    <div class="orbit-card-3d" data-index="${index}" data-id="${member.id}" tabindex="0" role="button" aria-label="3D Team Card for ${member.name}">
      <div class="orbit-card-surface">
        <img src="${member.photo}" alt="${member.name}" class="orbit-avatar-3d">
        <h3 class="orbit-title-3d">${member.name}</h3>
        <p class="orbit-role-3d">${member.role}</p>
        <div class="orbit-click-hint">Click to view details ✦</div>

        <!-- Expanded Details Revealed in 3D Front View -->
        <div class="orbit-expanded-details">
          <p class="back-bio" style="font-size: 0.84rem; margin-bottom: 0.9rem;">${member.bio}</p>
          <div class="back-tags" style="margin-bottom: 1.1rem;">${tagsHTML}</div>
          <div class="social-icon-row" style="justify-content: center; margin-bottom: 0.5rem;">
            <a href="${member.social.linkedin}" class="flip-social-btn" aria-label="LinkedIn" target="_blank" rel="noopener">in</a>
            <a href="${member.social.github}" class="flip-social-btn" aria-label="GitHub" target="_blank" rel="noopener">gh</a>
            <a href="${member.social.email}" class="flip-social-btn" aria-label="Email Contact">✉</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* Function to show full Member Profile Detail Modal */
function showMemberDetailModal(member) {
  let modal = document.getElementById('memberDetailModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'memberDetailModal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const tagsHTML = member.tags.map(t => `<span class="back-tag-pill">${t}</span>`).join('');

  modal.innerHTML = `
    <div class="modal-content" style="max-width: 520px; text-align: center;">
      <button class="modal-close" onclick="closeMemberModal()">&times;</button>

      <div class="avatar-ring" style="width: 100%; height: 220px; border-radius: var(--radius-md); margin: 0 auto 1.2rem;">
        <img src="${member.photo}" alt="${member.name}" class="avatar-img" style="border-radius: calc(var(--radius-md) - 3px);">
      </div>

      <h3 class="modal-title" style="font-size: 1.6rem; margin-bottom: 0.2rem;">${member.name}</h3>
      <p style="font-size: 0.9rem; font-weight: 700; color: var(--accent-orange); margin-bottom: 1.2rem; letter-spacing: 0.05em;">${member.role}</p>

      <p class="modal-desc" style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.65; margin-bottom: 1.5rem;">
        ${member.bio}
      </p>

      <div class="back-tags" style="justify-content: center; margin-bottom: 1.8rem;">
        ${tagsHTML}
      </div>

      <div class="social-icon-row" style="justify-content: center; gap: 1.2rem;">
        <a href="${member.social.linkedin}" class="flip-social-btn" aria-label="LinkedIn" target="_blank" rel="noopener">in</a>
        <a href="${member.social.github}" class="flip-social-btn" aria-label="GitHub" target="_blank" rel="noopener">gh</a>
        <a href="${member.social.email}" class="flip-social-btn" aria-label="Email Contact">✉</a>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeMemberModal();
    }
  });
}

function closeMemberModal() {
  const modal = document.getElementById('memberDetailModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

/* ==========================================================================
   Reusable 3D Flip Card Team Component Render & Event Controller
   ========================================================================== */
function initTeamFlipCardsComponent() {
  const containers = document.querySelectorAll('.team-flip-grid');
  if (!containers.length) return;

  containers.forEach(container => {
    const limit = parseInt(container.getAttribute('data-limit')) || TEAM_MEMBERS_DATA.length;
    const membersToRender = TEAM_MEMBERS_DATA.slice(0, limit);

    container.innerHTML = membersToRender.map(member => createFlipCardHTML(member)).join('');

    const cards = container.querySelectorAll('.flip-card-item');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.flip-social-btn') || e.target.closest('.view-profile-link')) {
          return;
        }
        const memberId = card.getAttribute('data-id');
        const memberData = TEAM_MEMBERS_DATA.find(m => m.id === memberId);
        if (memberData) {
          showMemberDetailModal(memberData);
        } else {
          card.classList.toggle('flipped');
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const memberId = card.getAttribute('data-id');
          const memberData = TEAM_MEMBERS_DATA.find(m => m.id === memberId);
          if (memberData) {
            showMemberDetailModal(memberData);
          } else {
            card.classList.toggle('flipped');
          }
        }
      });
    });
  });
}

function createFlipCardHTML(member) {
  const tagsHTML = member.tags.map(t => `<span class="back-tag-pill">${t}</span>`).join('');

  return `
    <div class="flip-card-item" data-id="${member.id}" tabindex="0" role="region" aria-label="Team Member Card for ${member.name}">
      <div class="flip-card-inner">
        <!-- Front Side -->
        <div class="flip-card-front">
          <div class="avatar-ring">
            <img src="${member.photo}" alt="${member.name}" class="avatar-img">
          </div>
          <div class="front-details">
            <h3 class="front-name">${member.name}</h3>
            <p class="front-role">${member.role}</p>
          </div>
          <div class="flip-hint">
            <span>View Details</span> ✦
          </div>
        </div>

        <!-- Back Side -->
        <div class="flip-card-back">
          <div class="back-header">
            <h4 class="back-name">${member.name}</h4>
            <p class="back-role">${member.role}</p>
          </div>
          
          <p class="back-bio">${member.bio}</p>
          
          <div class="back-tags">
            ${tagsHTML}
          </div>

          <div class="back-actions">
            <div class="social-icon-row">
              <a href="${member.social.linkedin}" class="flip-social-btn" aria-label="LinkedIn Profile" target="_blank" rel="noopener">in</a>
              <a href="${member.social.github}" class="flip-social-btn" aria-label="GitHub Profile" target="_blank" rel="noopener">gh</a>
              <a href="${member.social.email}" class="flip-social-btn" aria-label="Email Contact">✉</a>
            </div>
            <span class="view-profile-link">
              View Profile →
            </span>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* --- Projects Component Controller (Dynamic Render, Filters, Carousel & Modal Details) --- */
function initProjectsComponent() {
  const workGrid = document.getElementById('workGrid');
  const filterBar = document.getElementById('workFilterBar');
  const prevBtn = document.getElementById('prevWorkBtn');
  const nextBtn = document.getElementById('nextWorkBtn');
  if (!workGrid) return;

  let activeFilter = 'all';
  let currentIndex = 0;

  function renderWorkGrid() {
    const filteredProjects = PROJECTS_DATA.filter(p => activeFilter === 'all' || p.category === activeFilter);
    workGrid.innerHTML = filteredProjects.map(project => `
      <div class="work-card" data-project-id="${project.id}">
        <div class="card-top-wrap">
          <div class="card-category-badge">${project.categoryLabel.toUpperCase()}</div>
          <h3 class="card-project-title">${project.title}</h3>
          <p class="card-project-desc">${project.shortDesc}</p>
          <div class="card-tech-row">
            ${project.techStack.map(tech => `<span class="tech-pill">${tech}</span>`).join('')}
          </div>
        </div>

        <div class="card-actions-row">
          ${project.github ? `
            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-card-code" onclick="event.stopPropagation();">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              CODE
            </a>
          ` : ''}
          ${project.liveLink ? `
            <a href="${project.liveLink}" target="_blank" rel="noopener noreferrer" class="btn-card-demo" onclick="event.stopPropagation();">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              DEMO
            </a>
          ` : ''}
        </div>
      </div>
    `).join('');

    // Attach click events to open detail modal when card surface is clicked
    workGrid.querySelectorAll('.work-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const projId = card.getAttribute('data-project-id');
        openProjectDetailsModal(projId);
      });
    });

    updateCarousel();
  }

  function updateCarousel() {
    const cards = Array.from(workGrid.children);
    cards.forEach((card, i) => {
      if (window.innerWidth > 1024) {
        card.style.display = 'flex';
      } else {
        card.style.display = (i === currentIndex) ? 'flex' : 'none';
      }
    });
  }

  if (filterBar) {
    const filterBtns = filterBar.querySelectorAll('.project-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter');
        currentIndex = 0;
        renderWorkGrid();
      });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const cards = Array.from(workGrid.children);
      if (!cards.length) return;
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const cards = Array.from(workGrid.children);
      if (!cards.length) return;
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      updateCarousel();
    });
  }

  window.addEventListener('resize', updateCarousel);
  renderWorkGrid();
}

function openProjectDetailsModal(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  const modal = document.getElementById('projectDetailsModal');
  const modalBody = document.getElementById('projectModalBody');
  if (!project || !modal || !modalBody) return;

  modalBody.innerHTML = `
    <span class="project-modal-category">✦ ${project.categoryLabel}</span>
    <h3 class="project-modal-title">${project.title}</h3>
    <p class="project-modal-desc">${project.fullDesc}</p>

    <div class="project-modal-section-title">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
      Key Benchmarks & Metrics
    </div>
    <div class="project-metrics-grid">
      ${project.metrics.map(m => `
        <div class="project-metric-card">
          <div class="project-metric-value">${m.value}</div>
          <div class="project-metric-label">${m.label}</div>
        </div>
      `).join('')}
    </div>

    <div class="project-modal-section-title">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
      Technical Stack & Architecture
    </div>
    <div class="project-tech-tags">
      ${project.techStack.map(tech => `<span class="project-tech-tag">${tech}</span>`).join('')}
    </div>

    <div class="project-modal-section-title">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
      Architecture Highlights
    </div>
    <ul class="project-highlights-list">
      ${project.architectureHighlights.map(h => `<li>${h}</li>`).join('')}
    </ul>

    <div style="display: flex; gap: 0.8rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
      ${project.github ? `
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding: 0.65rem 1.2rem; font-size: 0.85rem; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.15); text-decoration: none; color: #fff;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 0.4rem; vertical-align: middle;">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
          GitHub Repository
        </a>
      ` : ''}
      ${project.liveLink ? `
        <a href="${project.liveLink}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding: 0.65rem 1.2rem; font-size: 0.85rem; background: var(--accent-orange); border: none; text-decoration: none; color: #fff;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 0.4rem; vertical-align: middle;">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
          Live Demo
        </a>
      ` : ''}
    </div>

    <button class="btn-submit trigger-build-modal" onclick="closeAllModals(); openModal(document.getElementById('contactModal'));" style="width: 100%;">
      Start A Project With Us →
    </button>
  `;

  openModal(modal);
}

/* --- Interactive 4-Layer Architecture Stack with Scanner Ray --- */
function initStackDiagramInteractivity() {
  const pills = document.querySelectorAll('.stack-label-pill');
  const stackImg = document.getElementById('stackDiagramImg');
  const scannerLine = document.getElementById('stackScannerLine');
  const diagramWrap = document.getElementById('stackDiagramWrap');

  if (!pills.length || !stackImg) return;

  const scannerPositions = {
    'user-experience': '22%',
    'intelligent-systems': '38%',
    'scalable-architecture': '56%',
    'real-world-impact': '75%'
  };

  if (diagramWrap) {
    diagramWrap.addEventListener('mousemove', (e) => {
      const rect = diagramWrap.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      stackImg.style.transform = `perspective(1000px) rotateY(${x * 0.05}deg) rotateX(${-y * 0.05}deg) scale(1.03)`;
    });

    diagramWrap.addEventListener('mouseleave', () => {
      stackImg.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
    });
  }

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const layerKey = pill.getAttribute('data-layer');
      const topPos = scannerPositions[layerKey];

      if (topPos && scannerLine) {
        scannerLine.style.top = topPos;
        scannerLine.style.opacity = '1';
      }
    });
  });

  if (scannerLine) {
    scannerLine.style.top = '56%';
  }
}

/* --- Modal Dialog Handlers --- */
function initModals() {
  const contactModal = document.getElementById('contactModal');
  const actionDemoModal = document.getElementById('actionDemoModal');

  const buildBtns = document.querySelectorAll('.trigger-build-modal');
  const playBtns = document.querySelectorAll('.trigger-action-demo');
  const closeBtns = document.querySelectorAll('.modal-close');
  const overlays = document.querySelectorAll('.modal-overlay');

  buildBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(contactModal);
    });
  });

  playBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(actionDemoModal);
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeAllModals();
    });
  });

  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
  });
  document.body.style.overflow = 'auto';
}

/* --- Contact Form Handling --- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('formName')?.value || 'Friend';
    closeAllModals();
    showToast(`✨ Thanks, ${name}! We have received your message and will reach out shortly.`);
    form.reset();
  });
}

/* --- Toast Notification Helper --- */
function showToast(message) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span>${message}</span>`;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 4500);
}

/* ==========================================================================
   3D Scroll-Linked Flying Logo Component
   ========================================================================== */
function initScrollLinkedFlyingLogoComponent() {
  const plane = document.getElementById('scrollFlyingPlane');
  if (!plane) return;

  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  let lastScrollY = window.scrollY;
  let targetProgress = 0;
  let currentProgress = 0;
  let isTicking = false;
  let smoothVelocity = 0;

  // Cubic Bezier helper function
  function getCubicBezierPoint(t, p0, p1, p2, p3) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;

    const x = uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x;
    const y = uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y;

    // Tangent dx, dy for direction angle
    const dx = 3 * uu * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * tt * (p3.x - p2.x);
    const dy = 3 * uu * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * tt * (p3.y - p2.y);

    return { x, y, angle: Math.atan2(dy, dx) * (180 / Math.PI) };
  }

  function getBezierCoords(t) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const headerLogoImg = document.querySelector('#headerBrandLogo .brand-logo-img');
    const footerLogoImg = document.querySelector('#footerBrandLogo .brand-logo-img');

    const hRect = headerLogoImg ? headerLogoImg.getBoundingClientRect() : null;
    const fRect = footerLogoImg ? footerLogoImg.getBoundingClientRect() : null;

    const p0 = {
      x: hRect ? hRect.left + hRect.width / 2 : 45,
      y: hRect ? hRect.top + hRect.height / 2 : 35
    };

    const p3 = {
      x: fRect ? fRect.left + fRect.width / 2 : vw * 0.5,
      y: fRect ? fRect.top + fRect.height / 2 : vh - 50
    };

    // Mobile-optimized screen margin bounds for S-curve levitation
    const isMobile = vw <= 768;
    const p1 = { x: isMobile ? Math.min(vw - 45, vw * 0.74) : vw * 0.82, y: vh * 0.32 };
    const p2 = { x: isMobile ? Math.max(45, vw * 0.26) : vw * 0.18, y: vh * 0.65 };

    return getCubicBezierPoint(t, p0, p1, p2, p3);
  }

  function updateFlight() {
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    const currentScrollY = window.scrollY;
    targetProgress = Math.min(Math.max(currentScrollY / totalScrollable, 0), 1);

    // Faster LERP interpolation on mobile touch scroll for zero-lag tracking
    const lerpFactor = window.innerWidth <= 768 ? 0.26 : 0.16;
    currentProgress += (targetProgress - currentProgress) * lerpFactor;

    // Calculate scroll velocity for 3D banking
    const scrollDelta = currentScrollY - lastScrollY;
    smoothVelocity += (scrollDelta - smoothVelocity) * 0.22;
    lastScrollY = currentScrollY;

    const headerLogoImg = document.querySelector('#headerBrandLogo .brand-logo-img');
    const footerLogoImg = document.querySelector('#footerBrandLogo .brand-logo-img');

    if (currentScrollY <= 10) {
      // Fitted into upper header logo
      plane.classList.remove('active');
      if (headerLogoImg) headerLogoImg.style.opacity = '1';
      if (footerLogoImg) footerLogoImg.style.opacity = '1';
    } else if (currentProgress >= 0.96) {
      // Fitted into bottom footer logo
      plane.classList.remove('active');
      if (headerLogoImg) headerLogoImg.style.opacity = '0';
      if (footerLogoImg) footerLogoImg.style.opacity = '1';
    } else {
      // Gliding in flight between upper logo and bottom logo
      plane.classList.add('active');
      if (headerLogoImg) headerLogoImg.style.opacity = '0';
      if (footerLogoImg) footerLogoImg.style.opacity = '1';
    }

    const pos = getBezierCoords(currentProgress);

    // Smooth mobile touch banking limit (24deg max on mobile, 32deg on desktop)
    const maxBank = window.innerWidth <= 768 ? 24 : 32;
    const bankTilt = Math.min(Math.max(smoothVelocity * 0.5, -maxBank), maxBank);

    // Position exact center of flying logo (16px offset on mobile <=768px, 19px on desktop)
    const halfOffset = window.innerWidth <= 768 ? 16 : 19;
    plane.style.transform = `translate3d(${pos.x - halfOffset}px, ${pos.y - halfOffset}px, 0px) rotate(${pos.angle + 45}deg) rotateY(${bankTilt}deg) perspective(800px)`;

    if (Math.abs(targetProgress - currentProgress) > 0.0001 || Math.abs(smoothVelocity) > 0.1) {
      requestAnimationFrame(updateFlight);
    } else {
      isTicking = false;
    }
  }

  function requestUpdate() {
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(updateFlight);
    }
  }

  // Entrance takeoff swoop animation on page load
  function playEntranceTakeoff() {
    const headerImg = document.querySelector('#headerBrandLogo .brand-logo-img');
    if (headerImg && window.scrollY < 30) {
      headerImg.style.transition = 'none';
      headerImg.style.transform = 'translate3d(-15px, -15px, 0) scale(0.7) rotate(-15deg)';
      headerImg.style.opacity = '0.3';

      setTimeout(() => {
        headerImg.style.transition = 'transform 1.2s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 1s ease';
        headerImg.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
        headerImg.style.opacity = '1';
      }, 100);
    }
  }

  playEntranceTakeoff();
  requestUpdate();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('touchmove', requestUpdate, { passive: true });
  window.addEventListener('touchstart', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
}
