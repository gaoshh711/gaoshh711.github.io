// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Research in human-centered computing, human-AI collaboration, and visual analytics.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Last updated December 8, 2026.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-计算机考研经验分享-数学一-408-英语一与政治复习安排",
        
          title: "计算机考研经验分享：数学一、408、英语一与政治复习安排",
        
        description: "高胜寒的计算机考研经验分享：2025年5月至12月备考 CS 学硕（081200），初试总分396分。整理数学一、408、英语一、政治的复习时间线、真题练习与错题复盘方法，附完整分享 PDF。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/kaoyan-experience/";
          
        },
      },{id: "post-study-notes-fundamentals-of-information-theory",
        
          title: "Study Notes Fundamentals of Information Theory",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/ICWSM2025/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-tada-tada-tada-liveretro-visual-analytics-for-strategic-retrospect-in-livestream-e-commerce-has-been-accepted-by-vis-2023",
          title: ':tada: :tada: :tada: LiveRetro: Visual Analytics for Strategic Retrospect in Livestream E-Commerce has...',
          description: "",
          section: "News",},{id: "news-tada-tada-tada-from-requirement-to-solution-unveiling-problem-driven-design-patterns-in-visual-analytics-has-been-accepted-by-tvcg-2025",
          title: ':tada: :tada: :tada: From Requirement to Solution: Unveiling Problem-Driven Design Patterns in Visual...',
          description: "",
          section: "News",},{id: "news-tada-tada-tada-influence-maximization-in-temporal-social-networks-with-a-cold-start-problem-has-been-accepted-by-icwsm-2025",
          title: ':tada: :tada: :tada: Influence Maximization in Temporal Social Networks with a Cold-start Problem...',
          description: "",
          section: "News",},{id: "news-tada-tada-tada-our-demo-querygenie-making-llm-based-database-querying-transparent-and-controllable-has-been-accepted-by-uist-2025-demo-track-congrats-to-longfei-and-prof-quan",
          title: ':tada: :tada: :tada: Our demo QueryGenie: Making LLM-Based Database Querying Transparent and Controllable...',
          description: "",
          section: "News",},{id: "news-tada-tada-tada-my-first-first-author-full-paper-scsimulator-an-exploratory-visual-analytics-framework-for-partner-selection-in-supply-chains-through-llm-driven-multi-agent-simulation-has-been-formally-accepted-by-iui-2026-huge-thanks-to-my-supervisor-prof-quan-and-all-co-authors-for-their-support-and-guidance-throughout-this-journey",
          title: ':tada: :tada: :tada: My first first-author full paper SCSimulator: An Exploratory Visual Analytics...',
          description: "",
          section: "News",},{id: "news-tada-tada-tada-my-co-first-author-full-paper-commsense-facilitating-bias-aware-and-reflective-navigation-of-online-comments-for-rational-judgment-has-been-conditionally-accepted-by-chi-2026-congrats-to-yang-ouyang-and-prof-quan",
          title: ':tada: :tada: :tada: My co-first-author full paper CommSense: Facilitating Bias-Aware and Reflective Navigation...',
          description: "",
          section: "News",},{id: "news-tada-tada-tada-my-first-first-author-full-paper-scsimulator-an-exploratory-visual-analytics-framework-for-partner-selection-in-supply-chains-through-llm-driven-multi-agent-simulation-has-been-formally-accepted-by-iui-2026-huge-thanks-to-my-supervisor-prof-quan-and-all-co-authors-for-their-support-and-guidance-throughout-this-journey",
          title: ':tada: :tada: :tada: My first first-author full paper SCSimulator: An Exploratory Visual Analytics...',
          description: "",
          section: "News",},{id: "news-i-served-as-a-reviewer-for-the-acm-iui-poster-track-in-november-2026",
          title: 'I served as a reviewer for the ACM IUI Poster Track in November...',
          description: "",
          section: "News",},{id: "news-tada-our-paper-genealink-reconstructing-marriages-in-genealogies-with-visual-analytics-coupling-gnn-link-prediction-and-multi-agent-negotiation-was-presented-as-a-short-paper-at-ieee-vis-2026",
          title: ':tada: Our paper GeneaLink: Reconstructing Marriages in Genealogies with Visual Analytics Coupling GNN...',
          description: "",
          section: "News",},{id: "projects-divas-a-visual-analysis-system-for-vehicle-driver-profiles",
          title: 'DIVAS: A Visual Analysis System for Vehicle Driver Profiles',
          description: "A project for ChinaVIS 2023 Data Challenge, with Third Prize and oral presentation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2023_ChinaVIS/";
            },},{id: "projects-which-comment-should-i-look-a-data-driven-analysis-on-reviews-from-the-developers-39-standpoint",
          title: 'Which Comment should I Look? A Data Driven Analysis on Reviews from the...',
          description: "A course project in CS173 Data Mining",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2024_CS173/";
            },},{id: "projects-house-price-prediction-system-based-on-ensemble-learning",
          title: 'House Price Prediction System Based on Ensemble Learning',
          description: "A course project in CS182 Introduction to Machine Learning",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2024_CS182/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%67%61%6F%73%68%68%31@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/gaoshh711", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=VFJqO90AAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
