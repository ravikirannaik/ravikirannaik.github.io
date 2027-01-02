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
  },{id: "nav-research",
          title: "research",
          description: "Publications, working papers, and ongoing research projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Course materials and descriptions for classes taught at FLAME University.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-ravinomics",
          title: "ravinomics",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Academic curriculum vitae of Dr. Ravikiran Naik.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-before-you-cheer-the-gdp-number-ask-what-they-divided-by",
        
          title: "Before You Cheer the GDP Number, Ask What They Divided By",
        
        description: "India&#39;s 7.8% growth is correctly calculated and quietly generous. A note on real GDP, the deflator, and why Garg, Basu, and Rajan are arguing past each other.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/what-did-they-divide-by/";
          
        },
      },{id: "post-on-learning",
        
          title: "On Learning",
        
        description: "A note on what it means to truly understand something — the ability to tell the same story at any resolution.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/on-learning/";
          
        },
      },{id: "post-what-the-sun-leaves-behind",
        
          title: "What the Sun Leaves Behind",
        
        description: "A short reflection on a couplet by Iqbal Sajid — the sun, the dusk it leaves behind, and the idea of a legacy that outlives its source.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/what-the-sun-leaves-behind/";
          
        },
      },{id: "post-selected-for-csh-winter-school-2026-rethinking-human-capital",
        
          title: "Selected for CSH Winter School 2026: Rethinking Human Capital",
        
        description: "I have been selected to participate in the Complexity Science Hub Winter School 2026 on &#39;Rethinking Human Capital: The Past and Future of Work&#39; in Vienna, Austria.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/csh-winter-school-2026/";
          
        },
      },{id: "news-selected-to-participate-in-the-csh-winter-school-2026-on-rethinking-human-capital-the-past-and-future-of-work-in-vienna-austria-april-13-17-2026",
          title: 'Selected to participate in the CSH Winter School 2026 on “Rethinking Human Capital:...',
          description: "",
          section: "News",},{id: "news-selected-as-a-visiting-fellow-at-the-london-school-of-economics-and-political-science-lse",
          title: 'Selected as a Visiting Fellow at the London School of Economics and Political...',
          description: "",
          section: "News",},{id: "news-paper-accepted-at-the-international-journal-of-manpower-stepping-stone-or-trap-educational-mismatch-and-the-returns-to-surplus-schooling-in-urban-india",
          title: 'Paper accepted at the International Journal of Manpower: “Stepping Stone or Trap? Educational...',
          description: "",
          section: "News",},{id: "projects-from-human-prejudice-to-machine-bias-testing-caste-discrimination-in-ai-recruitment",
          title: 'From Human Prejudice to Machine Bias: Testing Caste Discrimination in AI Recruitment',
          description: "To test whether AI resume screeners respond to caste-signaling surnames.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ai-caste-audit/";
            },},{id: "projects-economic-complexity-indian-cities-districts-amp-the-ipl-player-space",
          title: 'Economic Complexity: Indian Cities, Districts &amp;amp; the IPL Player Space',
          description: "Applying economic complexity methods to Indian cities (PLFS 2024), district-level growth and caste stratification (SHRUG 1990-2013), and the Indian Premier League (IPL 2008-2024).",
          section: "Projects",handler: () => {
              window.location.href = "/projects/economic-complexity/";
            },},{id: "projects-platform-workers-in-india-wages-skills-and-working-conditions",
          title: 'Platform Workers in India: Wages, Skills, and Working Conditions',
          description: "ICSSR-funded large-scale quantitative study of 2,000+ platform workers across delivery, transport, and service platforms in India.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/platform-workers/";
            },},{id: "teachings-gender-economics",
          title: 'Gender Economics',
          description: "Elective course in gender economics at FLAME University examining gender gaps in labor markets, education, entrepreneurship, and development.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/gender-economics/";
            },},{id: "teachings-ideas-in-economics",
          title: 'Ideas in Economics',
          description: "A foundational course for first-year students at FLAME University — built around understanding the economy as a whole, through its history, institutions, theories, and the big challenges of our time. Organised around the Economy Studies Building Blocks framework.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/ideas-in-economics/";
            },},{id: "teachings-labor-economics",
          title: 'Labor Economics',
          description: "Undergraduate course in labor economics at FLAME University covering labor supply, demand, wage determination, and contemporary labor market issues.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/labor-economics/";
            },},{id: "teachings-advanced-labour-economics-msc",
          title: 'Advanced Labour Economics (MSc)',
          description: "MSc-level Advanced Labour Economics at FLAME University — wage regulation, human capital, unemployment policy, payroll taxes, and the identification strategies researchers use to study them, anchored throughout in Boeri &amp; van Ours and the primary literature.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/labour-economics-msc/";
            },},{id: "teachings-macroeconomics-i-econ-202",
          title: 'Macroeconomics-I (ECON 202)',
          description: "Undergraduate Macroeconomics-I at FLAME University, Monsoon 2026 — GDP, CPI, and unemployment; productivity and output; consumption, saving and investment; money and prices; and the IS-LM / AS-AD general-equilibrium framework.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/macroeconomics-i/";
            },},{id: "teachings-macroeconomics",
          title: 'Macroeconomics',
          description: "Undergraduate macroeconomics course at FLAME University covering national income, growth, business cycles, and policy.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/macroeconomics/";
            },},{id: "teachings-public-economics",
          title: 'Public Economics',
          description: "Elective course in public economics at FLAME University covering taxation, public goods, externalities, and social welfare programs.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/public-economics/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv-ravikiran-lse.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%72%61%76%69%6B%69%72%61%6E.%6E%61%69%6B@%66%6C%61%6D%65.%65%64%75.%69%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ravikirannaik", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-0146-3918", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=nkOOeKoAAAAJ", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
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
