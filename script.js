// --- Portfolio Data ---

const portfolioData = {
    skills: {
        "Frontend": ["HTML", "CSS", "JavaScript", "React.js"],
        "Backend": ["Node.js", "Express.js", "PHP", "Python"],
        "Core Languages": ["C", "C++"],
        "Database & Tools": ["SQL Server", "MongoDB", "Git"],
        "Soft Skills": ["Problem-Solving", "Team Player", "Adaptability"]
    },
    projects: [
        {
            title: "Smart Traffic Management System",
            date: "Oct'25 - Dec'25",
            techStack: ["MERN Stack", "HTML", "CSS"],
            link: "https://github.com/rajdikshant07",
            icon: "fa-car",
            description: [
                "Designed an intelligent traffic monitoring platform to reduce congestion and improve real-time traffic flow management.",
                "Built a MERN Stack based full stack platform with responsive dashboards for efficient traffic data visualization.",
                "Deployed a scalable solution ensuring reliable performance and effective urban traffic management."
            ]
        },
        {
            title: "Investor Startup Matchmaking System",
            date: "Jun'25 - Dec'25",
            techStack: ["MERN Stack", "HTML", "CSS", "AI"],
            link: "https://github.com/rajdikshant07",
            icon: "fa-handshake",
            description: [
                "Developed an AI-driven matchmaking system to connect startups with relevant investors.",
                "Constructed a MERN-based full-stack platform with integrated AI logic and real-time recommendations.",
                "Delivered a scalable, production-ready application optimized for performance and deployment."
            ]
        },
        {
            title: "AgriPower",
            date: "Mar'25 - Apr'25",
            techStack: ["HTML", "CSS", "JavaScript", "PHP"],
            link: "https://github.com/rajdikshant07",
            icon: "fa-leaf",
            description: [
                "Engineered a smart platform to optimize agricultural electricity and automate irrigation.",
                "Implemented a PHP backend integrated with JavaScript modules to manage irrigation logic, power analytics, and API-driven data exchange.",
                "Finalized a working prototype demonstrating smart-irrigation and real-time power tracking."
            ]
        }
    ],
    experience: [
        {
            role: "Full Stack (MERN) with Gen AI",
            company: "W3Grads (Professional Training Platform)",
            date: "Jun' 25 – Jul' 25",
            link: "https://drive.google.com/file/d/1U_QEEjbyWjVe4yeNgDKXsWoLF0MrGd6a/view?usp=sharing",
            description: [
                "Gained hands-on experience in full-stack web development using the MERN stack (MongoDB, Express.js, React.js, Node.js) for building scalable applications.",
                "Learnt to integrate Generative AI models and APIs for enhancing application functionality and user interaction.",
                "Developed strong skills in frontend-backend integration, API design, and AI-driven feature implementation."
            ]
        }
    ],
    certifications: [
        {
            title: "Introduction to Hardware and Operating System",
            issuer: "Coursera",
            date: "Sep' 24",
            icon: "fa-certificate",
            link: "https://drive.google.com/file/d/1VXgugYaYuuyA_fEHyLdWw_KWQQSq2kw8/view?usp=sharing"
        },
        {
            title: "Web Development",
            issuer: "Rising Tech Pro",
            date: "Mar' 24",
            icon: "fa-code",
            link: "https://drive.google.com/file/d/1PKF2p7fNJQUKteKyX6YZu06N9GEIYnh8/view?usp=sharing"
        },
        {
            title: "The Complete Python Bootcamp",
            issuer: "Udemy",
            date: "Oct' 23",
            icon: "fa-python",
            link: "https://drive.google.com/file/d/1r496Dm9oHpLnyUlZxu1JhATGeFpCPhC-/view?usp=sharing"
        }
    ],
    education: [
        {
            institution: "Lovely Professional University",
            degree: "Bachelor of Technology, Computer Science and Engineering",
            score: "CGPA: 7.61",
            date: "Aug' 23 - Present",
            location: "Phagwara, Punjab"
        },
        {
            institution: "Cambridge Senior Secondary School",
            degree: "Intermediate (PCM)",
            score: "Percentage: 75.4%",
            date: "Mar' 20 - May' 22",
            location: "Buxar, Bihar"
        },
        {
            institution: "St. Paul's School",
            degree: "Matriculation",
            score: "Percentage: 80%",
            date: "Mar' 18 - May' 20",
            location: "Sasaram, Bihar"
        }
    ],
    achievements: [
        {
            title: "Elite certification in NPTEL Cloud Computing (Top 5% nationally)",
            issuer: "NPTEL",
            date: "Nov' 25",
            icon: "fa-trophy",
            link: "https://drive.google.com/file/d/1E1tReVaIweUUVmEV_a54uNAe1_DRKx2F/view?usp=sharing"
        },
        {
            title: "100-Day Streak on LeetCode",
            issuer: "LeetCode",
            date: "Jan' 26",
            icon: "fa-fire",
            link: "https://leetcode.com/u/rajdikshant03/",
            description: "Maintained a 100-day daily problem-solving streak on LeetCode, showcasing consistency and dedication."
        },
        {
            title: "150+ LeetCode Questions Solved",
            issuer: "LeetCode",
            date: "Jan' 26",
            icon: "fa-lightbulb",
            link: "https://leetcode.com/u/rajdikshant03/",
            description: "Solved 150+ coding questions on LeetCode, strengthening problem-solving and algorithmic thinking."
        }
    ],
    extracurricular: [
        {
            type: "SUMMER TRAINING",
            title: "Full Stack (MERN) with Gen AI",
            date: "Jun' 25 – Jul' 25",
            subtitle: "W3Grads (Professional Training Platform)",
            link: "https://drive.google.com/file/d/1U_QEEjbyWjVe4yeNgDKXsWoLF0MrGd6a/view?usp=sharing",
            description: [
                "Gained hands-on experience in full-stack web development using the MERN stack (MongoDB, Express.js, React.js, Node.js) for building scalable applications.",
                "Learnt to integrate Generative AI models and APIs for enhancing application functionality and user interaction.",
                "Developed strong skills in frontend-backend integration, API design, and AI-driven feature implementation."
            ]
        },
        {
            type: "VOLUNTEERING",
            title: "Nayee Asha NGO",
            date: "Jul' 24",
            subtitle: "Volunteer",
            link: "https://drive.google.com/file/d/1Ajw89wcgua4oMUDUJH2B34ouPXzk8xX_/view?usp=sharing",
            description: [
                "Volunteered in a NGO to help out minorities in Ara, Bihar."
            ]
        },
        {
            type: "HACKATHON",
            title: "Binary Blitz Hackathon",
            date: "Mar' 24",
            subtitle: "Participant",
            link: "https://drive.google.com/file/d/1YuPb_UB8kAE5jZGRt97hyYeDQm_Bzv4J/view?usp=sharing",
            description: [
                "Participated and qualified for the 1st round of a Binary Blitz Hackathon in LPU."
            ]
        }
    ]
};

// --- DOM Population Functions ---

function populateSkills() {
    const mainContainer = document.getElementById("skills-container");
    const resumeContainer = document.getElementById("resume-skills-container");
    
    let mainHtml = "";
    let resumeHtml = `<div style="display: flex; flex-direction: column; gap: 1rem;">`;
    
    for (const [category, skillsList] of Object.entries(portfolioData.skills)) {
        let iconClass = "fa-code";
        if (category === "Frontend") iconClass = "fa-desktop";
        else if (category === "Backend") iconClass = "fa-server";
        else if (category === "Core Languages") iconClass = "fa-terminal";
        else if (category === "Database & Tools") iconClass = "fa-database";
        else if (category === "Soft Skills") iconClass = "fa-users";

        const tagElements = skillsList.map(skill => `<span class="skill-tag">${skill}</span>`).join("");
        const resumeTagElements = skillsList.map(skill => `<span style="display:inline-block; padding:0.3rem 0.8rem; background:rgba(255,255,255,0.05); border-radius:4px; font-size:0.85rem; border:1px solid rgba(255,255,255,0.1);">${skill}</span>`).join("");
        
        mainHtml += `
            <div class="glass-card skill-category">
                <h3><i class="fas ${iconClass}"></i> ${category}</h3>
                <div class="skill-tags">
                    ${tagElements}
                </div>
            </div>
        `;
        
        resumeHtml += `
            <div class="resume-item" style="border-left-color: var(--accent-1);">
                <div class="resume-item-header">
                    <h3 class="resume-item-title"><i class="fas ${iconClass}" style="color:var(--accent-1); margin-right:0.5rem;"></i> ${category}</h3>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem;">
                    ${resumeTagElements}
                </div>
            </div>
        `;
    }
    resumeHtml += `</div>`;
    
    if (mainContainer) mainContainer.innerHTML = mainHtml;
    if (resumeContainer) {
        resumeContainer.className = ""; // Remove grid class for list layout
        resumeContainer.innerHTML = resumeHtml;
    }
}

function populateProjects() {
    const mainContainer = document.getElementById("projects-container");
    const resumeContainer = document.getElementById("resume-projects-container");
    
    let mainHtml = "";
    let resumeHtml = "";
    
    portfolioData.projects.forEach(project => {
        const descElements = project.description.map(item => `<li>${item}</li>`).join("");
        const techElements = project.techStack.map(tech => `<span>#${tech}</span>`).join("");
        const resumeTechElements = project.techStack.join(", ");
        
        mainHtml += `
            <div class="glass-card project-card">
                <div class="project-header">
                    <i class="fas ${project.icon} project-icon"></i>
                    <div class="project-links">
                        <a href="${project.link}" target="_blank" aria-label="Github"><i class="fab fa-github"></i></a>
                    </div>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <div class="project-date">${project.date}</div>
                <div class="project-desc">
                    <ul>
                        ${descElements}
                    </ul>
                </div>
                <div class="project-tech">
                    ${techElements}
                </div>
            </div>
        `;
        
        resumeHtml += `
            <div class="resume-item">
                <div class="resume-item-header">
                    <div>
                        <div class="resume-item-type">PROJECT</div>
                        <h3 class="resume-item-title">${project.title} <a href="${project.link}" target="_blank" style="font-size:0.9rem; margin-left:0.5rem;"><i class="fab fa-github"></i></a></h3>
                    </div>
                    <div class="resume-item-date">${project.date}</div>
                </div>
                <ul class="resume-item-desc" style="margin-top:0.8rem;">
                    ${descElements}
                </ul>
                <div class="resume-item-tech"><strong>Tech Stack:</strong> ${resumeTechElements}</div>
            </div>
        `;
    });
    
    if (mainContainer) mainContainer.innerHTML = mainHtml;
    if (resumeContainer) {
        resumeContainer.className = ""; // Remove grid
        resumeContainer.innerHTML = resumeHtml;
    }
}

function populateExperience() {
    const container = document.getElementById("experience-container");
    
    portfolioData.experience.forEach(exp => {
        const descElements = exp.description.map(item => `<li>${item}</li>`).join("");
        let titleHtml = exp.link 
            ? `<a href="${exp.link}" target="_blank" style="color: inherit; text-decoration: none; transition: color 0.3s;" onmouseover="this.style.color='var(--accent-1)'" onmouseout="this.style.color='inherit'">${exp.role} <i class="fas fa-external-link-alt" style="font-size: 0.8rem; margin-left: 0.3rem;"></i></a>` 
            : exp.role;
        
        container.innerHTML += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="glass-card timeline-content">
                    <div class="timeline-date">${exp.date}</div>
                    <h3 class="project-title">${titleHtml}</h3>
                    <h4 style="color: var(--accent-1); margin-bottom: 1rem;">${exp.company}</h4>
                    <div class="project-desc">
                        <ul>
                            ${descElements}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    });
}

function populateCertifications() {
    const mainContainer = document.getElementById("certifications-container");
    const resumeContainer = document.getElementById("resume-certificates-container");
    
    let mainHtml = "";
    let resumeHtml = "";
    
    portfolioData.certifications.forEach(cert => {
        let descHtml = cert.description ? `<p style="margin-top: 1rem; color: var(--text-secondary); font-size: 0.95rem;">${cert.description}</p>` : "";
        let resumeDescHtml = cert.description ? `<p class="resume-item-desc" style="margin-top:0.5rem;">${cert.description}</p>` : "";
        let titleHtml = cert.link 
            ? `<a href="${cert.link}" target="_blank" style="color: inherit; text-decoration: none; transition: color 0.3s;" onmouseover="this.style.color='var(--accent-1)'" onmouseout="this.style.color='inherit'">${cert.title} <i class="fas fa-external-link-alt" style="font-size: 0.8rem; margin-left: 0.3rem;"></i></a>` 
            : cert.title;
        let resumeTitleHtml = cert.link
            ? `<a href="${cert.link}" target="_blank" style="color: inherit; text-decoration: none; transition: color 0.3s;" onmouseover="this.style.color='var(--accent-1)'" onmouseout="this.style.color='inherit'"><i class="fas ${cert.icon}" style="color:var(--accent-3); margin-right:0.5rem;"></i> ${cert.title} <i class="fas fa-external-link-alt" style="font-size: 0.8rem; margin-left: 0.3rem;"></i></a>`
            : `<i class="fas ${cert.icon}" style="color:var(--accent-3); margin-right:0.5rem;"></i> ${cert.title}`;
        
        mainHtml += `
            <div class="glass-card cert-card" style="align-items: flex-start; flex-direction: column;">
                <div style="display: flex; align-items: center; gap: 1rem; width: 100%;">
                    <i class="fas ${cert.icon} cert-icon"></i>
                    <div class="cert-info" style="flex: 1;">
                        <h4>${titleHtml}</h4>
                        <div style="color: var(--accent-2); font-size: 0.85rem; display: flex; justify-content: space-between;">
                            <span>${cert.issuer}</span>
                            <span>${cert.date}</span>
                        </div>
                    </div>
                </div>
                ${descHtml}
            </div>
        `;
        
        resumeHtml += `
            <div class="resume-item" style="border-left-color: var(--accent-3);">
                <div class="resume-item-header">
                    <div>
                        <div class="resume-item-type">${cert.issuer}</div>
                        <h3 class="resume-item-title">${resumeTitleHtml}</h3>
                    </div>
                    <div class="resume-item-date">${cert.date}</div>
                </div>
                ${resumeDescHtml}
            </div>
        `;
    });
    
    if (mainContainer) mainContainer.innerHTML = mainHtml;
    if (resumeContainer) {
        resumeContainer.className = ""; // Remove grid
        resumeContainer.innerHTML = resumeHtml;
    }
}

function populateAchievements() {
    const container = document.getElementById("achievements-container");
    
    portfolioData.achievements.forEach(ach => {
        let descHtml = ach.description ? `<p style="margin-top: 1rem; color: var(--text-secondary); font-size: 0.95rem;">${ach.description}</p>` : "";
        let titleHtml = ach.link 
            ? `<a href="${ach.link}" target="_blank" style="color: inherit; text-decoration: none; transition: color 0.3s;" onmouseover="this.style.color='var(--accent-1)'" onmouseout="this.style.color='inherit'">${ach.title} <i class="fas fa-external-link-alt" style="font-size: 0.8rem; margin-left: 0.3rem;"></i></a>` 
            : ach.title;
        container.innerHTML += `
            <div class="glass-card cert-card" style="align-items: flex-start; flex-direction: column;">
                <div style="display: flex; align-items: center; gap: 1rem; width: 100%;">
                    <div style="width: 45px; height: 45px; border-radius: 50%; background: rgba(139, 92, 246, 0.1); display: flex; align-items: center; justify-content: center;">
                        <i class="fas ${ach.icon} cert-icon" style="font-size: 1.5rem;"></i>
                    </div>
                    <div class="cert-info" style="flex: 1;">
                        <h4>${titleHtml}</h4>
                        <div style="color: var(--accent-2); font-size: 0.85rem; display: flex; justify-content: space-between;">
                            <span>${ach.issuer}</span>
                            <span>${ach.date}</span>
                        </div>
                    </div>
                </div>
                ${descHtml}
            </div>
        `;
    });
}

function populateEducation() {
    const mainContainer = document.getElementById("education-container");
    const resumeContainer = document.getElementById("resume-education-container");
    
    let mainHtml = "";
    let resumeHtml = "";
    
    portfolioData.education.forEach(edu => {
        mainHtml += `
            <div class="glass-card edu-card">
                <div class="edu-header">
                    <div class="edu-institution">${edu.institution}</div>
                </div>
                <h4 style="color: white; margin-bottom: 0.5rem;">${edu.degree}</h4>
                <p style="color: var(--text-secondary); margin-bottom: 0.5rem;">${edu.score}</p>
                <div class="edu-date">
                    <i class="far fa-calendar-alt"></i> ${edu.date} <br>
                    <i class="fas fa-map-marker-alt"></i> ${edu.location}
                </div>
            </div>
        `;
        
        resumeHtml += `
            <div class="resume-item" style="border-left-color: #10b981;">
                <div class="resume-item-header">
                    <div>
                        <div class="resume-item-type" style="color:#10b981;">EDUCATION</div>
                        <h3 class="resume-item-title">${edu.institution}</h3>
                    </div>
                    <div class="resume-item-date">${edu.date}</div>
                </div>
                <div class="resume-item-subtitle" style="margin-bottom:0.5rem; color:white;">${edu.degree}</div>
                <div style="color:var(--text-secondary); font-size:0.85rem; display:flex; justify-content:space-between;">
                    <span><i class="fas fa-bullseye"></i> ${edu.score}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${edu.location}</span>
                </div>
            </div>
        `;
    });
    
    if (mainContainer) mainContainer.innerHTML = mainHtml;
    if (resumeContainer) {
        resumeContainer.className = ""; // Remove grid
        resumeContainer.innerHTML = resumeHtml;
    }
}

function populateExtracurricular() {
    const container = document.getElementById("extracurricular-container");
    if(!container) return;
    
    portfolioData.extracurricular.forEach(item => {
        const descElements = item.description.map(desc => `<li>${desc}</li>`).join("");
        const techElement = item.techStack ? `<div class="resume-item-tech"><strong>Tech:</strong> ${item.techStack}</div>` : "";
        let titleHtml = item.link 
            ? `<a href="${item.link}" target="_blank" style="color: inherit; text-decoration: none; transition: color 0.3s;" onmouseover="this.style.color='var(--accent-1)'" onmouseout="this.style.color='inherit'">${item.title} <i class="fas fa-external-link-alt" style="font-size: 0.8rem; margin-left: 0.3rem;"></i></a>` 
            : item.title;
        
        container.innerHTML += `
            <div class="resume-item">
                <div class="resume-item-header">
                    <div>
                        <div class="resume-item-type">${item.type}</div>
                        <h3 class="resume-item-title">${titleHtml}</h3>
                    </div>
                    <div class="resume-item-date">${item.date}</div>
                </div>
                <div class="resume-item-subtitle">${item.subtitle}</div>
                <ul class="resume-item-desc">
                    ${descElements}
                </ul>
                ${techElement}
            </div>
        `;
    });
}

function initResumeTabs() {
    const tabs = document.querySelectorAll('.resume-tab');
    const panes = document.querySelectorAll('.resume-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));
            
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            if(targetPane) targetPane.classList.add('active');
        });
    });
}

// --- Interactions and Animations ---

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });
}

function initNavbar() {
    const navbar = document.getElementById("navbar");
    
    // Scroll effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Active Link Highlighting
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });
}

// Mobile Menu functionality
document.querySelector(".mobile-menu-btn").addEventListener("click", () => {
    const navLinks = document.querySelector(".nav-links");
    if(navLinks.style.display === "flex") {
         navLinks.style.display = "none";
    } else {
         navLinks.style.display = "flex";
         navLinks.style.flexDirection = "column";
         navLinks.style.position = "absolute";
         navLinks.style.top = "100%";
         navLinks.style.left = "0";
         navLinks.style.width = "100%";
         navLinks.style.background = "rgba(13, 15, 23, 0.95)";
         navLinks.style.padding = "2rem";
         navLinks.style.backdropFilter = "blur(10px)";
         navLinks.style.borderBottom = "1px solid var(--glass-border)";
    }
});


document.getElementById('current-year').textContent = new Date().getFullYear();

// --- Initialization ---

document.addEventListener("DOMContentLoaded", () => {
    populateSkills();
    populateProjects();
    populateExperience();
    populateCertifications();
    populateAchievements();
    populateEducation();
    populateExtracurricular();
    
    initNavbar();
    initAdvancedDynamics();
    initResumeTabs();
    
    // Small delay to allow DOM to populate before initializing scroll animations
    setTimeout(() => {
        initScrollAnimations();
        initTiltEffect();
    }, 100);
});

function initAdvancedDynamics() {
    // Typed.js
    if(document.getElementById("typed-text")) {
        new Typed("#typed-text", {
            strings: ["Software Engineer", "MERN Stack Developer", "Full-Stack Enthusiast"],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });
    }

    // Scroll Progress
    const progressBar = document.getElementById("scroll-progress");
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if(progressBar) progressBar.style.width = scrolled + "%";
    });

    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });

        const hoverElements = document.querySelectorAll('a, button, .glass-card, .btn');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-active'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));
        });
    }

    // Particles Background
    initParticles();
}

function initParticles() {
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("tsparticles", {
            fpsLimit: 60,
            interactivity: {
                detectsOn: "window",
                events: {
                    onHover: { enable: true, mode: "grab" },
                    resize: true
                },
                modes: {
                    grab: { distance: 150, links: { opacity: 0.5 } }
                }
            },
            particles: {
                color: { value: "#ffffff" },
                links: {
                    color: "#3b82f6",
                    distance: 150,
                    enable: true,
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: { default: "bounce" },
                    random: false,
                    speed: 1,
                    straight: false
                },
                number: {
                    density: { enable: true, area: 800 },
                    value: 50
                },
                opacity: { value: 0.3 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 2 } }
            },
            detectRetina: true
        });
    }
}

function initTiltEffect() {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".glass-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2
        });
    }
}
