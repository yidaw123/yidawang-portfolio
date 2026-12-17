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
                response: "Yida is currently a Senior Data Science Manager II at Circana (formerly IRI and the NPD Group). He leads a team of consultants, managers, and analysts overseeing pricing analytics products—from ETLs, testing, and debugging to executive presentations and Q&A across CPG, retail, tech, media, and general merchandise.",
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
                exactBoost: ['uchicago', 'chicago', 'crimelab', 'sdsc', 'consentdecree', 'violencereduction'],
                keywords: ['chicago', 'crimelab', 'sdsc', 'dashboard', 'mayor', 'mayors', 'violence', 'violencereduction', 'smart policing', 'cpd', 'detectives', 'area south', 'policy', 'urban labs', 'rand', 'nber', 'south side', 'crime'],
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
                keywords: ['contact', 'email', 'reach', 'message', 'linkedin', 'connect', 'talk', 'chat', 'collaborate', 'collab', 'coffee', 'network', 'networking', 'inbox', 'social'],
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
                response: "At Crews App (getcrews.app), Yida is Co-Founder & COO—responsible for turning the vision into a scalable, functioning business by running day-to-day operations, driving growth, and shaping product strategy (while the CEO leads technical development and corporate direction).\n\nHis 4 main pillars at Crews:\n• Product & Strategy: Owns the product roadmap, defines core features (matching, profiles, Stripe payments), and directs technical contributors on what to build.\n• Growth & Marketing: Leads go-to-market strategy, user acquisition, and the initial grassroots launch in the GTA.\n• Operations & Finance: Oversees day-to-day workflows, early-stage HR (contractors/staff), and financial operations (billing, payments, income).\n• Partnerships & Monetization: Secures strategic partnerships with leagues, gyms, and influencers, and builds revenue streams like Pro accounts and sponsorships.",
                suggestions: ["Tell me about HustleOn", "How is he as a leader?", "How can I contact him?"]
            },
            {
                id: 'hustleon',
                exactBoost: ['hustleon'],
                keywords: ['hustleon', 'hustlers', 'hustler', 'local services', 'contractors', 'contractor', 'cto', 'hands-on coding', 'platform development', 'system integrations', 'automation', 'scalability', 'monetization', 'pricing', 'ratings', 'reviews'],
                response: "At HustleOn (hustleon.ca), Yida is Co-Founder & CTO/COO—serving as both the technical and operational engine responsible for building, maintaining, and scaling the platform's technology while driving business operations and monetization.\n\nHis key responsibilities at HustleOn:\n• Technology & Development: Leads technology strategy, hands-on coding, website/platform development, system integrations, and external dev resources.\n• Product & Operations: Oversees day-to-day operations, process improvements, data analytics, and core business and monetization models.\n• Growth & Scalability: Builds automation into the business, scales the platform technically as the user base grows, and drives operational efficiency to support marketing.",
                suggestions: ["Tell me about Crews", "How is he as a leader?", "What are his core skills?"]
            },
            {
                id: 'startups',
                keywords: ['project', 'projects', 'portfolio', 'website', 'entrepreneur', 'entrepreneurship', 'startup', 'startups', 'b2c', 'collaborate', 'partner', 'founder', 'cofounder', 'coo', 'ventures', 'venture', 'sideproject', 'sidehustle', 'company', 'companies', 'business', 'businesses', 'founded', 'founding'],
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
                keywords: ['achievements', 'achievement', 'awards', 'award', 'accomplishments', 'accomplishment', 'highlights', 'highlight', 'impact', 'proud', 'recognition', 'media', 'press', 'news', 'ijis', 'conference', 'conferences'],
                response: "A few standout highlights from Yida's work:\n• Co-developed the Violence Reduction Dashboard—the City of Chicago's first-ever public data dashboard (featured by CBS, FOX, MSN, and more).\n• Worked on UChicago's SDSC smart policing project, which won the 2021 IJIS Thomas J. O'Reilly Innovation Award.\n• Presented smart policing dashboards at the 2018 Crimefighters Conference to 25+ law enforcement agencies.\n• Automated OPP's legacy Excel reporting into Power BI dashboards and oversaw 50% of unit procurement.\n• Leads data science teams at Circana while co-founding Crews App and HustleOn.",
                suggestions: ["What did he do at UChicago?", "How is he as a leader?", "Tell me about his startups"]
            },
            {
                id: 'softskills',
                keywords: ['softskills', 'communication', 'communicate', 'present', 'presentation', 'presentations', 'writing', 'stakeholder', 'stakeholders', 'briefing', 'briefings', 'negotiation', 'change management', 'speaking', 'crimefighters', 'iacp', 'training'],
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
                response: "Yida is based in the Greater Toronto Area (Toronto, Canada)—with past work experience across Toronto, Ontario, Chicago, and Philadelphia. For questions about location, remote collaboration, or availability, feel free to reach out on LinkedIn or at yidaw93@hotmail.com.",
                suggestions: ["How can I contact him?", "Tell me about his career", "Tell me about Crews"]
            },
            {
                id: 'hobbies',
                keywords: ['hobbies', 'hobby', 'fun', 'interests', 'interest', 'freetime', 'personality', 'outside', 'learning', 'courses', 'sports'],
                response: "Yida genuinely loves tackling new challenges—whether that's building consumer startups like Crews App (sports & fitness) and HustleOn, staying active, or diving into new tech. He's also an unapologetic lifelong learner who admits on his site to enrolling in way more Udemy, edX, and DataCamp courses than he can realistically finish!",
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
            [/\byears\s+of\s+experience\b/g, 'experience'],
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
            exp: 'experience', xp: 'experience', yoe: 'experience', expereince: 'experience', exprience: 'experience',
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

        const handleUserMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;
            
            addMessage(text, true);
            chatInput.value = '';
            showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator();
                const { normalizedText, userWords } = normalizeUserQuery(text);
                
                let bestMatch = null;
                let highestScore = 0;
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
                    
                    if (score > highestScore) {
                        highestScore = score;
                        bestMatch = item;
                    }
                }

                // If user asks about both Crews and HustleOn together, show the combined startups overview
                if (boostHits.has('crews') && boostHits.has('hustleon')) {
                    bestMatch = botKnowledge.find(item => item.id === 'startups') || bestMatch;
                    highestScore = Math.max(highestScore, 10);
                }

                let response = "";
                let nextSuggestions = quickReplies;
                if (bestMatch) {
                    if (highestScore < 2 && !bestMatch.lowPriority) {
                        const preambles = [
                            "I'm not entirely sure, but this might be what you're looking for: ",
                            "If I understand correctly, you're asking about this: ",
                            "I think this covers what you're interested in: "
                        ];
                        response = preambles[Math.floor(Math.random() * preambles.length)] + "\n\n" + bestMatch.response;
                    } else {
                        response = bestMatch.response;
                    }
                    if (bestMatch.suggestions && bestMatch.suggestions.length > 0) {
                        nextSuggestions = bestMatch.suggestions;
                    }
                } else {
                    const fallbacks = [
                        "I'm not sure I follow, but I can tell you about Yida's work at Circana, OPP, and UChicago, his startups (Crews App & HustleOn), his leadership style, or his tech skills. What would you like to know?",
                        "I didn't quite catch that! Try asking how Yida is as a leader, about his startups, his Python/SQL skills, or how to contact him.",
                        "Still learning new phrasing! You can ask me about Yida's experience, leadership, startups, achievements, education, or tap one of the quick options below."
                    ];
                    response = fallbacks[Math.floor(Math.random() * fallbacks.length)];
                }
                
                addMessage(response, false);
                setTimeout(() => showQuickReplies(nextSuggestions), 800);
            }, 800 + Math.random() * 800);
        };

        chatSend.addEventListener('click', handleUserMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserMessage();
        });
    }
});
