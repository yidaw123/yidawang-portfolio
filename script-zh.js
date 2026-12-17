// yidawang-site/script-zh.js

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
        { title: '首页', url: 'index-zh.html', snippet: '正高级数据科学经理 @ Circana' },
        { title: 'Crews App', url: 'index-zh.html#ventures', snippet: '联合创始人兼首席运营官 (Co-Founder and COO) — 运动发现、球队管理、社交与 Stripe 支付应用' },
        { title: 'HustleOn', url: 'index-zh.html#ventures', snippet: '联合创始人兼首席运营官与首席技术官 (Co-Founder and COO & CTO) — 实名认证本地服务平台' },
        { title: '工作经验概览', url: 'experience-zh.html', snippet: '职业经历概述' },
        { title: 'Circana（前身为 IRI 和 NPD Group）', url: 'experience-zh.html#circana', snippet: '项目与产品管理、数据科学' },
        { title: '安大略省警察局', url: 'experience-zh.html#opp', snippet: '数据分析、交通、业务运营' },
        { title: '芝加哥大学犯罪实验室', url: 'experience-zh.html#uchicago', snippet: 'SDSC、暴力减少仪表板、同意令' },
        { title: '教育背景', url: 'index-zh.html', snippet: '宾夕法尼亚大学、多伦多大学' },
        { title: '交互式简历', url: 'https://public.tableau.com/app/profile/yida.wang24/viz/yida_resume/Resume', snippet: 'Tableau 交互式简历' }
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
                searchResults.innerHTML = '<div class="search-result-item"><div class="search-result-snippet">未找到结果</div></div>';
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
                keywords: ['circana', 'iri', 'npd', '定价', '市场研究', '咨询', '快消', '零售', '预测', '分析', '产品管理', '高级经理', '现职', '目前工作'],
                response: "王一达目前是 Circana（前身为 IRI 和 NPD Group）的高级数据科学经理 II。他领导着一支由顾问、经理和分析师组成的团队，全面负责定价分析产品——涵盖 ETL、测试、调试到面向快消、零售、科技、媒体等全球客户的高管级汇报与答疑。",
                suggestions: ["他的领导力如何？", "他的核心技能是什么？", "讲讲他的创业项目"]
            },
            {
                id: 'skills',
                keywords: ['skills', 'tools', 'python', 'sql', 'tableau', 'power bi', 'powerbi', 'sas', '技能', '核心', '能力', '工具', '技术', '技术栈', '编程', '写代码', '代码', '机器学习', 'ml', '大数据', '建模', '商业智能', 'bi', 'databricks', '数据科学', '数据分析', 'excel', 'etl'],
                response: "一达精通 Python、SQL、SAS、Tableau 和 Power BI，同时在大数据分析、预测建模、机器学习和商业智能方面经验丰富。他也在持续学习如何在 Databricks 中部署机器学习模型，并在日常与创业中亲自参与代码实践。",
                suggestions: ["讲讲他在 Circana 的工作", "讲讲他在芝加哥大学的项目", "讲讲 HustleOn"]
            },
            {
                id: 'opp',
                exactBoost: ['opp', '安大略省警察局', '安省警察局'],
                keywords: ['police', 'opp', 'ontario', 'traffic', '警察', '安大略', '安省', '执法', '统计师', '公共安全', '交通', '事故', '伤亡', '采购', '合同', 'sop', 'power bi'],
                response: "在安大略省警察局（OPP 业务管理处）担任统计学家期间，一达主导交通分析板块，专注于道路死亡、伤害与碰撞数据及警力资源分析。他还将原有 Excel 报表自动化升级为 Power BI 仪表板，制定了标准化 SOP 与培训资料，管理市政合同定价模型，并负责部门 50% 的采购运营。",
                suggestions: ["讲讲他在芝加哥大学的项目", "他有哪些代表性成就？", "他的领导力如何？"]
            },
            {
                id: 'uchicago',
                exactBoost: ['uchicago', 'chicago', 'crime lab', 'sdsc', '芝加哥', '暴力减少仪表板'],
                keywords: ['chicago', 'crime lab', 'sdsc', 'dashboard', '芝加哥', '犯罪', '仪表板', '市长', '暴力', '智能警务', 'cpd', '警察局', '副局长', '政策', '城市实验室', '同意令', '南区'],
                response: "在芝加哥大学犯罪与教育实验室担任项目经理兼嵌入式研究分析师期间，一达为芝加哥警察局和市长办公室提供咨询。他共同开发了芝加哥市首个公共数据仪表板（暴力减少仪表板），参与了荣获 2021 年 IJIS Thomas J. O'Reilly 创新奖的 SDSC 智能警务项目，并支持芝加哥警察局同意令合规项目。",
                suggestions: ["他有哪些代表性成就？", "讲讲他在 OPP 的工作", "讲讲他在 Circana 的工作"]
            },
            {
                id: 'education',
                keywords: ['education', 'school', 'degree', 'university', '教育', '学校', '大学', '学位', '学历', '宾夕法尼亚', '宾大', 'upenn', '多伦多', '多大', 'uoft', '犯罪学', '社会学', '硕士', '本科', '毕业', '专业'],
                response: "一达拥有宾夕法尼亚大学犯罪学理学硕士（政策方向，2016年）学位，以及多伦多大学圣乔治校区犯罪学与社会学荣誉文学学士（2015年）学位。",
                suggestions: ["他的核心技能是什么？", "讲讲他的职业经历", "我怎么联系他？"]
            },
            {
                id: 'contact',
                keywords: ['contact', 'email', 'reach', 'linkedin', '联系', '邮箱', '邮件', '联系方式', '交流', '合作', '找他', '领英'],
                response: "联系一达最方便的方式是通过 LinkedIn（linkedin.com/in/yidawang）或发送邮件至 yidaw93@hotmail.com。无论是数据科学、领导力交流还是创业合作，都欢迎随时联系！",
                suggestions: ["怎么看他的简历？", "讲讲他的创业项目", "他在哪座城市？"]
            },
            {
                id: 'resume',
                keywords: ['resume', 'cv', 'download', '简历', '下载', 'pdf', '交互式', '在线简历'],
                response: "您可以点击页面顶部导航栏的“简历”下拉菜单，在线浏览他的 Tableau 交互式简历或直接下载 PDF 版本！",
                suggestions: ["我怎么联系他？", "讲讲他的职业经历", "他的核心技能是什么？"]
            },
            {
                id: 'crews',
                exactBoost: ['crews', 'crews app', 'getcrews'],
                keywords: ['crews', 'crews app', 'getcrews', '运动', '健身', '球赛', '联赛', '体育', '健身房', '赞助', 'stripe', '路线图', '市场推广', '合作方', '球友', '球队'],
                response: "在 Crews App（getcrews.app），一达担任联合创始人兼 COO，负责将公司愿景转化为可扩展的成熟业务——统筹日常运营、推动增长并制定产品战略（CEO 则专注于技术研发和公司整体方向）。\n\n他在 Crews 的四大核心板块：\n• 产品与战略：负责产品路线图、定义核心功能（匹配、用户档案、Stripe 支付），并指导技术团队明确开发方向。\n• 增长与市场：主导市场推广（GTM）策略、用户获取以及在大多伦多地区（GTA）的初期社区化落地。\n• 运营与财务：管理日常业务流程、早期团队与外包人力资源，以及账单、支付和营收等财务运营。\n• 合作与商业化：拓展联赛、健身房和 KOL 等战略合作，并打造 Pro 会员及赞助等营收模式。",
                suggestions: ["讲讲 HustleOn", "他的领导力如何？", "我怎么联系他？"]
            },
            {
                id: 'hustleon',
                exactBoost: ['hustleon', 'hustle on'],
                keywords: ['hustleon', 'hustle on', 'hustleon.ca', 'hustlers', '本地服务', '服务商', 'cto', 'cto/coo', '技术架构', '系统集成', '自动化', '可扩展', '商业化', '报价', '评分'],
                response: "在 HustleOn（hustleon.ca），一达担任联合创始人兼 CTO/COO，是平台的技术与运营双引擎——既负责搭建、维护并扩展平台技术，又同步推动业务运营和商业化战略。\n\n他在 HustleOn 的核心职责：\n• 技术与研发：主导技术战略、亲手参与编码、网站与平台开发、系统集成以及外部研发资源管理。\n• 产品与运营：统筹日常业务运营、推进流程优化、管理数据分析，并构建核心商业与盈利模式。\n• 增长与可扩展性：在业务中引入自动化，确保技术架构随用户增长平滑扩展，并通过提升运营效率支持市场推广。",
                suggestions: ["讲讲 Crews App", "他的领导力如何？", "他的核心技能是什么？"]
            },
            {
                id: 'startups',
                keywords: ['project', 'portfolio', 'website', 'entrepreneur', 'startup', '创业', '初创', '项目', '合作', '合伙', '技术创业', 'b2c', 'founder', 'co-founder', 'coo', '创始人', '创业项目', '副业'],
                response: "在 Circana 的日常工作之外，一达还联合创立了两个 B2C 创业项目：\n• Crews App（getcrews.app）——联合创始人兼 COO：全面负责产品路线图与战略、市场增长、日常运营与财务，以及合作拓展与商业化。\n• HustleOn（hustleon.ca）——联合创始人兼 CTO/COO：担任技术与运营核心引擎，亲自参与代码与平台架构开发，并统筹运营、数据分析、自动化和商业化模式。\n\n您可以直接问我关于 Crews 或 HustleOn 的具体细节！",
                suggestions: ["讲讲 Crews App", "讲讲 HustleOn", "他的领导力如何？"]
            },
            {
                id: 'experience',
                keywords: ['experience', 'work', 'job', 'career', '经验', '工作', '职业', '经历', '专业', '背景', '履历', '关于一达', '简介', '谁是', '介绍一下', '做什么', '干什么'],
                response: "一达拥有横跨企业数据科学、公共安全和创业领域的多元经历：\n• Circana（现任）：高级数据科学经理 II，带领团队负责定价分析产品与客户战略交付。\n• Crews App & HustleOn：分别担任联合创始人兼 COO 与联合创始人兼 CTO/COO。\n• 安大略省警察局（OPP）：统计学家，负责交通分析、Power BI 自动化及合同定价/采购运营。\n• 芝加哥大学犯罪实验室：项目经理兼嵌入式研究分析师，服务芝加哥警察局与市长办公室。\n\n想了解哪一段经历，可以直接告诉我！",
                suggestions: ["他的领导力如何？", "讲讲他的创业项目", "他的核心技能是什么？"]
            },
            {
                id: 'leadership',
                keywords: ['leadership', 'leader', 'management', 'manage', 'manager', 'team', 'leading', '领导', '领导力', '领导者', '带团队', '管理', '管理风格', '老板', '上司', '统筹', '经理', '团队', '带人', '导师', '主管', '监督', '总监'],
                response: "一达是一位注重实践、数据驱动的领导者，在大型企业、公共部门与创业环境中都带领过团队并推进过复杂项目：\n\n• Circana（高级数据科学经理 II）：带领由顾问、经理和分析师组成的团队，全面负责定价分析产品、质量测试、培训材料以及高管级汇报与答疑，同时依然亲自参与代码与机器学习项目。\n• Crews App（联合创始人兼 COO）：将公司愿景落地为可扩展业务——负责产品路线图、指导技术团队开发、管理早期团队与外包人事、运营财务、市场增长与合作拓展。\n• HustleOn（联合创始人兼 CTO/COO）：作为公司技术与运营双引擎，主导技术战略、亲手编码、外部研发资源、日常运营、数据分析、自动化与商业化。\n• 安大略省警察局（OPP）：主导交通分析板块，带领团队将 Excel 报表自动化升级为 Power BI 仪表板并制定标准化 SOP 与培训体系，管理市政合同财务模型，并负责部门 50% 的采购运营。\n• 芝加哥大学犯罪实验室：代表实验室主导芝加哥市长办公室南区数据协调会（联合芝加哥警察局、芝大医学中心、检察官办公室及非营利组织），向警局高层与分局指挥官做简报，并主持暴力减少仪表板的跨部门培训。",
                suggestions: ["讲讲他的创业项目", "他有哪些代表性成就？", "讲讲他在 Circana 的工作"]
            },
            {
                id: 'product_ops',
                keywords: ['产品', '运营', '商业化', '战略', '业务运营', '财务', '采购', '流程', '自动化', '产品管理', '项目管理'],
                response: "产品、战略与业务运营是贯穿一达职业生涯的核心能力：\n• 在 Circana，他端到端管理定价分析产品，负责新功能与 ETL 测试、质量把控与客户交付。\n• 在 Crews App（COO），他统筹产品路线图、市场增长、财务/人事流程与商业合作。\n• 在 HustleOn（CTO/COO），他推动流程优化、数据分析、业务自动化与盈利模式落地。\n• 在 OPP，他制定标准化 SOP、管理市政合同财务模型，并负责部门 50% 的采购运营。",
                suggestions: ["他的领导力如何？", "讲讲 Crews App", "讲讲 HustleOn"]
            },
            {
                id: 'achievements',
                keywords: ['成就', '亮点', '成果', '奖项', '获奖', '影响力', '媒体', '代表作', '大会', '演讲', '会议'],
                response: "一达职业生涯中的几个代表性成果：\n• 共同开发了芝加哥市首个公共数据仪表板（暴力减少仪表板），获 CBS、FOX、MSN 等多家媒体报道。\n• 参与的芝大 SDSC 智能警务项目荣获 2021 年 IJIS Thomas J. O'Reilly 创新奖。\n• 在 2018 年 Crimefighters 大会上向超过 25 家执法机构展示智能警务 Tableau 可视化方案。\n• 在 OPP 主导 Excel 报表向 Power BI 的全面自动化，并负责部门 50% 的采购工作。\n• 在 Circana 领导数据科学团队的同时，联合创立了 Crews App 与 HustleOn。",
                suggestions: ["讲讲他在芝加哥大学的项目", "他的领导力如何？", "讲讲他的创业项目"]
            },
            {
                id: 'softskills',
                keywords: ['soft skills', 'communication', 'present', 'presentation', 'writing', '沟通', '表达', '演示', '讲解', '利益相关者', '汇报', '写作', '变革管理', '培训'],
                response: "除了技术深度，一达在跨部门沟通与汇报上也非常突出。他曾多次向芝加哥警察局高层与分局指挥官做数据简报，在 Crimefighters、Tableau 等大型会议上做分享，为公共机构团队主讲培训课程，并在 Circana 主导高管层汇报与答疑。",
                suggestions: ["他的领导力如何？", "他有哪些代表性成就？", "讲讲他的职业经历"]
            },
            {
                id: 'hire',
                keywords: ['hire', 'why', 'candidate', 'fit', 'best', 'strengths', '为什么', '优选', '理由', '独特', '出众', '价值', '影响', '优势', '人选', '厉害', '强不强', '靠谱'],
                response: "一达之所以出众，在于他将扎实的技术功底（Python、SQL、SAS、Tableau、Power BI、机器学习）与高管级运营和团队领导力结合在了一起。他不仅在 Circana 领导全球市场研究分析团队、为芝加哥市打造过首个公共数据仪表板、为安省警察局实现报表自动化，还在创业一线同时推进 Crews App 与 HustleOn，兼具数据严谨度、产品思维与落地执行力。",
                suggestions: ["我怎么联系他？", "怎么看他的简历？", "他的领导力如何？"]
            },
            {
                id: 'location',
                keywords: ['城市', '哪里', '在哪', '地点', '位置', '居住', '多伦多', '加拿大', '远程', '时区', 'location', 'toronto', 'canada'],
                response: "一达目前常驻加拿大多伦多（大多伦多地区），此前在多伦多、安大略省、芝加哥和费城均有工作或求学经历。如果您想了解合作方式、远程沟通或具体地点安排，欢迎通过 LinkedIn 或邮件 yidaw93@hotmail.com 联系他。",
                suggestions: ["我怎么联系他？", "讲讲他的职业经历", "讲讲 Crews App"]
            },
            {
                id: 'hobbies',
                keywords: ['爱好', '兴趣', '业余', '平时', '性格', '运动', '学习', '课程', '趣味'],
                response: "一达非常喜欢迎接新挑战——无论是做消费级创业项目（像运动健身社交应用 Crews App 和本地服务平台 HustleOn），还是保持运动习惯和钻研新技术。他还是一位十足的终身学习者，甚至在网站上自嘲经常在 Udemy、edX 和 DataCamp 上一口气报太多课学不过来！",
                suggestions: ["讲讲 Crews App", "讲讲 HustleOn", "他的核心技能是什么？"]
            },
            {
                id: 'languages',
                keywords: ['语言', '中文', '英文', '英语', '普通话', '双语', '会说', 'language', 'chinese', 'english'],
                response: "一达熟练掌握中英双语（您可以通过页面右上角的地球图标在英文和中文版之间一键切换）。在技术语言方面，他也精通 Python、SQL 和 SAS。",
                suggestions: ["他的核心技能是什么？", "讲讲他的职业经历", "我怎么联系他？"]
            },
            {
                id: 'bot_identity',
                keywords: ['你是谁', '你是什么', '机器人', '真人', '人工', 'ai秘书', 'chatgpt', '自我介绍'],
                response: "我是王一达个人网站的内置 AI 秘书！我可以帮您快速了解他在 Circana、安大略省警察局和芝加哥大学犯罪实验室的经历、核心技术能力、领导风格以及两个创业项目（Crews App 与 HustleOn）。",
                suggestions: ["我可以问什么？", "讲讲他的职业经历", "讲讲他的创业项目"]
            },
            {
                id: 'help',
                keywords: ['能问什么', '可以问什么', '怎么用', '帮助', '菜单', '话题', 'help', 'menu'],
                response: "您可以问我关于一达的几乎任何问题，比如：\n• 工作经历（Circana、安大略省警察局、芝加哥大学犯罪实验室）\n• 创业项目与创始人角色（Crews App 与 HustleOn）\n• 领导力与管理风格\n• 核心技术栈（Python、SQL、Tableau、Power BI、机器学习）\n• 教育背景、主要成就、简历或联系方式。",
                suggestions: ["他的领导力如何？", "讲讲他的创业项目", "他的核心技能是什么？", "我怎么联系他？"]
            },
            {
                id: 'hello',
                lowPriority: true,
                keywords: ['hello', 'hey', 'greetings', 'howdy', '你好', '嗨', '您好', '早安', '午安', '晚安', '在吗', '哈喽'],
                response: "你好！我是王一达的 AI 秘书。欢迎向我了解他在 Circana、OPP 和芝加哥大学的工作经历、领导风格、技术能力，以及他的创业项目（Crews App 与 HustleOn）！",
                suggestions: ["他的领导力如何？", "讲讲他的创业项目", "他的核心技能是什么？", "我怎么联系他？"]
            },
            {
                id: 'thanks',
                lowPriority: true,
                keywords: ['谢谢', '感谢', '多谢', '太棒', '不错', '很好', '收到', '明白了', 'thanks', 'thank'],
                response: "不客气！如果您还想继续了解一达的工作经历、创业项目或联系方式，随时问我就好。",
                suggestions: ["讲讲他的创业项目", "我怎么联系他？", "怎么看他的简历？"]
            },
            {
                id: 'bye',
                lowPriority: true,
                keywords: ['再见', '拜拜', '回见', '下次聊', 'bye', 'goodbye'],
                response: "感谢您的访问！如果之后想联系一达，随时可以通过 LinkedIn（linkedin.com/in/yidawang）或邮件 yidaw93@hotmail.com 找到他。",
                suggestions: ["我怎么联系他？"]
            }
        ];

        const quickReplies = [
            "他的领导力如何？",
            "讲讲他的创业项目",
            "他的核心技能是什么？",
            "讲讲他在 Circana 的工作",
            "我怎么联系他？"
        ];

        const addMessage = (text, isUser = false) => {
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

        const zhAliases = [
            [/crewws/g, 'crews'],
            [/getcrews/g, 'crews'],
            [/hustelon/g, 'hustleon'],
            [/circna/g, 'circana'],
            [/linkdin|linkedn/g, 'linkedin'],
            [/\bpbi\b/g, 'power bi'],
            [/\bds\b/g, '数据科学'],
            [/\bml\b/g, '机器学习'],
            [/\bpm\b/g, '产品管理'],
            [/\bexp\b/g, '经验'],
            [/\bedu\b/g, '教育'],
            [/\b(thx|thnx|ty|tysm)\b/g, '谢谢'],
            [/\b(yo|sup|wassup|heya)\b/g, '你好'],
            [/\b(cya|ttyl)\b/g, '再见'],
            [/\b(hmu|dm)\b/g, '联系'],
            [/vx|微信/g, '联系'],
            [/啥/g, '什么'],
            [/咋样|怎样/g, '如何'],
            [/牛不牛|牛逼|厉害吗|强吗/g, '优势'],
            [/搞啥|干嘛|干啥/g, '做什么'],
            [/能问啥/g, '能问什么'],
            [/住在哪|在哪儿/g, '在哪']
        ];

        const normalizeZhQuery = (rawText) => {
            let text = rawText.toLowerCase().replace(/([a-z])\1{2,}/g, '$1$1').trim();
            for (const [pattern, replacement] of zhAliases) {
                text = text.replace(pattern, replacement);
            }
            return text;
        };

        const handleUserMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;
            
            addMessage(text, true);
            chatInput.value = '';
            showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator();
                const lowerText = normalizeZhQuery(text);
                
                let bestMatch = null;
                let highestScore = 0;
                const boostHits = new Set();

                for (const item of botKnowledge) {
                    let score = 0;
                    const weightUnit = item.lowPriority ? 0.5 : 1;

                    if (item.exactBoost) {
                        for (const boostKw of item.exactBoost) {
                            if (lowerText.includes(boostKw.toLowerCase())) {
                                score += 8;
                                boostHits.add(item.id);
                            }
                        }
                    }

                    for (const kw of item.keywords) {
                        if (lowerText.includes(kw.toLowerCase())) {
                            score += Math.max(2, kw.length) * weightUnit;
                        }
                    }
                    
                    if (score > highestScore) {
                        highestScore = score;
                        bestMatch = item;
                    }
                }

                if (boostHits.has('crews') && boostHits.has('hustleon')) {
                    bestMatch = botKnowledge.find(item => item.id === 'startups') || bestMatch;
                    highestScore = Math.max(highestScore, 16);
                }

                let response = "";
                let nextSuggestions = quickReplies;
                if (bestMatch) {
                    if (highestScore < 2 && !bestMatch.lowPriority) {
                        const preambles = [
                            "我不完全确定，但这可能是您想了解的内容：",
                            "如果我理解正确的话，您是在问这个：",
                            "我想这应该涵盖了您感兴趣的内容："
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
                        "我不太明白您的意思，但一达的背景非常出色！您想了解他的技能、在 Circana 的工作、创业项目，还是他的领导力？",
                        "我没太听懂。您可以尝试询问他在芝加哥大学的经历、他的 Python/SQL 技能、他的创业项目（Crews 与 HustleOn），或者如何联系他！",
                        "我还在学习中，但我绝对可以告诉您一达在 Circana 的领导经历、他的创业项目或他在警察局的项目。您对什么感兴趣？"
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
