export const portfolioData = {
    personalInfo: {
        name: "Lakhan Reddy",
        title: "Java Full Stack Developer & Software Engineer",
        email: "lakhanreddy777@gmail.com",
        phone: "+918767854849",
        location: "Pune, India",
        social: [
            { name: "GitHub", url: "https://github.com/LNR-777", icon: "FaGithub" },
            { name: "LinkedIn", url: "https://www.linkedin.com/in/lakhan-reddy-41104024b/", icon: "FaLinkedin" },
        ],
        summary: "Software Engineer (2024 graduate) with 8 months of internship experience designing, developing, and validating backend software using Java and Spring Boot. Built and tested 10+ REST APIs for a live product, managed MySQL databases, and collaborated with cross-functional teams. Familiar with Git-based source code management, API design, debugging, and technical documentation."
    },
    experience: [
        {
            role: "Java Full Stack Developer Intern",
            company: "Profound Edutech Pvt Ltd, Pune",
            period: "Jul 2024 - Feb 2025",
            description: [
                "Designed, developed, and validated 10+ REST APIs using Java and Spring Boot for a live learning platform.",
                "Built MySQL schemas for user, course, and enrollment modules with proper relationships and query optimization.",
                "Tested all APIs using Postman — wrote collections covering status codes, response body, and edge cases.",
                "Assisted in debugging and triaging backend issues to improve application performance and reliability.",
                "Collaborated with frontend engineers on API contracts, integration issues, and technical documentation."
            ]
        },
        {
            role: "Java Developer Intern",
            company: "Oza Robotics and Information Technology",
            period: "Mar 2023 - Apr 2023",
            description: [
                "Worked on Core Java fundamentals — OOP, exception handling, collections — and built small applications to apply concepts."
            ]
        }
    ],
    education: [
        {
            institution: "Navsahyadri Group of Institutions Faculty of Engineering, Pune",
            degree: "BE - Computer Science And Engineering",
            period: "2020 - 2024",
            score: "CGPA - 7.01",
            details: ["Data Structures", "DBMS", "Operating Systems", "Computer Networks", "OOP with Java"]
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
            title: "Master Diploma in Java Full Stack Development",
            issuer: "Profound Edutech",
            year: "2024",
            description: [
                "Gained hands-on experience in Core Java, OOPs concepts, Collections, Exception Handling, and Multithreading.",
                "Worked on JDBC, Servlets, JSP, and basics of Spring Boot for backend development.",
                "Learned SQL and database integration with Java applications.",
                "Exposure to HTML, CSS, Javascript, React JS for frontend Basics.",
                "Learned the basics of AWS deployment and CI/CD pipelines for real-world application delivery."
            ]
        },
        {
            title: "Oracle Cloud Infrastructure DevOps Professional",
            issuer: "Oracle",
            year: "2025",
            description: [
                "Configuring and Managing Continuous Integration and Continuous Delivery (CI/CD).",
                "Using Code and Templates for Provisioning and Configuring Infrastructure."
            ]
        }
    ],
    skills: {
        technical: [
            {
                category: "Languages",
                items: ["Java (OOP, Collections, Multithreading, Exception Handling)", "SQL"]
            },
            {
                category: "Backend",
                items: ["Spring Boot", "Spring MVC", "Spring Security", "REST API Design", "JPA/Hibernate", "JDBC"]
            },
            {
                category: "Database",
                items: ["MySQL (schema design, joins, indexing, query optimization)"]
            },
            {
                category: "Tools",
                items: ["Git", "GitHub", "Postman", "Maven", "Docker"]
            },
            {
                category: "Concepts",
                items: ["Data Structures & Algorithms", "OOP Design Patterns", "MVC Architecture", "Microservices (concepts)"]
            }
        ],
        soft: [
            "Problem Solving", "Team Collaboration", "Time Management"
        ]
    },
    projects: [
        {
            title: "StratoShop",
            period: "Feb 2026 - Present",
            description: "Cloud-native full-stack backend e-commerce platform built with Java, Spring Boot microservices, and DevOps automation.",
            techStack: ["Java 17", "Spring Boot", "Spring Cloud Gateway", "Eureka Discovery Server", "Spring Security", "JWT", "MySQL", "Docker", "Kubernetes"],
            details: [
                "Architected a microservices-based system split into Eureka discovery server, Spring Cloud Gateway, and separate backend services (user, product, order).",
                "Secured routes and services using JWT authentication and Spring Security for secure endpoints.",
                "Created Docker Compose configurations for local multi-service orchestration and Kubernetes manifests for production-ready deployments."
            ],
            gitUrl: "https://github.com/LNR-777/StratoShop"
        },
        {
            title: "E-Commerce Web Application",
            period: "Jan 2024 - Mar 2024",
            description: "Full-stack e-commerce application built using Spring Boot, Thymeleaf, MySQL, and Spring Security with admin, product, cart, and order management.",
            techStack: ["Java", "Spring Boot", "JPA/Hibernate", "MySQL", "REST APIs"],
            details: [
                "Built backend modules for product, cart, order, and user authentication with role-based access control.",
                "Optimized product search using LIKE indexing — reduced response time from ~600ms to ~150ms on 500+ records.",
                "Designed a normalized MySQL schema across 6 tables with foreign key constraints."
            ],
            gitUrl: "https://github.com/LNR-777/E_commerceApplication"
        },
        {
            title: "Employee Leave Management System",
            period: "Dec 2025 - Feb 2026",
            description: "Built a full-stack employee leave management application using Spring Boot, MySQL, HTML, CSS, JavaScript, and Spring Security.",
            techStack: ["Java", "Spring Boot", "Spring Security", "MySQL", "REST APIs"],
            details: [
                "Developed a role-based leave system — employees apply, managers approve or reject with comments.",
                "Secured login with Spring Security; separate dashboards per role with data isolation.",
                "Automated email alerts on leave status changes using JavaMailSender."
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
