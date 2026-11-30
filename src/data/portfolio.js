export const portfolioData = {
    personalInfo: {
        name: "Lakhan Reddy",
        title: "Software Engineer | Technical & Application Support",
        email: "lakhanreddy777@gmail.com",
        phone: "+91 87678 54849",
        location: "Pune, Maharashtra",
        social: [
            { name: "GitHub", url: "https://github.com/LNR-777", icon: "FaGithub" },
            { name: "LinkedIn", url: "https://www.linkedin.com/in/lakhan-reddy-41104024b/", icon: "FaLinkedin" },
        ],
        summary: "2024 Computer Engineering graduate with 8 months of internship experience at Profound Edutech building, testing, and optimizing REST APIs for a live learning platform. Through my internship and projects like StratoShop, I've worked across the full lifecycle—designing MySQL schemas, cutting slow query response times from ~600ms to ~150ms, securing services with JWT, and running multi-service setups in Docker and Linux. Alongside Software Engineering, I'm open to Technical and Application Support roles where hands-on debugging, networking, OS diagnostics, and clear root cause analysis matter."
    },
    experience: [
        {
            role: "Java Full Stack Developer Intern",
            company: "Profound Edutech Pvt Ltd, Pune",
            period: "Jul 2024 - Feb 2025",
            description: [
                "Built and validated 10+ REST APIs for a live learning platform covering user management, course access, and enrollment workflows.",
                "Optimized MySQL queries using LIKE indexing — reduced API response time by 75% (from ~600ms to ~150ms) on 500+ records.",
                "Designed database schemas for user, course, and enrollment modules with proper relationships and foreign key constraints.",
                "Performed end-to-end API testing using Postman; collaborated cross-functionally and maintained technical documentation."
            ]
        },
        {
            role: "Java Developer Intern",
            company: "Oza Robotics and Information Technology",
            period: "Mar 2023 - Apr 2023",
            description: [
                "Strengthened Core Java skills — OOP, exception handling, collections — and built small applications to apply concepts."
            ]
        }
    ],
    education: [
        {
            institution: "Navsahyadri Group of Institute College of Engineering, Pune",
            degree: "B.E. Computer Engineering",
            period: "2020 - 2024"
        },
        {
            institution: "Shree Anantpal Nutan Vidyalaya Shirur Anantpal",
            degree: "HSC - Science",
            period: "2019 - 2020",
            score: "Percentage - 77.08%"
        },
        {
            institution: "Shree Anantpal Nutan Vidyalaya Shirur Anantpal",
            degree: "SSC",
            period: "2017 - 2018",
            score: "Percentage - 87%"
        }
    ],
    certifications: [
        {
            title: "Oracle Cloud Infrastructure DevOps Professional",
            issuer: "Oracle",
            year: "2025",
            description: [
                "Validates understanding of OCI DevOps service CI/CD pipelines, infrastructure as code, and deployment strategies.",
                "Covers automating software releases and managing application environments."
            ]
        },
        {
            title: "Oracle Cloud Infrastructure AI Foundation Associate",
            issuer: "Oracle",
            year: "2025",
            description: [
                "Validates foundational knowledge of Artificial Intelligence, Machine Learning, and OCI AI services.",
                "Covers core concepts of generative AI, large language models, and AI workloads on OCI."
            ]
        },
        {
            title: "Full Stack Java Development",
            issuer: "Profound Edutech",
            year: "2024",
            description: [
                "Comprehensive training covering Core Java, OOPs concepts, Collections, Exception Handling, Multithreading, Servlets, Spring Boot, SQL, and Frontend Basics."
            ]
        }
    ],
    skills: {
        highlightedCore: [
            { name: "Linux", tag: "CLI, Logs & Process Diagnostics" },
            { name: "Java & Spring Boot", tag: "REST APIs & Microservices" },
            { name: "Technical Support & RCA", tag: "Incident Triage & Debugging" },
            { name: "MySQL", tag: "Schema & Query Optimization" },
            { name: "Networking", tag: "TCP/IP, DNS, HTTP/S, Ports" },
            { name: "Docker", tag: "Multi-Service Containers" }
        ],
        categories: {
            technicalSupportAndSystems: [
                "Linux (CLI, Logs, Permissions, Processes)",
                "Windows OS Troubleshooting & Diagnostics",
                "Computer Networking (TCP/IP, DNS, HTTP/S, Ports)",
                "Root Cause Analysis (RCA)",
                "API Debugging (Postman / curl)",
                "SQL Query Diagnostics (EXPLAIN & Indexing)",
                "Docker Container Troubleshooting",
                "Incident Documentation & Runbooks"
            ],
            backendAndMicroservices: [
                "Java",
                "Spring Boot",
                "Spring MVC",
                "Spring Security",
                "Spring Cloud Gateway",
                "Eureka Service Discovery",
                "RESTful APIs",
                "JPA / Hibernate",
                "JWT Authentication"
            ],
            databasesAndDevOps: [
                "MySQL",
                "Database Design & Indexing",
                "Docker",
                "Docker Compose",
                "AWS EC2",
                "Maven",
                "Git & GitHub",
                "HTML / CSS / JavaScript"
            ],
            concepts: [
                "Microservices Architecture",
                "Object-Oriented Programming",
                "Data Structures & Algorithms",
                "SDLC",
                "Design Patterns",
                "Secure Coding Practices"
            ]
        },
        secondary: [
            { name: "Python", note: "Scripting & Fundamentals" },
            { name: "Excel", note: "Data Analysis & Reporting" },
            { name: "Prompt Engineering", note: "Structured LLM Workflows" },
            { name: "LLM & AI Basics", note: "Core Concepts & OCI AI Foundations" },
            { name: "Data Fundamentals", note: "JSON, CSV & Relational Data" }
        ],
        soft: [
            "Root Cause Analysis",
            "Incident Triage & Communication",
            "Technical Documentation",
            "Problem Solving",
            "Team Collaboration"
        ]
    },
    projects: [
        {
            title: "StratoShop — Microservices E-Commerce Platform",
            period: "Nov 2025 - Present",
            roleBadge: "Microservices",
            description: "Architected and built a 5-service Spring Boot microservices e-commerce platform with Spring Cloud Gateway, Eureka, JWT security, and Docker Compose.",
            techStack: ["Java", "Spring Boot", "Spring Cloud Gateway", "Eureka", "Spring Security", "Docker", "MySQL", "Linux"],
            details: [
                "Architected 5 independent Spring Boot services (user, product, order, API gateway, Eureka discovery), each with an isolated MySQL database.",
                "Implemented Spring Cloud Gateway for centralized routing and Eureka for dynamic service discovery across backend services.",
                "Secured all services with stateless JWT authentication via Spring Security and orchestrated local deployment with Docker Compose."
            ],
            supportHighlights: [
                "Gateway 503 Triage: Diagnosing service-to-service routing failures by verifying Eureka registry heartbeats, Docker network DNS, and container health.",
                "Auth 401/403 Debugging: Tracing JWT token expiration, signing key mismatches, and Spring Security filter-chain rejections via Postman and service logs.",
                "Container & DB Diagnostics: Inspecting `docker compose logs`, MySQL connection pool readiness, and port bindings in Linux/local environments."
            ],
            media: [],
            gitUrl: "https://github.com/LNR-777/StratoShop"
        },
        {
            title: "E-Commerce Web Application",
            period: "Aug 2024 - Nov 2024",
            roleBadge: "Backend + SQL Performance",
            description: "Full stack backend modules for product, cart, order, and user authentication with role-based access control and indexed search.",
            techStack: ["Java", "Spring Boot", "JPA/Hibernate", "MySQL", "REST APIs"],
            details: [
                "Developed backend modules for product catalog, cart, order lifecycle, and user authentication with role-based access control.",
                "Designed a normalized 6-table relational schema with foreign key constraints and clean entity relationships."
            ],
            supportHighlights: [
                "Performance RCA: Identified slow product search endpoints (~600ms) and optimized MySQL queries using indexing — cutting latency by 75% to ~150ms.",
                "End-to-End API Validation: Built Postman test collections covering status codes (200/400/401/404/500) and payload validation."
            ],
            media: [],
            gitUrl: "https://github.com/LNR-777/E_commerceApplication"
        },
        {
            title: "Employee Leave Management System",
            period: "Feb 2025 - May 2025",
            roleBadge: "RBAC + Automated Alerts",
            description: "Role-based leave management system built with Spring Boot, Spring Security, MySQL, and automated SMTP email notifications.",
            techStack: ["Java", "Spring Boot", "Spring Security", "MySQL", "REST APIs"],
            details: [
                "Implemented separate employee and manager approval workflows with strict role-based data isolation.",
                "Secured endpoints using Spring Security (RBAC) and automated leave status notifications via JavaMailSender."
            ],
            supportHighlights: [
                "SMTP & Notification Troubleshooting: Validated JavaMailSender configuration, app-password auth, and error handling for failed mail delivery.",
                "Access Control Verification: Audited role permissions to prevent unauthorized cross-user leave approvals."
            ],
            media: [],
            gitUrl: "https://github.com/LNR-777/employee-leave-management"
        },
        {
            title: "ATM Simulator System",
            period: "Jun 2023 - Nov 2023",
            roleBadge: "Core Java + JDBC",
            description: "Desktop GUI banking simulator using Core Java (Swing & AWT) and MySQL for account management and transactions.",
            techStack: ["Core Java", "Swing", "AWT", "MySQL"],
            details: [
                "Designed desktop GUI application simulating account opening, deposits, withdrawals, mini-statements, and PIN changes.",
                "Persisted transaction history and account balances in MySQL using structured exception handling."
            ],
            supportHighlights: [
                "Input & State Validation: Handled invalid PIN attempts, insufficient balance edge cases, and JDBC connection exception recovery."
            ],
            media: [],
            gitUrl: "https://github.com/LNR-777/atmSimulator"
        }
    ],
    dailyWork: [
        {
            title: "Java DSA Practice",
            description: "A collection of Data Structures and Algorithms problems solved in Java while preparing for coding interviews and improving problem-solving skills. Includes clean code, optimized approaches, and topic-wise practice.",
            techStack: ["Java", "Data Structures", "Algorithms", "Problem Solving"],
            gitUrl: "https://github.com/LNR-777/java-dsa-practice",
            type: "Interview Prep",
            language: "Java",
            updatedAt: "Jun 2026"
        },
        {
            title: "Backend Engineering Notes",
            description: "Backend engineering concepts, Spring Boot notes, REST APIs, database design, and security fundamentals learned during backend development practice.",
            techStack: ["Spring Boot", "REST APIs", "Database Design", "Spring Security"],
            gitUrl: "https://github.com/LNR-777/backend-engineering-notes",
            type: "Learning Notes",
            language: "Markdown",
            updatedAt: "Jun 2026"
        }
    ]
};
