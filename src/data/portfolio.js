export const portfolioData = {
    personalInfo: {
        name: "Lakhan Reddy",
        title: "Software Engineer | Java Full Stack Developer",
        email: "lakhanreddy777@gmail.com",
        phone: "+918767854849",
        location: "Pune, Maharashtra",
        social: [
            { name: "GitHub", url: "https://github.com/LNR-777", icon: "FaGithub" },
            { name: "LinkedIn", url: "https://www.linkedin.com/in/lakhan-reddy-41104024b/", icon: "FaLinkedin" },
        ],
        summary: "Software Engineer (2024 graduate) with 8 months of internship experience building and shipping REST APIs using Java and Spring Boot for a live learning platform. Strong foundation in object-oriented programming, relational databases, and full stack web fundamentals (HTML, CSS, JavaScript). Currently building a microservices-based e-commerce platform using Spring Cloud, Docker, and Spring Security. Eager to contribute across the application stack and grow within a collaborative engineering team."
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
            institution: "Navsahyadri Group of Institutions, Pune",
            degree: "B.E. Computer Engineering",
            period: "2020 - 2024",
            score: "CGPA - 7.01"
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
        categories: {
            languages: ["Java", "SQL", "HTML", "CSS", "JavaScript"],
            backend: ["Spring Boot", "Spring MVC", "Spring Security", "Spring Cloud Gateway", "Eureka", "RESTful APIs", "JPA/Hibernate", "JWT"],
            database: ["MySQL", "Database Design", "Query Optimization", "Indexing"],
            devopsAndTools: ["Docker", "Docker Compose", "GitHub Copilot", "Codex", "Postman", "Maven", "AWS EC2", "Git", "GitHub"],
            concepts: ["Data Structures & Algorithms", "Object-Oriented Programming", "SDLC", "Design Patterns", "Microservices Architecture", "Secure Coding Practices"]
        },
        soft: [
            "Problem Solving", "Team Collaboration", "Time Management", "Technical Documentation"
        ]
    },
    projects: [
        {
            title: "StratoShop — Microservices E-Commerce Platform",
            period: "Nov 2025 - Present",
            description: "Architected and built a microservices-based e-commerce platform using Spring Cloud, Spring Security, and Docker.",
            techStack: ["Java", "Spring Boot", "Spring Cloud Gateway", "Eureka", "Spring Security", "Docker", "MySQL"],
            details: [
                "Architected a system with 5 independent Spring Boot services (user, product, order, API gateway, Eureka discovery), each with its own MySQL database.",
                "Implemented Spring Cloud Gateway for centralized routing and Eureka for service discovery across all backend services.",
                "Secured all services with JWT-based authentication via Spring Security; containerized with Docker Compose for local multi-service orchestration."
            ],
            gitUrl: "https://github.com/LNR-777/StratoShop"
        },
        {
            title: "E-Commerce Web Application",
            period: "Aug 2024 - Nov 2024",
            description: "Developed full stack backend modules for product, cart, order, and user authentication with role-based access control.",
            techStack: ["Java", "Spring Boot", "JPA/Hibernate", "MySQL", "REST APIs"],
            details: [
                "Developed full stack backend modules for product, cart, order, and user authentication with role-based access control.",
                "Optimized product search with LIKE indexing — cut response time from ~600ms to ~150ms; built a normalized 6-table schema."
            ],
            gitUrl: "https://github.com/LNR-777/E_commerceApplication"
        },
        {
            title: "Employee Leave Management System",
            period: "Feb 2025 - May 2025",
            description: "Built role-based leave management system using Spring Boot, Spring Security, MySQL, and JavaMailSender.",
            techStack: ["Java", "Spring Boot", "Spring Security", "MySQL", "REST APIs"],
            details: [
                "Built a role-based leave management system with separate employee and manager workflows and data isolation.",
                "Secured the app with Spring Security (RBAC) and automated email alerts on leave status changes via JavaMailSender."
            ],
            gitUrl: "https://github.com/LNR-777/employee-leave-management"
        },
        {
            title: "ATM Simulator System",
            period: "Jun 2023 - Nov 2023",
            description: "Created an ATM Simulator System using Core Java (Swing & AWT) and MySQL.",
            techStack: ["Core Java", "Swing", "AWT", "MySQL"],
            details: [
                "Designed desktop GUI application simulating opening bank accounts, deposits, withdrawals, mini-statements, and PIN changes."
            ],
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
