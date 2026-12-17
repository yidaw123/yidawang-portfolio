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
        { title: '首页', url: 'index-zh.html', snippet: '高级数据科学经理 II @ Circana' },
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
                exactBoost: ['uchicago', 'chicago', 'crime lab', '芝加哥'],
                keywords: ['chicago', 'crime lab', '芝加哥', '犯罪', '市长', 'cpd', '警察局', '政策', '城市实验室', '南区', '区域协调'],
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
                response: "一达的经历主要集中在加拿大安大略省（就读于多伦多大学、曾任职于安大略省警察局，创业项目 Crews App 也率先在大多伦多地区推出）。他也曾在芝加哥工作（芝加哥大学犯罪实验室）并在费城求学（宾夕法尼亚大学）。如需了解他目前所在地、远程合作或搬迁意向，建议直接通过 LinkedIn 或邮件 yidaw93@hotmail.com 联系他。",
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
                id: 'industries',
                exactBoost: ['行业', '领域'],
                keywords: ['行业', '领域', '板块', '客户', '市场', '快消', '零售', '公共部门', '私营部门'],
                response: "一达的职业经历横跨多个行业：\n• 市场研究与咨询（Circana）：服务科技、快消品（CPG）、零售、媒体和综合商品等行业客户。\n• 公共安全与司法：安大略省警察局、芝加哥警察局以及芝加哥市长办公室（通过芝加哥大学犯罪实验室）。\n• 消费级科技交易平台：体育健身（Crews App）与本地服务（HustleOn）。",
                suggestions: ["讲讲他在 Circana 的工作", "讲讲他在芝加哥大学的项目", "讲讲他的创业项目"]
            },
            {
                id: 'conferences',
                exactBoost: ['会议', '大会', 'crimefighters', 'iacp'],
                keywords: ['会议', '大会', '论坛', '演讲', '分享', 'tableau', '打击犯罪者'],
                response: "一达参加过多个执法与数据分析领域的专业会议：\n• Tableau 大会（2019年）\n• 国际警察局长协会大会（IACP，2019年）\n• 2018 年打击犯罪者大会（Crimefighters Conference）：他和团队向来自超过 25 个执法机构的观众展示了智能警务 Tableau 仪表板方案\n• 美国犯罪学学会年会（ASC，2015年）",
                suggestions: ["他有哪些代表性成就？", "SDSC 是什么？", "他的沟通能力如何？"]
            },
            {
                id: 'sdsc',
                exactBoost: ['sdsc', '战略决策支持中心'],
                keywords: ['sdsc', 'atc', '智能警务', '分区', '指挥官', '副局长', '侦探', 'rand', '兰德'],
                response: "SDSC（战略决策支持中心）是芝加哥警察局行动局与芝加哥大学犯罪实验室合作推进的智能警务项目。一达：\n• 为三个芝加哥警察局分区开展犯罪与资源分析，向分区指挥官提供数据驱动的战略建议\n• 担任南区副局长的分析师，并兼任南区侦探局的 ATC（区域技术中心）分析师\n\nSDSC 荣获了 2021 年 IJIS Thomas J. O'Reilly 创新奖，并由兰德公司（RAND）进行了独立第三方评估。",
                suggestions: ["暴力减少仪表板是什么？", "同意令项目做了什么？", "他有哪些代表性成就？"]
            },
            {
                id: 'vrd',
                exactBoost: ['暴力减少仪表板', 'vr仪表板', 'vr 仪表板'],
                keywords: ['暴力减少', '仪表板', '枪击', '凶杀', 'tableau prep', '数据门户'],
                response: "暴力减少仪表板（VR Dashboard）是芝加哥市首个公共数据仪表板，由一达在芝加哥大学犯罪实验室期间共同开发：\n• 替代了此前人工汇编的双周犯罪统计报告，追踪致命枪击、非致命枪击和非枪击凶杀案件\n• 使用 Tableau 和 Tableau Prep 耗时六个月开发，于 2021 年 5 月 27 日在市政网站正式上线\n• 一达还负责制作月度更新与故障排除简报、设计封面和底图，并为公共机构和社区组织主讲培训\n\n该工具获得了 CBS、FOX、MSN、Smart Cities World 和 The Chicago Defender 等多家媒体报道。",
                suggestions: ["SDSC 是什么？", "讲讲他在芝加哥大学的项目", "他有哪些代表性成就？"]
            },
            {
                id: 'consent_decree',
                exactBoost: ['同意令'],
                keywords: ['同意令', '警务改革', '巡逻', '合规', '缺勤', '休假'],
                response: "在芝加哥警察局总部期间，一达参与了《芝加哥警察局同意令》（美国司法部联邦警务改革令）下的多个项目，重点包括：\n• 加强社区与警察之间的关系\n• 提升警力资源和巡逻效率\n• 分析人员数据（尤其是缺勤和休假趋势）以支持政策决策",
                suggestions: ["SDSC 是什么？", "讲讲他在芝加哥大学的项目", "讲讲他在 OPP 的工作"]
            },
            {
                id: 'links',
                exactBoost: ['github', 'tableau public'],
                keywords: ['github', 'git', '代码库', '链接', '主页', '社交', 'vizzes'],
                response: "您可以在以下平台找到一达：\n• LinkedIn：linkedin.com/in/yidawang\n• GitHub：github.com/yidaw123\n• Tableau Public：public.tableau.com/app/profile/yida.wang24\n• Tableau 交互式简历与 PDF 简历：点击页面顶部导航栏的“简历”菜单即可查看",
                suggestions: ["我怎么联系他？", "他的核心技能是什么？", "讲讲他的创业项目"]
            },
            {
                id: 'website',
                keywords: ['这个网站', '个人网站', '网站是谁', '双语网站'],
                response: "这个中英双语个人网站（English & 中文）由一达搭建，展示了他的职业背景、工作经验详情、创业项目、Tableau 交互式简历，以及内置的我——AI 秘书。您可以随时点击顶部导航栏的地球图标切换语言。",
                suggestions: ["我可以问什么？", "怎么看他的简历？", "讲讲他的职业经历"]
            },
            {
                id: 'years',
                exactBoost: ['几年', '多少年', '工作年限', '工龄', 'yoe'],
                keywords: ['几年', '多少年', '工作年限', '工龄', '资历'],
                response: `自 2016 年从宾夕法尼亚大学获得硕士学位以来，一达已积累了约 ${new Date().getFullYear() - 2016} 年的经验——横跨芝加哥大学犯罪实验室、安大略省警察局以及 Circana（现任高级数据科学经理 II），同时联合创立了 Crews App 和 HustleOn。`,
                suggestions: ["讲讲他的职业经历", "他的领导力如何？", "讲讲他的创业项目"]
            },
            {
                id: 'weakness',
                exactBoost: ['缺点', '不足', '短板', '弱点'],
                keywords: ['缺点', '不足', '短板', '弱点', '改进'],
                response: "一达自己坦言，他最大的“缺点”就是太爱学习了——经常高估自己的精力，在 Udemy、edX 和 DataCamp 上报了远超能完成的课程！他目前也在持续精进 Python 技能，并学习在 Databricks 中部署机器学习模型。",
                suggestions: ["他的核心技能是什么？", "为什么他是好人选？", "他的领导力如何？"]
            },
            {
                id: 'personal',
                exactBoost: ['多大', '年龄', '几岁', '工资', '薪资', '薪水', '收入', '电话', '手机号', '结婚', '婚姻', '妻子', '女友', '孩子'],
                keywords: ['年龄', '多大', '几岁', '工资', '薪资', '电话', '隐私', '家庭', '婚姻'],
                response: "为了保持专业性，我不便透露年龄、薪资、家庭或个人电话等私人信息。如果您想直接与一达沟通，最方便的方式是通过 LinkedIn（linkedin.com/in/yidawang）或邮件 yidaw93@hotmail.com 联系他。",
                suggestions: ["我怎么联系他？", "讲讲他的职业经历", "他平时有什么爱好？"]
            },
            {
                id: 'joke',
                exactBoost: ['笑话', '段子', '搞笑'],
                keywords: ['笑话', '段子', '搞笑', '幽默'],
                response: "为什么数据科学家上班要带一把梯子？因为老板说要拿出“高层次（high-level）”的洞察。不过一达的真正强项还是 SQL 和仪表板，而不是脱口秀——要不要聊聊他的工作或创业项目？",
                suggestions: ["讲讲他的创业项目", "他有哪些代表性成就？", "他的核心技能是什么？"]
            },
            {
                id: 'frustration',
                lowPriority: true,
                keywords: ['没用', '笨', '蠢', '太差', '垃圾', '听不懂', '答非所问', '胡说'],
                response: "抱歉没帮上忙！我是一个轻量级的网站助手，只了解一达个人网站上展示的内容。您可以试试点击下方的推荐问题，或者直接询问他的工作经历、领导力、创业项目、技术技能或联系方式。",
                suggestions: ["我可以问什么？", "讲讲他的职业经历", "我怎么联系他？"]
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

        const topicById = (id) => botKnowledge.find(item => item.id === id);
        let lastTopicId = null;
        let lastWasMore = false;

        const topicDetails = {
            circana: {
                brief: "• Circana：高级数据科学经理 II，带领顾问、经理与分析师团队负责定价分析产品。",
                more: "除了团队管理，一达在 Circana 也深度参与一线技术实践：他日常使用 SQL、SAS 和 Python 进行数据探索与建模，并正在学习在 Databricks 中部署机器学习模型。他的市场研究专长涵盖科技、消费品、零售、媒体和综合商品，兼具定量方法（大数据、预测建模）与定性方法（问卷、焦点小组、消费者行为分析）。"
            },
            skills: {
                brief: "• 核心技能：Python、SQL、SAS、Tableau、Power BI，以及预测建模、机器学习和商业智能。",
                more: "具体实践例子包括：使用 Tableau 和 Tableau Prep 共同开发芝加哥市暴力减少仪表板；在 OPP 将 Excel 报表自动化升级为 Power BI；在 Circana 日常使用 SQL、SAS 和 Python；以及作为 HustleOn 的 CTO/COO 亲手参与编码与平台开发。"
            },
            opp: {
                brief: "• 安大略省警察局（OPP）：统计学家，主导交通分析、Power BI 自动化、市政合同定价及部门 50% 采购运营。",
                more: "更多细节：他所在的部门参与编写的多份犯罪与司法报告发布在加拿大统计局（Statistics Canada）网站上；他还曾与包括 SAS 在内的供应商对接产品方案与合同，并管理决定 OPP 为小型市政当局和乡镇提供服务成本的财务统计模型。"
            },
            uchicago: {
                brief: "• 芝加哥大学犯罪实验室：项目经理兼嵌入式研究分析师，服务芝加哥警察局与市长办公室，共同开发芝加哥首个公共数据仪表板。",
                more: "更多细节：他最初为三个 CPD 分区做犯罪与资源分析，之后担任南区副局长的分析师及南区侦探局的 ATC 分析师；随后在 CPD 总部参与交通、人员管理及同意令合规项目，并领导芝加哥市长办公室区域协调会的南区数据工作。"
            },
            education: {
                brief: "• 教育背景：宾夕法尼亚大学犯罪学硕士（2016）与多伦多大学犯罪学与社会学荣誉学士（2015）。",
                more: "政策方向的犯罪学背景直接促成了他在芝加哥大学犯罪实验室、芝加哥警察局和安大略省警察局的公共安全分析工作，随后转型进入 Circana 的市场研究与数据科学领域。"
            },
            contact: {
                brief: "• 联系方式：LinkedIn（linkedin.com/in/yidawang）或邮件 yidaw93@hotmail.com。",
                more: "您也可以在 GitHub（github.com/yidaw123）和 Tableau Public（public.tableau.com/app/profile/yida.wang24）上查看他的公开作品。"
            },
            resume: {
                brief: "• 简历：可在顶部“简历”下拉菜单中查看 Tableau 交互式简历或下载 PDF。",
                more: "交互式简历使用 Tableau 制作，也体现了他长期打造公共数据仪表板的专长。"
            },
            crews: {
                brief: "• Crews App：联合创始人兼 COO，统筹产品战略、市场增长、运营财务及合作商业化。",
                more: "在产品功能上，Crews 是一款健身与运动管理应用，支持自定义筛选条件发现附近球友、加入现有球队并查找本地活动，还内置社交功能方便赛场外与社群互动，并为业余组织者和专业联赛提供球队管理及 Stripe 安全收付款工具。"
            },
            hustleon: {
                brief: "• HustleOn：联合创始人兼 CTO/COO，主导技术架构、编码开发、业务运营与商业化。",
                more: "在产品机制上，HustleOn 连接用户与实名认证的独立服务商及小型商户（“Hustlers”），服务商无需支付前期或按线索收费，客户还可提前比较报价、评分、真实评价与资质。"
            },
            startups: {
                brief: "• 创业项目：联合创立 Crews App（COO）与 HustleOn（CTO/COO）。",
                more: "两个项目都是消费级 B2C 平台：Crews 聚焦体育健身与赛事管理，HustleOn 聚焦本地服务交易。在 Crews 一达负责业务与运营（COO），在 HustleOn 则兼任技术与运营双负责人（CTO/COO）。"
            },
            experience: {
                brief: "• 职业经历：Circana（现任）、Crews App 与 HustleOn（联合创始人）、OPP 与芝加哥大学犯罪实验室。",
                more: "他还参加过 Tableau 大会（2019）、国际警察局长协会大会（IACP，2019）、2018 年 Crimefighters 大会（团队登台展示）以及美国犯罪学学会年会（2015）。"
            },
            leadership: {
                brief: "• 领导力：在 Circana 带领分析团队，在创业项目统筹运营与技术，同时坚持亲自下场实践。",
                more: "贯穿各段经历的共同点是：他将团队与跨部门管理能力与扎实的数据和编程实践结合在一起，并乐于迎接新挑战。"
            },
            product_ops: {
                brief: "• 产品与运营：在多段经历中负责产品路线图、质量测试、GTM 推广、财务人事流程、SOP 与采购。"
            },
            achievements: {
                brief: "• 代表性成果：芝加哥首个公共数据仪表板、获奖智能警务项目 SDSC，以及两个创业项目。",
                more: "暴力减少仪表板经过六个月开发后于 2021 年 5 月 27 日在芝加哥市政网站上线，SDSC 也由兰德公司（RAND）进行了独立评估。"
            },
            softskills: {
                brief: "• 沟通汇报：面向芝加哥警局高层的简报、行业大会分享、跨机构培训以及高管层答疑。",
                more: "在 2018 年 Crimefighters 大会上，他的团队面向超过 25 家执法机构以及包含 CPD 前技术服务主任和 LAPD 前侦探副局长在内的评审团做了展示。"
            },
            hire: {
                brief: "• 综合优势：扎实技术栈 + 团队与高管级领导力 + 创业实战落地能力。"
            },
            location: {
                brief: "• 所在地区：经历以加拿大安大略省（多伦多地区）为核心。"
            },
            hobbies: {
                brief: "• 兴趣爱好：迎接新挑战、打造创业项目以及在各大平台持续学新课。"
            },
            languages: {
                brief: "• 语言能力：中英双语，外加 Python、SQL 和 SAS。"
            },
            industries: {
                brief: "• 涉足行业：市场研究（科技/快消/零售/媒体）、公共安全与警务、消费级双边平台。"
            },
            conferences: {
                brief: "• 参会经历：Tableau 大会与 IACP（2019）、Crimefighters（2018，登台展示）、ASC（2015）。"
            },
            sdsc: {
                brief: "• SDSC：芝加哥警察局智能警务项目，一达负责多分区分析及南区高层与侦探支持。"
            },
            vrd: {
                brief: "• 暴力减少仪表板：共同开发的芝加哥首个公共数据仪表板（2021年5月上线）。"
            },
            consent_decree: {
                brief: "• 同意令项目：芝加哥警局总部的警民关系、巡逻效率与人员数据分析。"
            },
            links: {
                brief: "• 公开主页：LinkedIn、GitHub（yidaw123）与 Tableau Public。"
            },
            years: {
                brief: `• 工作年限：自 2016 年硕士毕业以来约 ${new Date().getFullYear() - 2016} 年专业经验。`
            },
            weakness: {
                brief: "• 自我调侃：学心太重，经常报了过多在线课程。"
            }
        };

        const knownToolNamesZh = {
            python: 'Python', sql: 'SQL', sas: 'SAS', tableau: 'Tableau',
            powerbi: 'Power BI', excel: 'Excel', databricks: 'Databricks'
        };
        const knownToolsZh = {
            python: "Python：用于数据探索、建模和机器学习。他目前正在持续提升 Python 能力并学习在 Databricks 中部署 ML 模型。",
            sql: "SQL：在 Circana 日常工作中用于数据探索和构建分析模型。",
            sas: "SAS：在 Circana 日常使用（在安大略省警察局期间也曾与供应商 SAS 对接产品方案与合同）。",
            tableau: "Tableau：曾使用 Tableau 和 Tableau Prep 共同开发芝加哥市暴力减少仪表板，他的交互式简历也是用 Tableau 制作的。",
            powerbi: "Power BI：在安大略省警察局期间主导将传统 Excel 报表自动化升级为 Power BI 仪表板。",
            excel: "Excel：在 OPP 期间将基于 Excel 的传统报表现代化并自动化为 Power BI。",
            databricks: "Databricks：正在学习如何在 Databricks 中部署机器学习模型。"
        };
        const unlistedToolsZh = {
            java: 'Java', javascript: 'JavaScript', typescript: 'TypeScript', react: 'React',
            aws: 'AWS', azure: 'Azure', gcp: 'Google Cloud', spark: 'Spark', pyspark: 'PySpark',
            hadoop: 'Hadoop', snowflake: 'Snowflake', looker: 'Looker', docker: 'Docker',
            kubernetes: 'Kubernetes', stata: 'Stata', spss: 'SPSS', matlab: 'MATLAB', dbt: 'dbt',
            airflow: 'Airflow', qlik: 'Qlik', alteryx: 'Alteryx', tensorflow: 'TensorFlow',
            pytorch: 'PyTorch', golang: 'Go', rust: 'Rust'
        };
        const followUpZhPattern = /^(还有呢|还有吗|还有什么|多讲讲|详细讲讲|展开讲讲|继续|更多|再说说|然后呢|具体点|比如|举例)/;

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
            [/住在哪|在哪儿/g, '在哪'],
            [/工作几年|干了几年|几年经验/g, '几年'],
            [/多少岁|几岁/g, '多大'],
            [/tableau\s*public/g, 'tableau public'],
            [/power\s*bi/g, 'powerbi'],
            [/vr\s*仪表板/g, '暴力减少仪表板']
        ];

        const normalizeZhQuery = (rawText) => {
            let text = rawText.toLowerCase().replace(/([a-z])\1{2,}/g, '$1$1').trim();
            for (const [pattern, replacement] of zhAliases) {
                text = text.replace(pattern, replacement);
            }
            return text;
        };

        const answerQuery = (text) => {
            const result = (response, suggestions = quickReplies, topicId = null) => {
                if (topicId && topicDetails[topicId]) {
                    lastTopicId = topicId;
                }
                return { response, suggestions, topicId };
            };

            const lowerText = normalizeZhQuery(text);
            const scored = [];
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
                scored.push({ item, score });
            }

            scored.sort((a, b) => b.score - a.score);
            const top = scored[0];
            const second = scored[1];

            // Specific tool lookup ("他会python吗", "他会用aws吗")
            const hasGenericSkillWord = /(技能|技术栈|工具|能力|skills|tools|stack)/.test(lowerText);
            const matchedKnown = Object.keys(knownToolsZh).filter(k => lowerText.includes(k));
            const matchedUnlisted = [];
            for (const k of Object.keys(unlistedToolsZh)) {
                const re = new RegExp(`(^|[^a-z])${k}([^a-z]|$)`, 'i');
                if (re.test(lowerText) && !matchedUnlisted.includes(unlistedToolsZh[k])) {
                    matchedUnlisted.push(unlistedToolsZh[k]);
                }
            }
            if ((matchedKnown.length || matchedUnlisted.length) && !hasGenericSkillWord && boostHits.size === 0) {
                lastWasMore = false;
                const lines = [];
                if (matchedKnown.length) {
                    const names = matchedKnown.map(k => knownToolNamesZh[k]).join('、');
                    lines.push(`是的！${names} ${matchedKnown.length > 1 ? '都' : ''}是一达的核心技术工具：`);
                    matchedKnown.forEach(k => lines.push(`• ${knownToolsZh[k]}`));
                }
                if (matchedUnlisted.length) {
                    if (lines.length) lines.push('');
                    lines.push(`网站上暂未列出 ${matchedUnlisted.join('、')}。他的核心技术栈包括 Python、SQL、SAS、Tableau 和 Power BI（目前也在学习 Databricks）。如需了解具体项目经验，建议通过 LinkedIn 或邮件 yidaw93@hotmail.com 直接询问他。`);
                }
                return result(lines.join('\n'), topicById('skills').suggestions, 'skills');
            }

            if (boostHits.has('crews') && boostHits.has('hustleon')) {
                const startups = topicById('startups');
                lastWasMore = false;
                return result(startups.response, startups.suggestions, 'startups');
            }

            // Follow-ups ("还有呢", "详细讲讲")
            if (followUpZhPattern.test(lowerText) && (!top || top.score < 4) && lastTopicId) {
                const details = topicDetails[lastTopicId];
                const lastItem = topicById(lastTopicId);
                const sugg = lastItem && lastItem.suggestions ? lastItem.suggestions : quickReplies;
                if (details && details.more && !lastWasMore) {
                    lastWasMore = true;
                    return result(details.more, sugg, lastTopicId);
                }
                return result("这就是我掌握的全部内容了！您还想了解一达的其他方面吗？", sugg, lastTopicId);
            }

            // Dual-topic questions ("他的技能和教育背景")
            const isUchicagoPair = (a, b) =>
                (a === 'uchicago' && (b === 'sdsc' || b === 'vrd' || b === 'consent_decree')) ||
                (b === 'uchicago' && (a === 'sdsc' || a === 'vrd' || a === 'consent_decree'));
            const hasConnector = /(和|与|以及|还有|、|对比|比较)/.test(lowerText);
            if (hasConnector && top && second && top.score >= 2 && second.score >= 2 && second.score >= top.score * 0.65
                && !isUchicagoPair(top.item.id, second.item.id)
                && !top.item.lowPriority && !second.item.lowPriority
                && topicDetails[top.item.id] && topicDetails[second.item.id]
                && topicDetails[top.item.id].brief && topicDetails[second.item.id].brief) {
                lastWasMore = false;
                const response = `以下是两方面的简要概览：\n\n${topicDetails[top.item.id].brief}\n${topicDetails[second.item.id].brief}\n\n想深入了解其中哪一项，直接问我就好！`;
                const sugg = [...new Set([...(top.item.suggestions || []).slice(0, 2), ...(second.item.suggestions || []).slice(0, 2)])].slice(0, 4);
                return result(response, sugg, top.item.id);
            }

            if (top && top.score > 0) {
                lastWasMore = false;
                let response = top.item.response;
                if (top.score < 2 && !top.item.lowPriority) {
                    const preambles = [
                        "我不完全确定，但这可能是您想了解的内容：",
                        "如果我理解正确的话，您是在问这个：",
                        "我想这应该涵盖了您感兴趣的内容："
                    ];
                    response = preambles[Math.floor(Math.random() * preambles.length)] + "\n\n" + top.item.response;
                }
                const sugg = top.item.suggestions && top.item.suggestions.length > 0 ? top.item.suggestions : quickReplies;
                return result(response, sugg, top.item.id);
            }

            const fallbacks = [
                "我不太明白您的意思，但一达的背景非常出色！您想了解他的技能、在 Circana 的工作、创业项目，还是他的领导力？",
                "我没太听懂。您可以尝试询问他在芝加哥大学的经历、他的 Python/SQL 技能、他的创业项目（Crews 与 HustleOn），或者如何联系他！",
                "我还在学习中，但我绝对可以告诉您一达在 Circana 的领导经历、他的创业项目或他在警察局的项目。您对什么感兴趣？"
            ];
            return result(fallbacks[Math.floor(Math.random() * fallbacks.length)]);
        };

        const handleUserMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;
            
            addMessage(text, true);
            chatInput.value = '';
            showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator();
                const res = answerQuery(text);
                addMessage(res.response, false);
                setTimeout(() => showQuickReplies(res.suggestions), 800);
            }, 800 + Math.random() * 800);
        };

        chatSend.addEventListener('click', handleUserMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserMessage();
        });
    }
});
