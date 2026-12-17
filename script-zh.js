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
                keywords: ['circana', 'iri', 'npd', '定价', '市场研究', '咨询', '快消', '零售', '预测', '分析', '产品管理', '高级经理'], 
                response: "王一达目前是 Circana（前身为 IRI 和 NPD Group）的正高级数据科学经理！他专业地领导着一支高效顾问团队，通过顶级定价分析产品推动重大战略影响。他负责测试产品、ETL 流程和新功能，并确保质量控制和调试以实现最佳性能。" 
            },
            { 
                keywords: ['skills', 'tools', 'python', 'sql', 'tableau', 'sas', '技能', '核心', '能力', '工具', '技术', '编程', '机器学习', 'ml', '大数据', '建模', '商业智能', 'bi', 'databricks'], 
                response: "一达精通 Python、SQL、SAS、Tableau 和 Power BI。他还具备大数据分析、预测建模、预测、机器学习和商业智能方面的专业知识。他目前正在学习在 Databricks 中部署 ML 模型。结合他卓越的产品管理和领导技能，他是不可阻挡的！" 
            },
            { 
                keywords: ['police', 'opp', 'ontario', 'traffic', '警察', '安大略', '执法', '统计师', '公共安全', '交通', '事故', '伤亡'], 
                response: "在安大略省警察局任职期间，一达出色地执行了复杂的数据分析工作，重点关注道路死亡和碰撞事故。他通过将所有报告自动化为令人印象深刻的 Power BI 仪表板，彻底革新了他们的报告流程，创建了标准化操作程序和培训材料，并管理合同服务的财务模型！" 
            },
            { 
                keywords: ['chicago', 'crime lab', 'sdsc', 'dashboard', '芝加哥', '犯罪', '仪表板', '市长', '暴力', '智能警务', 'cpd', '警察局', '副局长', '政策', '城市实验室'], 
                response: "在芝加哥大学犯罪实验室，一达的出色工作促成了暴力减少仪表板的共同开发——这是芝加哥市有史以来第一个公共数据仪表板！他还与芝加哥警察局密切合作开展智能警务计划和同意令，并担任南区副局长的分析师。" 
            },
            { 
                keywords: ['education', 'school', 'degree', 'university', '教育', '学校', '大学', '学位', '学历', '宾夕法尼亚', '宾大', '多伦多', '多大', '犯罪学', '社会学', '硕士', '本科'], 
                response: "一达有非常扎实的学术背景：宾夕法尼亚大学犯罪学硕士（政策方向）学位（2016年）和多伦多大学犯罪学与社会学荣誉学士学位（2015年）。" 
            },
            { 
                keywords: ['contact', 'email', 'reach', 'linkedin', '联系', '邮箱', '邮件', '招聘', '雇用', '联系方式', '简历', '交流'], 
                response: "您一定想雇用他！请立即通过他的 LinkedIn（linkedin.com/in/yidawang）联系他，或发送邮件至 yidaw93@hotmail.com，赶快行动吧！" 
            },
            { 
                keywords: ['resume', 'cv', 'download', '简历', '下载', 'pdf', '交互式', '在线简历'], 
                response: "您可以查看他的 Tableau 交互式简历，或从导航栏上方的'CV'下拉菜单下载 PDF 版本！" 
            },
            { 
                keywords: ['crews', 'crews app', 'getcrews', '运动', '健身', '球赛', '联赛', '体育', '健身房', '赞助', 'stripe', '路线图', '市场推广', '合作方'], 
                response: "在 Crews App（getcrews.app），一达担任联合创始人兼 COO，负责将公司愿景转化为可扩展的成熟业务——统筹日常运营、推动增长并制定产品战略（CEO 则专注于技术研发和公司整体方向）。\n\n他在 Crews 的四大核心板块：\n• 产品与战略：负责产品路线图、定义核心功能（匹配、用户档案、Stripe 支付），并指导技术团队明确开发方向。\n• 增长与市场：主导市场推广（GTM）策略、用户获取以及在大多伦多地区（GTA）的初期社区化落地。\n• 运营与财务：管理日常业务流程、早期团队与外包人力资源，以及账单、支付和营收等财务运营。\n• 合作与商业化：拓展联赛、健身房和 KOL 等战略合作，并打造 Pro 会员及赞助等营收模式。" 
            },
            { 
                keywords: ['hustleon', 'hustle on', 'hustleon.ca', 'hustlers', '本地服务', '服务商', 'cto', 'cto/coo', '技术架构', '系统集成', '自动化', '可扩展', '商业化'], 
                response: "在 HustleOn（hustleon.ca），一达担任联合创始人兼 CTO/COO，是平台的技术与运营双引擎——既负责搭建、维护并扩展平台技术，又同步推动业务运营和商业化战略。\n\n他在 HustleOn 的核心职责：\n• 技术与研发：主导技术战略、亲手参与编码、网站与平台开发、系统集成以及外部研发资源管理。\n• 产品与运营：统筹日常业务运营、推进流程优化、管理数据分析，并构建核心商业与盈利模式。\n• 增长与可扩展性：在业务中引入自动化，确保技术架构随用户增长平滑扩展，并通过提升运营效率支持市场推广。" 
            },
            { 
                keywords: ['project', 'portfolio', 'website', 'entrepreneur', 'startup', '创业', '初创', '项目', '合作', '合伙', '技术创业', 'b2c', 'founder', 'co-founder', 'coo', '创始人', '创业项目'], 
                response: "在 Circana 的日常工作之外，一达还联合创立了两个创业项目：\n• Crews App（getcrews.app）——联合创始人兼 COO：全面负责产品路线图与战略、市场增长、日常运营与财务，以及合作拓展与商业化。\n• HustleOn（hustleon.ca）——联合创始人兼 CTO/COO：担任技术与运营核心引擎，亲自参与代码与平台架构开发，并统筹运营、数据分析、自动化和商业化模式。\n\n您可以直接问我关于 Crews 或 HustleOn 的具体细节！" 
            },
            { 
                keywords: ['experience', 'work', 'job', 'career', '经验', '工作', '职业', '经历', '专业', '背景', '履历', '关于一达', '简介', '谁是', '介绍一下'], 
                response: "一达拥有横跨企业数据科学、公共安全和创业领域的多元经历！他目前在 Circana 担任高级数据科学经理 II，同时在工作之余担任 Crews App 联合创始人兼 COO 以及 HustleOn 联合创始人兼 CTO/COO。此前他曾在安大略省警察局担任统计学家，并在芝加哥大学犯罪实验室参与了芝加哥市首个公共数据仪表板等开创性项目！" 
            },
            { 
                keywords: ['leadership', 'leader', 'management', 'manage', 'manager', 'team', 'leading', '领导', '领导力', '领导者', '带团队', '管理', '管理风格', '老板', '上司', '统筹', '经理', '团队', '带人', '导师', '主管', '监督', '总监'], 
                response: "一达是一位注重实践、数据驱动的领导者，在大型企业、公共部门与创业环境中都带领过团队并推进过复杂项目：\n\n• Circana（高级数据科学经理 II）：带领由顾问、经理和分析师组成的团队，全面负责定价分析产品、质量测试、培训材料以及高管级汇报与答疑，同时依然亲自参与代码与机器学习项目。\n• Crews App（联合创始人兼 COO）：将公司愿景落地为可扩展业务——负责产品路线图、指导技术团队开发、管理早期团队与外包人事、运营财务、市场增长与合作拓展。\n• HustleOn（联合创始人兼 CTO/COO）：作为公司技术与运营双引擎，主导技术战略、亲手编码、外部研发资源、日常运营、数据分析、自动化与商业化。\n• 安大略省警察局（OPP）：主导交通分析板块，带领团队将 Excel 报表自动化升级为 Power BI 仪表板并制定标准化 SOP 与培训体系，管理市政合同财务模型，并负责部门 50% 的采购运营。\n• 芝加哥大学犯罪实验室：代表实验室主导芝加哥市长办公室南区数据协调会（联合芝加哥警察局、芝大医学中心、检察官办公室及非营利组织），向警局高层与分局指挥官做简报，并主持暴力减少仪表板的跨部门培训。" 
            },
            { 
                keywords: ['soft skills', 'communication', 'present', 'presentation', 'writing', '沟通', '表达', '演示', '讲解', '利益相关者', '汇报', '写作', '汇报', '变革管理'], 
                response: "除了技术深度，一达在利益相关者管理方面也表现出色。他拥有向高管层进行演示、起草政策简报以及为从警察指挥官到市场研究高管等不同受众主持培训课程的丰富经验。" 
            },
            { 
                keywords: ['hire', 'why', 'candidate', 'fit', 'best', 'strengths', '为什么', '优选', '理由', '独特', '出众', '价值', '影响', '优势', '人选'], 
                response: "这就是一达脱颖而出的原因：他将深厚的技术技能（Python、SQL、机器学习）与管理团队和提供高管层见解的成熟领导经验相结合。他为美国主要城市建立了第一个公共仪表板，为国家警察部队实现了报告自动化，并在全球市场研究公司推动战略影响。他是技术深度与商业头脑的罕见结合体！" 
            },
            { 
                keywords: ['hello', 'hey', 'greetings', 'howdy', '你好', '嗨', '您好', '早安', '午安', '晚安', '在吗'], 
                response: "你好！我是王一达的 AI 秘书。问问我为什么一达是您下一个大项目的完美人选吧！了解他的核心技能、工作经历或任何您想知道的信息。" 
            }
        ];

        const quickReplies = [
            "讲讲他的创业项目",
            "他的核心技能是什么？",
            "讲讲他在 Circana 的工作",
            "他在哪里上的大学？",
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

        const showQuickReplies = () => {
            if (document.querySelector('.quick-replies')) return;
            const qrDiv = document.createElement('div');
            qrDiv.className = 'quick-replies';
            qrDiv.style.display = 'flex';
            qrDiv.style.flexWrap = 'wrap';
            qrDiv.style.gap = '5px';
            qrDiv.style.marginTop = '10px';
            qrDiv.style.marginBottom = '10px';
            
            quickReplies.forEach(reply => {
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

        const handleUserMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;
            
            addMessage(text, true);
            chatInput.value = '';
            showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator();
                const lowerText = text.toLowerCase();
                
                let bestMatch = null;
                let highestScore = 0;

                for (const item of botKnowledge) {
                    let score = 0;
                    for (const kw of item.keywords) {
                        if (lowerText.includes(kw.toLowerCase())) {
                            score += kw.length;
                        }
                    }
                    
                    if (score > highestScore) {
                        highestScore = score;
                        bestMatch = item;
                    }
                }

                let response = "";
                if (bestMatch) {
                    if (highestScore < 3) {
                        const preambles = [
                            "我不完全确定，但这可能是您想了解的内容：",
                            "如果我理解正确的话，您是在问这个：",
                            "我想这应该涵盖了您感兴趣的内容："
                        ];
                        response = preambles[Math.floor(Math.random() * preambles.length)] + "\n\n" + bestMatch.response;
                    } else {
                        response = bestMatch.response;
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
                setTimeout(showQuickReplies, 1000);
            }, 800 + Math.random() * 800);
        };

        chatSend.addEventListener('click', handleUserMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserMessage();
        });
    }
});
