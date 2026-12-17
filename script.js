// yidawang-site/script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // Set current year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Dropdown toggle for better accessibility
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        if (link) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                dropdown.classList.toggle('active');
            });
        }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    });

    // Search Functionality
    const searchInput = document.getElementById('site-search');
    const searchResults = document.getElementById('search-results');
    
    const searchIndex = [
        { title: 'Home', url: 'index.html', snippet: 'Senior Data Science Manager II @ Circana' },
        { title: 'Crews App', url: 'index.html#ventures', snippet: 'Co-Founder and COO — Sports & fitness app for discovery, team management, social & Stripe payments' },
        { title: 'HustleOn', url: 'index.html#ventures', snippet: 'Co-Founder and COO & CTO — Local services platform for verified providers' },
        { title: 'Experience Overview', url: 'experience.html', snippet: 'Professional Experience snapshot' },
        { title: 'Circana (IRI & NPD Group)', url: 'experience.html#circana', snippet: 'Project & Product Management, Data Science' },
        { title: 'Ontario Provincial Police', url: 'experience.html#opp', snippet: 'Data Analysis, Traffic, Business Operations' },
        { title: 'UChicago Crime Lab', url: 'experience.html#uchicago', snippet: 'SDSC, Violence Reduction Dashboard, Consent Decree' },
        { title: 'Education', url: 'index.html', snippet: 'University of Pennsylvania, University of Toronto' },
        { title: 'Interactive CV', url: 'https://public.tableau.com/app/profile/yida.wang24/viz/yida_resume/Resume', snippet: 'Tableau Interactive Resume' }
    ];

    if (searchInput && searchResults) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            searchResults.innerHTML = '';
            
            if (query.length < 2) {
                searchResults.classList.remove('active');
                return;
            }

            const results = searchIndex.filter(item => 
                item.title.toLowerCase().includes(query) || 
                item.snippet.toLowerCase().includes(query)
            );

            if (results.length > 0) {
                results.forEach(result => {
                    const a = document.createElement('a');
                    a.href = result.url;
                    a.className = 'search-result-item';
                    a.innerHTML = `
                        <div class="search-result-title">${result.title}</div>
                        <div class="search-result-snippet">${result.snippet}</div>
                    `;
                    searchResults.appendChild(a);
                });
            } else {
                searchResults.innerHTML = '<div class="search-result-item"><div class="search-result-snippet">No results found</div></div>';
            }
            searchResults.classList.add('active');
        });

        // Close search when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.classList.remove('active');
            }
        });
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    const dynamicFadeElements = document.querySelectorAll('.card, .section-title, .expertise-list li, .education-item');
    dynamicFadeElements.forEach(el => {
        if (!el.classList.contains('fade-in-up')) {
            el.classList.add('fade-in-up');
        }
    });

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));

    // Smooth scrolling for TOC links
    const tocLinks = document.querySelectorAll('.toc-link');
    if (tocLinks.length > 0) {
        tocLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 100, // Offset for fixed navbar
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Update active TOC link on scroll
        const sections = Array.from(tocLinks).map(link => {
            const id = link.getAttribute('href').substring(1);
            return document.getElementById(id);
        }).filter(section => section !== null);

        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.scrollY + 150; // Offset for detection

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            // If at the very bottom of the page, select the last section
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
                current = sections[sections.length - 1].getAttribute('id');
            }

            tocLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Mobile TOC Toggle Logic
    const mobileTocToggle = document.getElementById('mobile-toc-toggle');
    const sidebarToc = document.getElementById('sidebar-toc');
    const tocClose = document.getElementById('toc-close');
    const tocOverlay = document.getElementById('toc-overlay');

    if (mobileTocToggle && sidebarToc) {
        const toggleToc = () => {
            sidebarToc.classList.toggle('active');
            tocOverlay.classList.toggle('active');
            document.body.style.overflow = sidebarToc.classList.contains('active') ? 'hidden' : '';
        };

        mobileTocToggle.addEventListener('click', toggleToc);
        if (tocClose) tocClose.addEventListener('click', toggleToc);
        if (tocOverlay) tocOverlay.addEventListener('click', toggleToc);

        // Close TOC when a link is clicked
        const tocLinksMobile = sidebarToc.querySelectorAll('.toc-link');
        tocLinksMobile.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 992) {
                    toggleToc();
                }
            });
        });
    }

    // Chatbot Logic
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    if (chatbotToggle && chatWindow) {
        chatbotToggle.addEventListener('click', () => {
            chatWindow.classList.add('active');
            if (chatMessages.children.length <= 1) {
                setTimeout(showQuickReplies, 500);
            }
        });

        chatClose.addEventListener('click', () => {
            chatWindow.classList.remove('active');
        });

        const botKnowledge = [
            {
                id: 'circana',
                exactBoost: ['circana', 'iri', 'npd'],
                keywords: ['circana', 'iri', 'npd', 'pricing', 'marketresearch', 'consulting', 'cpg', 'retail', 'forecast', 'forecasting', 'advanced analytics', 'productmanagement', 'etl', 'etls', 'survey', 'surveys', 'focus group', 'consumer', 'current', 'dayjob'],
                response: "Yida is currently a Senior Data Science Manager II at Circana, one of the world's leading market research consulting firms (formed by the 2022 merger of IRI and the NPD Group). He leads a team of consultants, managers, and analysts overseeing pricing analytics products—from ETLs, testing, and debugging to executive presentations and Q&A for clients across tech, CPG, retail, media, and general merchandise.",
                suggestions: ["What is his leadership style?", "What are his core skills?", "Tell me about his startups"]
            },
            {
                id: 'skills',
                keywords: ['skills', 'skill', 'tools', 'tool', 'python', 'sql', 'tech', 'techstack', 'stack', 'tableau', 'powerbi', 'sas', 'coding', 'code', 'programming', 'developer', 'engineering', 'machinelearning', 'ml', 'big data', 'predictive', 'modeling', 'businessintelligence', 'bi', 'databricks', 'datascience', 'dataanalytics', 'dataviz', 'analytics', 'statistics', 'excel', 'etl', 'udemy', 'edx', 'datacamp', 'technical'],
                response: "Yida's technical toolkit centers on Python, SQL, SAS, Tableau, and Power BI, along with big data analytics, predictive modeling, forecasting, machine learning, and BI. He's also working on deploying ML models within Databricks and regularly picks up new skills through hands-on coding projects.",
                suggestions: ["Tell me about his work at Circana", "What did he build at UChicago?", "Tell me about HustleOn"]
            },
            {
                id: 'opp',
                exactBoost: ['opp', 'ontario provincial police'],
                keywords: ['police', 'opp', 'ontario', 'traffic', 'law enforcement', 'statistician', 'solicitor general', 'public safety', 'collisions', 'collision', 'fatalities', 'fatality', 'procurement', 'vendor', 'vendors', 'contracts', 'contract', 'municipal', 'municipalities', 'sop', 'sops', 'statcan', 'justice', 'government'],
                response: "At the Ontario Provincial Police (Business Management Bureau), Yida worked as a Statistician leading the traffic portfolio—analyzing roadway fatalities, injuries, and collisions, plus crime and resource projects. He also automated Excel reporting into Power BI dashboards, built standardized SOPs and training videos, managed the municipal contract costing model, and oversaw 50% of the unit's procurement operations.",
                suggestions: ["What did he do at UChicago?", "What are his biggest achievements?", "How is he as a leader?"]
            },
            {
                id: 'uchicago',
                exactBoost: ['uchicago', 'chicago', 'crimelab'],
                keywords: ['chicago', 'crimelab', 'mayor', 'mayors', 'cpd', 'policy', 'urban labs', 'nber', 'south side', 'crime', 'regional coordination'],
                response: "At the University of Chicago Crime & Education Labs, Yida was a Project Manager and Embedded Research Analyst consulting for the Chicago Police Department and the Mayor's Office. He co-developed the Violence Reduction Dashboard—the City of Chicago's first-ever public data dashboard—supported smart policing (SDSC, winner of the 2021 IJIS Thomas J. O'Reilly Innovation Award), and worked on CPD Consent Decree compliance.",
                suggestions: ["What are his biggest achievements?", "What did he do at OPP?", "Tell me about his work at Circana"]
            },
            {
                id: 'education',
                keywords: ['education', 'school', 'schools', 'degree', 'degrees', 'university', 'penn', 'toronto', 'criminology', 'sociology', 'upenn', 'academic', 'masters', 'ms', 'ba', 'honours', 'honors', 'graduated', 'graduate', 'study', 'studied', 'college', 'major', 'pennsylvania'],
                response: "Yida holds an MS in Criminology (policy focus) from the University of Pennsylvania (2016) and an Honours BA in Criminology & Sociology from the University of Toronto St. George (2015).",
                suggestions: ["What are his core skills?", "Tell me about his career", "How can I contact him?"]
            },
            {
                id: 'contact',
                keywords: ['contact', 'email', 'reach', 'message', 'linkedin', 'connect', 'talk', 'chat', 'collaborate', 'collab', 'coffee', 'network', 'networking', 'inbox', 'availability', 'available', 'opportunities', 'opportunity'],
                response: "The easiest way to reach Yida is through LinkedIn (linkedin.com/in/yidawang) or by email at yidaw93@hotmail.com. Whether it's about data science, leadership, or collaborating on a venture, feel free to send him a message!",
                suggestions: ["Where can I see his CV?", "Tell me about his startups", "Where is he based?"]
            },
            {
                id: 'resume',
                keywords: ['resume', 'cv', 'download', 'pdf', 'interactive', 'tableau resume', 'paperwork'],
                response: "You can explore Yida's interactive Tableau resume or download the PDF version directly from the 'CV' dropdown in the navigation bar at the top of the page.",
                suggestions: ["How can I contact him?", "Tell me about his career", "What are his core skills?"]
            },
            {
                id: 'crews',
                exactBoost: ['crews', 'getcrews'],
                keywords: ['crews', 'getcrews', 'sports', 'sport', 'fitness', 'recreational', 'leagues', 'league', 'gyms', 'gym', 'sponsorships', 'pro accounts', 'grassroots', 'stripe', 'gtm', 'roadmap', 'partnerships', 'matching', 'players', 'teams'],
                response: "Crews App (getcrews.app) is a fitness and sports management app for discovering nearby players, joining teams, and finding local events. Yida is Co-Founder & COO—responsible for turning the vision into a scalable, functioning business by running day-to-day operations, driving growth, and shaping product strategy (while the CEO leads technical development and corporate direction).\n\nHis 4 main pillars at Crews:\n• Product & Strategy: Owns the product roadmap, defines core features (matching, profiles, Stripe payments), and directs technical contributors on what to build.\n• Growth & Marketing: Leads go-to-market strategy, user acquisition, and the initial grassroots launch in the GTA.\n• Operations & Finance: Oversees day-to-day workflows, early-stage HR (contractors/staff), and financial operations (billing, payments, income).\n• Partnerships & Monetization: Secures strategic partnerships with leagues, gyms, and influencers, and builds revenue streams like Pro accounts and sponsorships.",
                suggestions: ["Tell me about HustleOn", "How is he as a leader?", "How can I contact him?"]
            },
            {
                id: 'hustleon',
                exactBoost: ['hustleon'],
                keywords: ['hustleon', 'hustlers', 'hustler', 'local services', 'contractors', 'contractor', 'cto', 'hands-on coding', 'platform development', 'system integrations', 'automation', 'scalability', 'monetization', 'pricing', 'ratings', 'reviews'],
                response: "HustleOn (hustleon.ca) is a local services platform connecting everyday customers with ID-verified independent contractors and small businesses (\"Hustlers\"). Yida is Co-Founder & CTO/COO—serving as both the technical and operational engine responsible for building, maintaining, and scaling the platform's technology while driving business operations and monetization.\n\nHis key responsibilities at HustleOn:\n• Technology & Development: Leads technology strategy, hands-on coding, website/platform development, system integrations, and external dev resources.\n• Product & Operations: Oversees day-to-day operations, process improvements, data analytics, and core business and monetization models.\n• Growth & Scalability: Builds automation into the business, scales the platform technically as the user base grows, and drives operational efficiency to support marketing.",
                suggestions: ["Tell me about Crews", "How is he as a leader?", "What are his core skills?"]
            },
            {
                id: 'startups',
                keywords: ['entrepreneur', 'entrepreneurship', 'startup', 'startups', 'b2c', 'collaborate', 'partner', 'founder', 'cofounder', 'coo', 'ventures', 'venture', 'sideproject', 'sidehustle', 'company', 'companies', 'business', 'businesses', 'founded', 'founding'],
                response: "Outside of his day job at Circana, Yida co-founded two B2C startups:\n• Crews App (getcrews.app) — Co-Founder & COO: Runs product strategy & roadmap, go-to-market growth, day-to-day operations & finance, and partnerships & monetization.\n• HustleOn (hustleon.ca) — Co-Founder & CTO/COO: Serves as the technical and operational engine, leading hands-on coding and platform architecture alongside operations, analytics, automation, and monetization.\n\nAsk me specifically about Crews or HustleOn to hear more about his role at either one!",
                suggestions: ["Tell me about Crews", "Tell me about HustleOn", "How is he as a leader?"]
            },
            {
                id: 'experience',
                keywords: ['experience', 'work', 'worked', 'working', 'job', 'jobs', 'career', 'background', 'history', 'professional', 'roles', 'role', 'positions', 'position', 'tenure', 'bio', 'summary', 'overview', 'current', 'previous'],
                response: "Yida's career spans corporate data science, public safety, and startups:\n• Circana (Current): Senior Data Science Manager II leading consultants, managers, and analysts on pricing analytics products.\n• Crews App & HustleOn: Co-Founder & COO at Crews App (getcrews.app) and Co-Founder & CTO/COO at HustleOn (hustleon.ca).\n• Ontario Provincial Police: Statistician leading the traffic portfolio, Power BI automation, and contract costing/procurement.\n• UChicago Crime Lab: Project Manager & Embedded Research Analyst for CPD and the Chicago Mayor's Office.\n\nAsk me about any of these roles for more details!",
                suggestions: ["How is he as a leader?", "Tell me about his startups", "What are his core skills?"]
            },
            {
                id: 'leadership',
                keywords: ['leader', 'leaders', 'lead', 'leads', 'leading', 'leadership', 'manage', 'manager', 'managers', 'managing', 'management', 'boss', 'executive', 'mentor', 'mentoring', 'mentorship', 'supervise', 'supervision', 'director', 'coach', 'coaching', 'culture', 'team', 'teams', 'style'],
                response: "Yida is a hands-on, data-driven leader who has led teams and complex initiatives across corporate, public-sector, and startup environments:\n\n• Circana (Senior Data Science Manager II): Leads a team of consultants, managers, and analysts—overseeing pricing analytics products, QA/testing, training materials, and executive presentations & Q&A, while still staying hands-on with code and ML.\n• Crews App (Co-Founder & COO): Translates the company vision into a functioning business—owning the product roadmap, directing technical contributors, managing early-stage HR (contractors/staff), operations & finance, GTM growth, and partnerships.\n• HustleOn (Co-Founder & CTO/COO): Acts as the technical and operational engine—leading tech strategy, hands-on coding, external dev resources, day-to-day operations, analytics, automation, and monetization.\n• Ontario Provincial Police: Led the traffic analytics portfolio, spearheaded the automation of Excel reports into Power BI dashboards with standardized SOPs and training, managed the municipal contract costing model, and oversaw 50% of the unit's procurement operations.\n• UChicago Crime Lab: Led South Side data efforts for the Mayor's Office Regional Coordination Meeting (aligning CPD, UChicago Medicine, the State's Attorney's Office, and nonprofits), briefed CPD District Commanders and senior staff, and ran stakeholder training for the Violence Reduction Dashboard.",
                suggestions: ["Tell me about his startups", "What are his biggest achievements?", "Tell me about his work at Circana"]
            },
            {
                id: 'product_ops',
                keywords: ['productmanagement', 'productstrategy', 'projectmanagement', 'bizops', 'operations', 'strategy', 'roadmap', 'gtm', 'marketing', 'finance', 'monetization', 'partnerships', 'procurement', 'qa', 'quality'],
                response: "Product, strategy, and business operations are core strengths across Yida's career:\n• At Circana, he manages analytics products end-to-end—testing new features and ETLs, ensuring QA, and owning client deliverables.\n• At Crews App (COO), he owns the product roadmap, GTM launch, finance/HR workflows, and partnerships & monetization.\n• At HustleOn (CTO/COO), he drives process improvements, analytics, automation, and monetization strategy.\n• At OPP, he built standardized SOPs, managed municipal contract financial models, and oversaw 50% of unit procurement.",
                suggestions: ["How is he as a leader?", "Tell me about Crews", "Tell me about HustleOn"]
            },
            {
                id: 'achievements',
                keywords: ['achievements', 'achievement', 'awards', 'award', 'accomplishments', 'accomplishment', 'highlights', 'highlight', 'impact', 'proud', 'recognition', 'media', 'press', 'news', 'ijis'],
                response: "A few standout highlights from Yida's work:\n• Co-developed the Violence Reduction Dashboard—the City of Chicago's first-ever public data dashboard (featured by CBS, FOX, MSN, and more).\n• Worked on UChicago's SDSC smart policing project, which won the 2021 IJIS Thomas J. O'Reilly Innovation Award.\n• Presented smart policing dashboards at the 2018 Crimefighters Conference to 25+ law enforcement agencies.\n• Automated OPP's legacy Excel reporting into Power BI dashboards and oversaw 50% of unit procurement.\n• Leads data science teams at Circana while co-founding Crews App and HustleOn.",
                suggestions: ["What did he do at UChicago?", "How is he as a leader?", "Tell me about his startups"]
            },
            {
                id: 'softskills',
                keywords: ['softskills', 'communication', 'communicate', 'present', 'presentation', 'presentations', 'writing', 'stakeholder', 'stakeholders', 'briefing', 'briefings', 'negotiation', 'change management', 'speaking', 'training', 'trainings'],
                response: "Beyond technical depth, Yida excels at bridging data and decision-makers. He has delivered briefings to Chicago Police District Commanders and senior leadership, presented at major conferences like Crimefighters and Tableau Conference, trained public-agency teams, and leads executive-level presentations and Q&A at Circana.",
                suggestions: ["How is he as a leader?", "What are his biggest achievements?", "Tell me about his career"]
            },
            {
                id: 'hire',
                keywords: ['hire', 'hiring', 'recruit', 'recruitment', 'candidate', 'fit', 'best', 'strengths', 'strength', 'unique', 'stand out', 'value', 'worth', 'why'],
                response: "Yida combines hands-on technical fluency (Python, SQL, SAS, Tableau, Power BI, ML) with real executive and operational leadership. He's managed analytics teams at a global market research firm (Circana), built Chicago's first public crime dashboard, automated reporting for a provincial police force, and co-founded two consumer startups (Crews App and HustleOn)—giving him a rare mix of data rigor, product sense, and execution.",
                suggestions: ["How can I contact him?", "Where can I see his CV?", "How is he as a leader?"]
            },
            {
                id: 'location',
                keywords: ['location', 'located', 'city', 'toronto', 'gta', 'canada', 'live', 'lives', 'based', 'remote', 'relocate', 'timezone', 'where'],
                response: "Yida's background is centered in Ontario, Canada—he studied at the University of Toronto, worked with the Ontario Provincial Police, and his startup Crews App is launching in the Greater Toronto Area. He has also worked in Chicago (UChicago Crime Lab) and studied in Philadelphia (UPenn). For his current location, remote work, or relocation questions, it's best to reach out on LinkedIn or at yidaw93@hotmail.com.",
                suggestions: ["How can I contact him?", "Tell me about his career", "Tell me about Crews"]
            },
            {
                id: 'hobbies',
                keywords: ['hobbies', 'hobby', 'fun', 'interests', 'interest', 'freetime', 'personality', 'outside', 'learning', 'courses', 'sports'],
                response: "Yida genuinely loves tackling new challenges—whether that's building consumer startups like Crews App (sports & fitness) and HustleOn or diving into new tech. He's also an unapologetic lifelong learner who admits on his site to enrolling in way more Udemy, edX, and DataCamp courses than he can realistically finish!",
                suggestions: ["Tell me about Crews", "Tell me about HustleOn", "What are his core skills?"]
            },
            {
                id: 'languages',
                keywords: ['spokenlanguages', 'language', 'languages', 'bilingual', 'chinese', 'mandarin', 'english', 'speak', 'speaks'],
                response: "Yida is bilingual in English and Chinese (you can even toggle this entire website to 中文 using the globe button in the top navigation bar!). On the technical side, he also speaks Python, SQL, and SAS.",
                suggestions: ["What are his core skills?", "Tell me about his career", "How can I contact him?"]
            },
            {
                id: 'bot_identity',
                keywords: ['botidentity', 'robot', 'chatgpt', 'gpt', 'llm', 'human', 'real', 'secretary', 'yourself'],
                response: "I'm Yida's built-in AI Secretary! I run right here on his portfolio to help visitors quickly explore his work at Circana, OPP, and UChicago Crime Lab, his technical skills, his leadership style, and his startups (Crews App and HustleOn).",
                suggestions: ["What can I ask you?", "Tell me about his career", "Tell me about his startups"]
            },
            {
                id: 'help',
                keywords: ['help', 'menu', 'topics', 'options', 'examples', 'commands'],
                response: "You can ask me almost anything about Yida! Popular topics include:\n• Work experience (Circana, OPP, UChicago Crime Lab)\n• Startups & founder roles (Crews App & HustleOn)\n• Leadership style & management\n• Technical skills (Python, SQL, Tableau, Power BI, ML)\n• Education, achievements, CV/resume, or how to contact him.",
                suggestions: ["How is he as a leader?", "Tell me about his startups", "What are his core skills?", "How can I contact him?"]
            },
            {
                id: 'industries',
                exactBoost: ['industry', 'industries', 'sectors', 'verticals'],
                keywords: ['industry', 'industries', 'domain', 'domains', 'sector', 'sectors', 'vertical', 'verticals', 'merchandise', 'marketplace', 'marketplaces', 'clients', 'client', 'public sector', 'private sector'],
                response: "Yida has worked across a wide range of sectors:\n• Market research & consulting (Circana): clients in technology, CPG, retail, media, and general merchandise.\n• Public safety & criminal justice: the Ontario Provincial Police, the Chicago Police Department, and the Chicago Mayor's Office (via the UChicago Crime Lab).\n• Consumer tech marketplaces: sports & fitness (Crews App) and local services (HustleOn).",
                suggestions: ["Tell me about his work at Circana", "What did he do at UChicago?", "Tell me about his startups"]
            },
            {
                id: 'conferences',
                keywords: ['conference', 'conferences', 'crimefighters', 'iacp', 'symposium', 'event', 'events', 'presented', 'presenting', 'speaker', 'asc'],
                response: "Yida has attended several law enforcement and analytics conferences:\n• Tableau Conference (2019)\n• International Association of Chiefs of Police (IACP) Conference (2019)\n• Crimefighters Conference (2018): his team presented Tableau dashboards and new smart policing approaches to an audience from 25+ law enforcement agencies\n• American Society of Criminology Annual Meeting (2015)",
                suggestions: ["What are his biggest achievements?", "What is SDSC?", "How are his communication skills?"]
            },
            {
                id: 'sdsc',
                exactBoost: ['sdsc', 'atc'],
                keywords: ['sdsc', 'atc', 'smart policing', 'policing', 'district', 'districts', 'commanders', 'commander', 'area south', 'detectives', 'rand', 'evaluation', 'deputy chief'],
                response: "SDSC (Strategic Decision Support Center) is a collaborative smart policing initiative within the Chicago Police Department's Bureau of Operations, run with the UChicago Crime Lab. Yida:\n• Ran crime and resource analyses for three CPD districts and gave data-driven recommendations to District Commanders\n• Served as analyst for the Area South Deputy Chief and as the ATC (Area Technology Center) analyst for Area South Detectives\n\nSDSC received the 2021 IJIS Thomas J. O'Reilly Innovation Award and was independently evaluated by the RAND Corporation.",
                suggestions: ["What is the Violence Reduction Dashboard?", "What did he do for the Consent Decree?", "What are his biggest achievements?"]
            },
            {
                id: 'vrd',
                exactBoost: ['violencereduction'],
                keywords: ['violencereduction', 'dashboard', 'dashboards', 'shootings', 'shooting', 'homicides', 'tableau prep', 'data portal'],
                response: "The Violence Reduction Dashboard is the first-ever public data dashboard launched by the City of Chicago. Yida co-developed it while at the UChicago Crime Lab:\n• It replaced a manually compiled bi-weekly report tracking fatal shootings, non-fatal shootings, and non-shooting homicides\n• Built in Tableau and Tableau Prep, it went live on the city's website on May 27, 2021, after six months of development\n• Yida also produced monthly updates and troubleshooting newsletters, designed the cover page and base map, and led trainings for public agencies and outreach organizations\n\nIt was covered by CBS, FOX, MSN, Smart Cities World, and The Chicago Defender.",
                suggestions: ["What is SDSC?", "What did he do at UChicago?", "What are his biggest achievements?"]
            },
            {
                id: 'consent_decree',
                exactBoost: ['consentdecree'],
                keywords: ['consentdecree', 'reform', 'police reform', 'patrol', 'furlough', 'furloughs', 'absences', 'compliance', 'community relations'],
                response: "At CPD Headquarters, Yida worked on several projects under the Chicago Police Consent Decree, focused on:\n• Strengthening community-police relations\n• Improving resource and patrol efficiency\n• Analyzing personnel data (especially absence and furlough trends) to support informed policy decisions",
                suggestions: ["What is SDSC?", "What did he do at UChicago?", "What did he do at OPP?"]
            },
            {
                id: 'links',
                keywords: ['github', 'git', 'repo', 'repos', 'repository', 'repositories', 'tableaupublic', 'vizzes', 'portfolio', 'socials', 'social', 'links', 'link', 'profiles', 'online'],
                response: "Here's where to find Yida online:\n• LinkedIn: linkedin.com/in/yidawang\n• GitHub: github.com/yidaw123\n• Tableau Public: public.tableau.com/app/profile/yida.wang24\n• Interactive Tableau resume and PDF CV: under the 'CV' menu at the top of the page",
                suggestions: ["How can I contact him?", "What are his core skills?", "Tell me about his startups"]
            },
            {
                id: 'website',
                exactBoost: ['thiswebsite'],
                keywords: ['thiswebsite', 'website', 'webpage'],
                response: "This bilingual portfolio (English & 中文) is Yida's personal site. It covers his background, a detailed Experience page, his startups, an interactive Tableau resume, and me, his AI Secretary. You can switch languages anytime using the globe icon in the top navigation bar.",
                suggestions: ["What can I ask you?", "Where can I see his CV?", "Tell me about his career"]
            },
            {
                id: 'years',
                exactBoost: ['yearsexp'],
                keywords: ['yearsexp', 'seniority', 'senior'],
                response: `Since finishing his MS at the University of Pennsylvania in 2016, Yida has built roughly ${new Date().getFullYear() - 2016} years of experience—spanning the UChicago Crime Lab, the Ontario Provincial Police, and Circana (where he's now a Senior Data Science Manager II), plus co-founding Crews App and HustleOn.`,
                suggestions: ["Tell me about his career", "How is he as a leader?", "Tell me about his startups"]
            },
            {
                id: 'weakness',
                keywords: ['weakness', 'weaknesses', 'flaw', 'flaws', 'downside', 'downsides', 'struggle', 'struggles', 'improve', 'improving'],
                response: "By his own admission, Yida's biggest 'weakness' is enthusiasm: he loves learning so much that he signs up for way more Udemy, edX, and DataCamp courses than he can realistically finish. He's also actively leveling up his Python skills and learning to deploy ML models in Databricks.",
                suggestions: ["What are his core skills?", "Why should I hire him?", "How is he as a leader?"]
            },
            {
                id: 'personal',
                exactBoost: ['personalinfo'],
                keywords: ['personalinfo', 'age', 'married', 'wife', 'girlfriend', 'boyfriend', 'kids', 'children', 'religion', 'religious', 'politics', 'political', 'birthday', 'dating'],
                response: "I keep things professional, so I don't share personal details like age, salary, family, or phone number. If you'd like to talk with Yida directly, the best way is LinkedIn (linkedin.com/in/yidawang) or email (yidaw93@hotmail.com).",
                suggestions: ["How can I contact him?", "Tell me about his career", "What does he do for fun?"]
            },
            {
                id: 'joke',
                keywords: ['joke', 'jokes', 'funny', 'laugh', 'pun', 'puns'],
                response: "Why did the data scientist bring a ladder to work? To reach the high-level insights. Yida's real talents are SQL and dashboards rather than stand-up comedy, so want to hear about his work instead?",
                suggestions: ["Tell me about his startups", "What are his biggest achievements?", "What are his core skills?"]
            },
            {
                id: 'frustration',
                lowPriority: true,
                keywords: ['useless', 'stupid', 'dumb', 'sucks', 'trash', 'annoying', 'broken', 'wtf', 'confusing', 'wrong'],
                response: "Sorry about that! I'm a lightweight assistant that only knows what's on Yida's site, so I can miss some phrasing. Try one of the options below, or ask about his experience, leadership, startups, skills, or how to contact him.",
                suggestions: ["What can I ask you?", "Tell me about his career", "How can I contact him?"]
            },
            {
                id: 'hello',
                lowPriority: true,
                keywords: ['greeting', 'hello', 'hey', 'heyy', 'greetings', 'howdy', 'morning', 'afternoon', 'evening'],
                response: "Hey there! I'm Yida's AI Secretary. Ask me anything about his work at Circana, OPP, or UChicago, his leadership style, his technical skills, or his startups (Crews App & HustleOn)!",
                suggestions: ["How is he as a leader?", "Tell me about his startups", "What are his core skills?", "How can I contact him?"]
            },
            {
                id: 'thanks',
                lowPriority: true,
                keywords: ['thanks', 'thank', 'appreciated', 'appreciate', 'awesome', 'cool', 'nice', 'great', 'helpful', 'cheers'],
                response: "You're very welcome! Let me know if you'd like to hear more about Yida's experience, startups, or how to get in touch with him.",
                suggestions: ["Tell me about his startups", "How can I contact him?", "Where can I see his CV?"]
            },
            {
                id: 'bye',
                lowPriority: true,
                keywords: ['bye', 'goodbye', 'later', 'peace', 'take care'],
                response: "Thanks for stopping by! If you'd like to connect with Yida later, you can always find him on LinkedIn (linkedin.com/in/yidawang) or at yidaw93@hotmail.com.",
                suggestions: ["How can I contact him?"]
            }
        ];

        const quickReplies = [
            "How is he as a leader?",
            "Tell me about his startups",
            "What are his core skills?",
            "Tell me about his work at Circana",
            "How can I contact him?"
        ];

        const addMessage = (text, isUser = false) => {
            // Remove quick replies if they exist
            const qrContainer = document.querySelector('.quick-replies');
            if (qrContainer) qrContainer.remove();

            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
            msgDiv.textContent = text;
            chatMessages.appendChild(msgDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        const showQuickReplies = (repliesToShow = quickReplies) => {
            if (document.querySelector('.quick-replies')) return;
            const qrDiv = document.createElement('div');
            qrDiv.className = 'quick-replies';
            qrDiv.style.display = 'flex';
            qrDiv.style.flexWrap = 'wrap';
            qrDiv.style.gap = '5px';
            qrDiv.style.marginTop = '10px';
            qrDiv.style.marginBottom = '10px';
            
            repliesToShow.forEach(reply => {
                const btn = document.createElement('button');
                btn.textContent = reply;
                btn.className = 'quick-reply-btn';
                btn.style.padding = '6px 12px';
                btn.style.fontSize = '0.8rem';
                btn.style.borderRadius = '15px';
                btn.style.border = '1px solid var(--accent-color)';
                btn.style.background = 'transparent';
                btn.style.color = 'var(--text-primary)';
                btn.style.cursor = 'pointer';
                btn.style.transition = 'all 0.2s';
                
                btn.addEventListener('mouseover', () => {
                    btn.style.background = 'var(--accent-color)';
                    btn.style.color = 'white';
                });
                btn.addEventListener('mouseout', () => {
                    btn.style.background = 'transparent';
                    btn.style.color = 'var(--text-primary)';
                });
                
                btn.addEventListener('click', () => {
                    chatInput.value = reply;
                    handleUserMessage();
                });
                qrDiv.appendChild(btn);
            });
            chatMessages.appendChild(qrDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        const showTypingIndicator = () => {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'message bot-message typing-indicator-container';
            typingDiv.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
            typingDiv.id = 'typing-indicator';
            chatMessages.appendChild(typingDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        const removeTypingIndicator = () => {
            const indicator = document.getElementById('typing-indicator');
            if (indicator) indicator.remove();
        };

        const topicById = (id) => botKnowledge.find(item => item.id === id);
        let lastTopicId = null;
        let lastWasMore = false;

        // Short summaries (used when a question covers two topics) and deeper follow-up details ("tell me more")
        const topicDetails = {
            circana: {
                brief: "• Circana: Senior Data Science Manager II leading a team of consultants, managers, and analysts on pricing analytics products.",
                more: "Beyond people leadership, Yida stays hands-on at Circana: he regularly codes in SQL, SAS, and Python to explore data and build models, and he's learning to deploy ML models in Databricks. His market research expertise spans tech, CPG, retail, media, and general merchandise, using quantitative methods (big data analytics, predictive modeling, forecasting) and qualitative ones (surveys, focus groups, consumer behavior analysis)."
            },
            skills: {
                brief: "• Skills: Python, SQL, SAS, Tableau, and Power BI, plus predictive modeling, forecasting, ML, and BI.",
                more: "Some concrete examples: he co-built the City of Chicago's Violence Reduction Dashboard in Tableau and Tableau Prep, automated OPP's Excel reporting into Power BI, uses SQL, SAS, and Python day-to-day at Circana, and leads hands-on coding and platform development as CTO/COO of HustleOn. His interactive resume (in the CV menu) is also a Tableau viz."
            },
            opp: {
                brief: "• Ontario Provincial Police: Statistician leading the traffic portfolio, Power BI automation, contract costing, and 50% of unit procurement.",
                more: "A few more details: his unit contributed to many crime and justice reports published through Statistics Canada; he worked with vendors (including SAS) to choose product packages, draft business cases, and manage contracts; and the costing model he managed determined the cost of OPP contracts for smaller municipalities and townships."
            },
            uchicago: {
                brief: "• UChicago Crime Lab: Project Manager & Embedded Research Analyst for CPD and the Mayor's Office; co-developed Chicago's first public data dashboard.",
                more: "More detail: he started by running crime and resource analyses for three CPD districts and advising District Commanders, then became the analyst for the Area South Deputy Chief and the ATC analyst for Area South Detectives. Later, at CPD Headquarters, he worked on traffic, personnel management, and Consent Decree projects, and he led South Side data efforts for the Mayor's Office Regional Coordination Meeting."
            },
            education: {
                brief: "• Education: MS in Criminology (UPenn, 2016) and Honours BA in Criminology & Sociology (U of T, 2015).",
                more: "His policy-focused criminology background led directly into public safety analytics at the UChicago Crime Lab, CPD, and the Ontario Provincial Police, before he moved into market research and data science at Circana."
            },
            contact: {
                brief: "• Contact: LinkedIn (linkedin.com/in/yidawang) or yidaw93@hotmail.com.",
                more: "You can also browse his work on GitHub (github.com/yidaw123) and Tableau Public (public.tableau.com/app/profile/yida.wang24)."
            },
            resume: {
                brief: "• CV: interactive Tableau resume or PDF under the 'CV' menu.",
                more: "The interactive version is built in Tableau, fitting for someone who's built public dashboards for the City of Chicago."
            },
            crews: {
                brief: "• Crews App: Co-Founder & COO, owning product strategy, growth, operations & finance, and partnerships.",
                more: "On the product side, Crews lets you customize your search criteria to discover nearby players, join existing teams, and find local events, with a built-in social component to stay connected between games. For casual organizers and professional leagues, it offers team and league management tools plus secure, seamless payments powered by Stripe."
            },
            hustleon: {
                brief: "• HustleOn: Co-Founder & CTO/COO, leading technology strategy, hands-on development, operations, and monetization.",
                more: "On the product side, providers on HustleOn pay no upfront fees or pay-per-lead costs (the platform only earns when a job gets done), and customers can compare Hustlers' pricing, ratings, reviews, and qualifications upfront to find the right fit."
            },
            startups: {
                brief: "• Startups: co-founded Crews App (COO) and HustleOn (CTO/COO).",
                more: "Both are B2C marketplaces: Crews connects players, teams, and organizers in sports & fitness, while HustleOn connects customers with verified local service providers. At Crews, Yida runs the business and operations side (COO); at HustleOn, he's both the technical lead and the operator (CTO/COO)."
            },
            experience: {
                brief: "• Career: Circana (current), Crews App & HustleOn (co-founder), Ontario Provincial Police, and UChicago Crime Lab.",
                more: "Along the way he's attended the Tableau Conference (2019), the IACP Conference (2019), Crimefighters 2018 (where his team presented), and the American Society of Criminology Annual Meeting (2015)."
            },
            leadership: {
                brief: "• Leadership: leads analytics teams at Circana and runs operations and technology as a startup co-founder, while staying hands-on.",
                more: "The common thread across his roles: he pairs people leadership with staying hands-on in the data and code, and he genuinely enjoys taking on new challenges."
            },
            product_ops: {
                brief: "• Product & Ops: owns roadmaps, QA, GTM, finance/HR workflows, SOPs, and procurement across his roles."
            },
            achievements: {
                brief: "• Highlights: Chicago's first public data dashboard, an award-winning smart policing project (SDSC), and two startups.",
                more: "The VR Dashboard went live on the city's website on May 27, 2021, after six months of development, and SDSC was independently evaluated by the RAND Corporation."
            },
            softskills: {
                brief: "• Communication: briefings for CPD leadership, conference presentations, trainings, and executive Q&A.",
                more: "At Crimefighters 2018, his team presented to 25+ law enforcement agencies and a judging panel that included the former Chief of Technical Services for CPD and the former Deputy Chief of Detectives for the LAPD."
            },
            hire: {
                brief: "• Why Yida: technical fluency + executive leadership + startup execution."
            },
            location: {
                brief: "• Location: background centered in Ontario, Canada (Toronto area)."
            },
            hobbies: {
                brief: "• Interests: new challenges, building startups, and (too many) online courses."
            },
            languages: {
                brief: "• Languages: English and Chinese, plus Python, SQL, and SAS."
            },
            industries: {
                brief: "• Industries: market research (tech, CPG, retail, media), public safety, and consumer marketplaces."
            },
            conferences: {
                brief: "• Conferences: Tableau Conference & IACP (2019), Crimefighters (2018, presented), and ASC (2015)."
            },
            sdsc: {
                brief: "• SDSC: CPD smart policing initiative; Yida analyzed three districts and supported Area South leadership and detectives."
            },
            vrd: {
                brief: "• Violence Reduction Dashboard: co-developed Chicago's first public data dashboard (launched May 2021)."
            },
            consent_decree: {
                brief: "• Consent Decree: community-police relations, patrol efficiency, and personnel analytics at CPD HQ."
            },
            links: {
                brief: "• Links: LinkedIn, GitHub (yidaw123), and Tableau Public."
            },
            years: {
                brief: `• Experience: roughly ${new Date().getFullYear() - 2016} years since finishing his MS in 2016.`
            },
            weakness: {
                brief: "• Growth areas: by his own admission, he signs up for more online courses than he can finish."
            }
        };

        const knownToolNames = {
            python: 'Python', sql: 'SQL', sas: 'SAS', tableau: 'Tableau',
            powerbi: 'Power BI', excel: 'Excel', databricks: 'Databricks'
        };
        const knownTools = {
            python: "Python: used for data exploration, modeling, and ML. He's currently sharpening his Python skills and learning to deploy ML models in Databricks.",
            sql: "SQL: part of his day-to-day toolkit at Circana for exploring data and building analytics.",
            sas: "SAS: used day-to-day at Circana (and at OPP he worked with SAS as a vendor on product packages and contracts).",
            tableau: "Tableau: he co-built the City of Chicago's Violence Reduction Dashboard in Tableau and Tableau Prep, and his interactive resume is a Tableau viz.",
            powerbi: "Power BI: at the Ontario Provincial Police, he automated legacy Excel reports into Power BI dashboards.",
            excel: "Excel: he modernized OPP's Excel-based reporting by automating it into Power BI.",
            databricks: "Databricks: he's currently learning to deploy ML models within Databricks."
        };
        const unlistedTools = {
            java: 'Java', javascript: 'JavaScript', typescript: 'TypeScript', react: 'React',
            aws: 'AWS', azure: 'Azure', gcp: 'Google Cloud', spark: 'Spark', pyspark: 'PySpark',
            hadoop: 'Hadoop', snowflake: 'Snowflake', looker: 'Looker', docker: 'Docker',
            kubernetes: 'Kubernetes', stata: 'Stata', spss: 'SPSS', matlab: 'MATLAB', dbt: 'dbt',
            airflow: 'Airflow', qlik: 'Qlik', alteryx: 'Alteryx', rstudio: 'R', tensorflow: 'TensorFlow',
            pytorch: 'PyTorch', golang: 'Go', rust: 'Rust'
        };
        const genericSkillWords = new Set(['techstack', 'stack', 'skills', 'skill', 'tools', 'tool', 'toolkit', 'technical']);
        const orgTopics = new Set(['circana', 'opp', 'uchicago', 'crews', 'hustleon', 'sdsc', 'vrd', 'consent_decree']);
        const followUpPattern = /^(more|tell me more|more details?|more info|go on|elaborate|what else|anything else|continue|keep going|expand|details|say more|go deeper|like what|such as|for example|examples?|how so|really|and then|then what)\b|\b(tell me more|more about (that|this|it)|elaborate|go deeper|dig deeper|expand on (that|this|it)|what else|anything else|more details?)\b/;
        const pronounPattern = /\b(there|that|it|they|this one)\b/;

        const listJoin = (items) => items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

        const stopwords = new Set([
            'what', 'when', 'which', 'there', 'their', 'about', 'would', 'could', 'should',
            'does', 'have', 'with', 'from', 'this', 'that', 'they', 'them', 'some', 'more',
            'very', 'just', 'like', 'know', 'tell', 'good', 'yida', 'wang', 'into', 'over',
            'also', 'been', 'were', 'will', 'your', 'much', 'many', 'such', 'than', 'then',
            'only', 'make', 'made', 'give', 'take', 'want', 'need', 'here', 'well', 'really',
            'actually', 'please', 'doesnt', 'didnt', 'cant', 'dont', 'isnt', 'arent', 'whats',
            'thats', 'anything', 'something', 'everything', 'someone', 'being', 'going'
        ]);

        const phraseAliases = [
            [/\bhow\s+many\s+years\b|\bhow\s+long\s+has\s+he\s+been\s+(working|in\s+the\s+industry)\b|\bhow\s+(experienced|senior)\s+is\s+he\b/g, 'yearsexp'],
            [/\bhow\s+old\b/g, 'personalinfo'],
            [/\b(how\s+much\s+(does\s+he|do\s+you)\s+(make|earn)|net\s*worth|salary|compensation)\b/g, 'personalinfo'],
            [/\bphone\s*(number|num)?\b|\bhome\s+address\b|\bdate\s+of\s+birth\b/g, 'personalinfo'],
            [/\b(bad\s+at|not\s+good\s+at|worst\s+(trait|quality|habit)|areas?\s+(of|for)\s+improvement)\b/g, 'weakness'],
            [/\b(is\s+he\s+(available|looking|open)|open\s+to\s+(new\s+)?(roles|opportunities|offers))\b/g, 'contact availability'],
            [/\b(what\s+is\s+he\s+like|what\s+kind\s+of\s+person)\b/g, 'personality'],
            [/\btableau\s+public\b/g, 'tableaupublic'],
            [/\btableau\s+conference\b/g, 'conference'],
            [/\b(this|the|your|his)\s+(site|website|portfolio|webpage|page)\b/g, 'thiswebsite'],
            [/\bvr\s*dash(board)?s?\b/g, 'violencereduction'],
            [/\bstrategic\s+decision\s+support(\s+cent(er|re))?\b/g, 'sdsc'],
            [/\barea\s+technology\s+cent(er|re)\b/g, 'atc'],
            [/\bwhat\s+does\s+he\s+do\s+(for\s+fun|in\s+his\s+free\s+time)\b/g, 'hobbies'],
            [/\bwhat\s+does\s+he\s+do\b/g, 'experience role'],
            [/\bwhat\s+is\s+he\s+up\s+to\b/g, 'experience current'],
            [/\bwhat\s+is\s+he\s+working\s+on\b/g, 'experience current startups'],
            [/\bhow\s+good\s+is\s+he\b/g, 'hire strengths'],
            [/\bis\s+he\s+(good|legit|cracked|goated|skilled|qualified)\b/g, 'hire strengths'],
            [/\b(should\s+i\s+hire|why\s+hire|worth\s+hiring)\b/g, 'hire strengths'],
            [/\b(hit\s+him\s+up|reach\s+out|get\s+in\s+touch|coffee\s+chat|grab\s+coffee|open\s+to\s+work|looking\s+for\s+(work|a\s+job)|slide\s+into)\b/g, 'contact'],
            [/\b(where\s+is\s+he|where\s+does\s+he\s+live|based\s+out\s+of|based\s+in|what\s+city|time\s*zone)\b/g, 'location'],
            [/\b(who\s+is\s+this|what\s+are\s+you|who\s+are\s+you|are\s+you\s+(an?\s+)?(ai|real|bot|chatgpt|human))\b/g, 'botidentity'],
            [/\b(how\s+are\s+you|how\s+is\s+it\s+going|how\s+you\s+doing|what\s+is\s+up|whats\s+up)\b/g, 'greeting'],
            [/\b(who\s+is\s+(yida|he)|about\s+(yida|him)|tell\s+me\s+about\s+yida)\b/g, 'experience bio'],
            [/\b(what\s+can\s+you|what\s+can\s+i\s+ask|how\s+do\s+you\s+work)\b/g, 'help'],
            [/\b(thank\s+you|appreciate\s+it)\b/g, 'thanks'],
            [/\b(see\s+you|catch\s+you|take\s+care|have\s+a\s+good)\b/g, 'bye'],
            [/\b(languages?\s+does\s+he\s+speak|speak\s+(chinese|mandarin|english))\b/g, 'spokenlanguages'],
            [/\b(free\s+time|for\s+fun)\b/g, 'hobbies'],
            [/\boutside\s+of\s+work\b/g, 'hobbies startups'],
            [/\bon\s+the\s+side\b/g, 'startups'],
            [/\bu\s+of\s+t\b/g, 'toronto university'],
            [/\bpower\s*bi\b/g, 'powerbi'],
            [/\bmachine\s*learning\b/g, 'machinelearning'],
            [/\bdata\s*(science|scientist)\b/g, 'datascience'],
            [/\bdata\s*analytics\b/g, 'dataanalytics'],
            [/\bdata\s*(viz|visualization|visualizations)\b/g, 'dataviz'],
            [/\bgo\s*to\s*market\b/g, 'gtm'],
            [/\bproduct\s*(management|manager)\b/g, 'productmanagement'],
            [/\bproduct\s*strategy\b/g, 'productstrategy'],
            [/\bproject\s*(management|manager)\b/g, 'projectmanagement'],
            [/\bbusiness\s*operations\b/g, 'bizops'],
            [/\bbusiness\s*intelligence\b/g, 'businessintelligence'],
            [/\bmarket\s*research\b/g, 'marketresearch'],
            [/\bcrime\s*lab\b/g, 'crimelab'],
            [/\bconsent\s*decree\b/g, 'consentdecree'],
            [/\bviolence\s*reduction(\s*dashboard)?\b/g, 'violencereduction'],
            [/\bside\s*hustles?\b/g, 'sidehustle'],
            [/\bside\s*projects?\b/g, 'sideproject'],
            [/\bcrews\s*app\b/g, 'crews'],
            [/\bhustle\s*on\b/g, 'hustleon'],
            [/\byears\s+of\s+experience\b/g, 'yearsexp'],
            [/\bsoft\s*skills\b/g, 'softskills'],
            [/\btech\s*stack\b/g, 'techstack']
        ];

        const slangMap = {
            yo: 'greeting', sup: 'greeting', wassup: 'greeting', wsg: 'greeting',
            heya: 'greeting', hiya: 'greeting', ayy: 'greeting', gm: 'greeting', gn: 'greeting',
            hows: 'how is', whats: 'what is', whos: 'who is', wheres: 'where is',
            hes: 'he is', youre: 'you are', wanna: 'want to', gonna: 'going to',
            wat: 'what', wut: 'what', abt: 'about', bout: 'about',
            info: 'summary', deets: 'summary', tldr: 'summary',
            mgmt: 'management', mgt: 'management', mgr: 'manager',
            exp: 'experience', xp: 'experience', yoe: 'yearsexp', expereince: 'experience', exprience: 'experience',
            bg: 'background', edu: 'education', uni: 'university', univeristy: 'university', grad: 'graduate',
            upenn: 'pennsylvania university', uoft: 'toronto university',
            dev: 'developer', devs: 'developer', swe: 'developer', eng: 'engineering', prog: 'programming',
            ds: 'datascience', da: 'dataanalytics', ml: 'machinelearning', bi: 'businessintelligence',
            pbi: 'powerbi', viz: 'dataviz', stats: 'statistics',
            pm: 'productmanagement', ops: 'operations', biz: 'business', fin: 'finance',
            mktg: 'marketing', mkt: 'marketing', proj: 'project', projs: 'project',
            collab: 'collaborate', collabs: 'collaborate',
            cofounder: 'cofounder', 'co-founder': 'cofounder', entreneur: 'entrepreneur', entrepeneur: 'entrepreneur',
            li: 'linkedin', lnkd: 'linkedin', linkdin: 'linkedin', linkedn: 'linkedin',
            dm: 'message', msg: 'message', hmu: 'contact',
            thx: 'thanks', thnx: 'thanks', ty: 'thanks', tysm: 'thanks', tyvm: 'thanks', np: 'thanks', yw: 'thanks',
            cya: 'bye', ttyl: 'bye', gtg: 'bye', brb: 'bye',
            bet: 'thanks', dope: 'thanks', fire: 'thanks', sick: 'thanks', lit: 'thanks', solid: 'thanks',
            goated: 'strengths', cracked: 'strengths', legit: 'strengths', goat: 'strengths',
            govt: 'government', gov: 'government', pd: 'police',
            cpd: 'cpd chicago', opp: 'opp police', vrd: 'violencereduction',
            wfh: 'remote location', vibe: 'personality', vibes: 'personality',
            gig: 'job', gigs: 'job', crew: 'crews', getcrews: 'crews',
            hustle: 'startup', hustler: 'hustleon hustlers', hustlers: 'hustleon hustlers', hustelon: 'hustleon',
            circna: 'circana', 'start-up': 'startup', 'start-ups': 'startup',
            cv: 'resume', resmue: 'resume', rec: 'recreational',
            prev: 'previous', curr: 'current', rn: 'current', atm: 'current',
            u: 'you', ur: 'your', r: 'are', pls: 'please', plz: 'please',
            bc: 'because', cuz: 'because', cos: 'because', tho: 'though',
            lowkey: '', fr: '', frfr: '', ngl: '', tbh: '', imo: '', imho: ''
        };

        const damerauLevenshtein = (a, b, maxDist) => {
            const lenA = a.length;
            const lenB = b.length;
            if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;

            const dp = Array.from({ length: lenA + 1 }, () => new Array(lenB + 1).fill(0));
            for (let i = 0; i <= lenA; i++) dp[i][0] = i;
            for (let j = 0; j <= lenB; j++) dp[0][j] = j;

            for (let i = 1; i <= lenA; i++) {
                let rowMin = maxDist + 1;
                for (let j = 1; j <= lenB; j++) {
                    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                    let val = Math.min(
                        dp[i - 1][j] + 1,
                        dp[i][j - 1] + 1,
                        dp[i - 1][j - 1] + cost
                    );
                    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                        val = Math.min(val, dp[i - 2][j - 2] + cost);
                    }
                    dp[i][j] = val;
                    if (val < rowMin) rowMin = val;
                }
                if (rowMin > maxDist) return maxDist + 1;
            }
            return dp[lenA][lenB];
        };

        const isFuzzyMatch = (word, target) => {
            if (word.length <= 3 || target.length <= 3) return false;
            if (stopwords.has(word)) return false;
            const maxDist = Math.max(word.length, target.length) >= 7 ? 2 : 1;
            return damerauLevenshtein(word, target, maxDist) <= maxDist;
        };

        const normalizeUserQuery = (rawText) => {
            let text = rawText
                .toLowerCase()
                .replace(/['’]/g, '')
                .replace(/(.)\1{2,}/g, '$1$1')
                .replace(/[^a-z0-9\s/-]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();

            for (const [pattern, replacement] of phraseAliases) {
                text = text.replace(pattern, ` ${replacement} `);
            }

            const rawTokens = text.split(/\s+/).filter(Boolean);
            const expandedTokens = [];
            for (const tok of rawTokens) {
                if (Object.prototype.hasOwnProperty.call(slangMap, tok)) {
                    const mapped = slangMap[tok];
                    if (mapped) {
                        expandedTokens.push(...mapped.split(' '));
                    }
                } else {
                    expandedTokens.push(tok);
                }
            }

            return {
                normalizedText: expandedTokens.join(' '),
                userWords: expandedTokens
            };
        };

        const scoreTopics = (normalizedText, userWords) => {
            const scored = [];
            const boostHits = new Set();

            for (const item of botKnowledge) {
                let score = 0;
                const weightUnit = item.lowPriority ? 0.5 : 1;

                if (item.exactBoost) {
                    for (const boostKw of item.exactBoost) {
                        const regex = new RegExp('\\b' + boostKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
                        if (regex.test(normalizedText)) {
                            score += 5;
                            boostHits.add(item.id);
                        } else if (boostKw.length > 4 && userWords.some(w => isFuzzyMatch(w, boostKw))) {
                            score += 4;
                            boostHits.add(item.id);
                        }
                    }
                }

                const wordBestScore = new Map();
                for (const kw of item.keywords) {
                    if (kw.includes(' ')) {
                        const regex = new RegExp('\\b' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
                        if (regex.test(normalizedText)) {
                            score += 4 * weightUnit;
                        }
                    } else {
                        for (const w of userWords) {
                            if (w === kw) {
                                wordBestScore.set(w, Math.max(wordBestScore.get(w) || 0, 3 * weightUnit));
                            } else if (!stopwords.has(w) && w.length >= 4 && kw.length >= 4 && (w.startsWith(kw) || kw.startsWith(w))) {
                                wordBestScore.set(w, Math.max(wordBestScore.get(w) || 0, 2 * weightUnit));
                            } else if (isFuzzyMatch(w, kw)) {
                                wordBestScore.set(w, Math.max(wordBestScore.get(w) || 0, 2 * weightUnit));
                            } else if (!stopwords.has(w) && kw.length > 4 && w.includes(kw)) {
                                wordBestScore.set(w, Math.max(wordBestScore.get(w) || 0, 1 * weightUnit));
                            }
                        }
                    }
                }

                for (const val of wordBestScore.values()) {
                    score += val;
                }
                scored.push({ item, score });
            }

            return { scored, boostHits };
        };

        const detectTools = (text, userWords) => {
            const known = [];
            const unlisted = [];
            for (const key of Object.keys(knownTools)) {
                if (userWords.includes(key) || (key.length > 4 && userWords.some(w => isFuzzyMatch(w, key)))) {
                    known.push(key);
                }
            }
            for (const key of Object.keys(unlistedTools)) {
                if (userWords.includes(key) && !unlisted.includes(unlistedTools[key])) {
                    unlisted.push(unlistedTools[key]);
                }
            }
            // "R" (the language) is easy to confuse with "r" (are), so only detect it as a standalone capital R
            if ((/(^|[\s,(/])R([\s,?.!)/]|$)/.test(text) || /\b(r programming|r language)\b/i.test(text)) && !unlisted.includes('R')) {
                unlisted.push('R');
            }
            return { known, unlisted };
        };

        const buildToolResponse = (known, unlisted) => {
            const lines = [];
            if (known.length) {
                const names = listJoin(known.map(k => knownToolNames[k]));
                lines.push(`Yes! ${names} ${known.length > 1 ? 'are' : 'is'} part of Yida's core toolkit:`);
                known.forEach(k => lines.push(`• ${knownTools[k]}`));
            }
            if (unlisted.length) {
                if (lines.length) lines.push('');
                lines.push(`${listJoin(unlisted)} ${unlisted.length > 1 ? "aren't" : "isn't"} listed on Yida's site. His core stack is Python, SQL, SAS, Tableau, and Power BI (and he's learning Databricks). For specifics, it's best to ask him directly on LinkedIn or at yidaw93@hotmail.com.`);
            }
            return lines.join('\n');
        };

        const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

        const answerQuery = (text) => {
            const result = (response, suggestions = quickReplies, topicId = null) => {
                if (topicId && topicDetails[topicId]) {
                    lastTopicId = topicId;
                }
                return { response, suggestions, topicId };
            };

            // Chinese questions on the English page: point visitors to the Chinese site
            const cjkCount = (text.match(/[\u4e00-\u9fff]/g) || []).length;
            const latinCount = (text.match(/[a-z]/gi) || []).length;
            if (cjkCount >= 2 && cjkCount >= latinCount) {
                return result("看起来您在用中文提问！请点击页面顶部导航栏的“中文”按钮切换到中文版网站，中文版 AI 秘书可以更好地回答您的问题。\n\n(Looks like you're asking in Chinese. Switch to the 中文 version using the globe icon in the top navigation bar for the best answers.)");
            }

            const rawLower = text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
            const { normalizedText, userWords } = normalizeUserQuery(text);
            const { scored, boostHits } = scoreTopics(normalizedText, userWords);

            // Pronoun follow-ups ("what did he do there?") lean on the last company/startup discussed
            if (boostHits.size === 0 && lastTopicId && orgTopics.has(lastTopicId) && pronounPattern.test(rawLower)) {
                const prev = scored.find(s => s.item.id === lastTopicId);
                if (prev) prev.score += 4;
            }

            scored.sort((a, b) => b.score - a.score);
            const top = scored[0];
            const second = scored[1];

            // Specific tool questions ("does he know Python?", "can he use AWS?")
            const hasGenericSkillWord = userWords.some(w => genericSkillWords.has(w));
            const tools = detectTools(text, userWords);
            if ((tools.known.length || tools.unlisted.length) && !hasGenericSkillWord && boostHits.size === 0) {
                lastWasMore = false;
                return result(buildToolResponse(tools.known, tools.unlisted), topicById('skills').suggestions, 'skills');
            }

            // Asking about both startups at once
            if (boostHits.has('crews') && boostHits.has('hustleon')) {
                const startups = topicById('startups');
                lastWasMore = false;
                return result(startups.response, startups.suggestions, 'startups');
            }

            // "Tell me more" / "what else?" follow-ups
            const isFollowUp = followUpPattern.test(rawLower) && rawLower.split(' ').length <= 7;
            if (isFollowUp && lastTopicId && (!top || top.score < 4 || (top.item.id === lastTopicId && boostHits.size === 0))) {
                const details = topicDetails[lastTopicId];
                const lastItem = topicById(lastTopicId);
                const sugg = lastItem && lastItem.suggestions ? lastItem.suggestions : quickReplies;
                if (details && details.more && !lastWasMore) {
                    lastWasMore = true;
                    return result(details.more, sugg, lastTopicId);
                }
                return result("That's everything I have on that topic from Yida's site! Want to explore something else?", sugg, lastTopicId);
            }

            // Questions that clearly cover two topics ("skills and education?")
            const isUchicagoPair = (a, b) =>
                (a === 'uchicago' && (b === 'sdsc' || b === 'vrd' || b === 'consent_decree')) ||
                (b === 'uchicago' && (a === 'sdsc' || a === 'vrd' || a === 'consent_decree'));
            const hasConnector = /\b(and|plus|also|versus|vs|compare)\b|&/.test(rawLower);
            if (top && second && top.score >= 3 && (second.score >= 4 || (hasConnector && second.score >= 3)) && second.score >= top.score * 0.75
                && !isUchicagoPair(top.item.id, second.item.id)
                && !top.item.lowPriority && !second.item.lowPriority
                && topicDetails[top.item.id] && topicDetails[second.item.id]
                && topicDetails[top.item.id].brief && topicDetails[second.item.id].brief) {
                lastWasMore = false;
                const response = `Here's a quick look at both:\n\n${topicDetails[top.item.id].brief}\n${topicDetails[second.item.id].brief}\n\nWant more detail on either one? Just ask!`;
                const sugg = [...new Set([...(top.item.suggestions || []).slice(0, 2), ...(second.item.suggestions || []).slice(0, 2)])].slice(0, 4);
                return result(response, sugg, top.item.id);
            }

            if (top && top.score > 0) {
                lastWasMore = false;
                let response = top.item.response;
                if (top.score < 2 && !top.item.lowPriority) {
                    const preambles = [
                        "I'm not entirely sure, but this might be what you're looking for: ",
                        "If I understand correctly, you're asking about this: ",
                        "I think this covers what you're interested in: "
                    ];
                    response = pickRandom(preambles) + "\n\n" + top.item.response;
                }
                const sugg = top.item.suggestions && top.item.suggestions.length > 0 ? top.item.suggestions : quickReplies;
                return result(response, sugg, top.item.id);
            }

            const contentWords = rawLower.split(' ').filter(w => w.length > 3 && !stopwords.has(w));
            if (contentWords.length >= 2) {
                return result("I don't have details on that in Yida's portfolio, since I only answer based on what's on his site. You could ask him directly on LinkedIn (linkedin.com/in/yidawang) or at yidaw93@hotmail.com, or explore one of these topics:");
            }
            return result(pickRandom([
                "I'm not sure I follow, but I can tell you about Yida's work at Circana, OPP, and UChicago, his startups (Crews App & HustleOn), his leadership style, or his tech skills. What would you like to know?",
                "I didn't quite catch that! Try asking how Yida is as a leader, about his startups, his Python/SQL skills, or how to contact him.",
                "Still learning new phrasing! You can ask me about Yida's experience, leadership, startups, achievements, education, or tap one of the quick options below."
            ]));
        };

        const handleUserMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;
            
            addMessage(text, true);
            chatInput.value = '';
            showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator();
                const result = answerQuery(text);
                addMessage(result.response, false);
                setTimeout(() => showQuickReplies(result.suggestions), 800);
            }, 800 + Math.random() * 800);
        };

        chatSend.addEventListener('click', handleUserMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserMessage();
        });
    }
});
