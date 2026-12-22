import { nabil, mehdi, medbr, profile, khalil } from "@assets";

export const navLinks = [
  { id: "projects", title: "Projects" },
  { id: "work", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "about", title: "About" },
  { id: "linkedin", title: "Writing" },
  { id: "contact", title: "Contact" },
];

export const skillGroups = [
  { name: "Backend", icon: "code", category: "backend", items: ["C#", ".NET 10", "ASP.NET Core", "REST APIs", "Node.js", "Python", "Java"] },
  { name: "Frontend", icon: "display", category: "frontend", items: ["Angular", "TypeScript", "React", "JavaScript", "Vue.js", "Blazor", "HTML", "CSS", "Figma"] },
  { name: "AI & developer tools", icon: "terminal", category: "ai", items: ["Generative AI", "Mistral", "Visual Studio extensions (VSIX)", "Roslyn", "MSBuild"] },
  { name: "Cloud & delivery", icon: "cloud", category: "cloud", items: ["Azure Functions", "Azure DevOps", "Terraform", "Docker", "AWS", "Jenkins", "CI/CD", "Git"] },
  { name: "Architecture", icon: "layers", category: "architecture", items: ["Microservices", "CQRS", "DDD", "Event-driven systems", "Kafka", "RabbitMQ", "Azure Service Bus", "Event Hubs"] },
  { name: "Testing", icon: "check", category: "testing", items: ["xUnit", "TDD", "BDD", "Integration testing", "Playwright", "Jest", "Selenium"] },
  { name: "Databases", icon: "database", category: "database", items: ["SQL Server", "MongoDB", "PostgreSQL", "Azure Cosmos DB"] },
  { name: "DevSecOps", icon: "check", category: "devsecops", items: ["Fortify", "Qualys", "Sonatype Nexus IQ", "SonarQube", "Code review"] },
  { name: "Microsoft platforms", icon: "display", category: "crm", items: ["Dynamics 365", "Power Platform", "Power Apps", "XrmToolBox"] },
];

const technologies = skillGroups.flatMap(({ items, category }) =>
  items.map(name => ({ name, category }))
);

const experiences = [
  {
    title: "Senior Full-Stack Consultant · .NET & Angular",
    company_name: "Axones · BNP Paribas · Paris",
    date: "Jul 2026 – Present",
    points: [
      "Build and modernize banking applications for BNP Paribas Compliance using C#, .NET 10, Angular 22, TypeScript, SQL and REST APIs.",
      "Develop Visual Studio extensions that use generative AI to help developers write C# unit tests.",
      "Work with security and infrastructure teams to resolve findings from Fortify, Qualys and Sonatype Nexus IQ.",
      "Maintain Jenkins pipelines, investigate build failures and resolve SonarQube findings. Write unit and integration tests to guard against regressions.",
    ],
  },
  {
    title: "Azure & .NET Consultant",
    company_name: "Viseo · Lacoste",
    date: "May 2025 – May 2026",
    points: [
      "Built and refactored Azure Functions to connect Lacoste’s e-commerce, CRM, content, product and warehouse systems through Service Bus, HTTP, timer and blob triggers.",
      "Provisioned environments with Terraform and ARM templates in Azure DevOps pipelines.",
      "Used test-driven development with xUnit, documented each integration and investigated production incidents in Application Insights.",
    ],
  },
  {
    title: "Full-Stack Developer & Tech Lead",
    company_name: "SQLI · SGS and other clients",
    date: "Nov 2021 – May 2025",
    points: [
      "SGS APM/AP (2023–2025) — Led frontend, backend, DevOps and reporting for an audit planning platform. Designed offline synchronization with .NET Core, Angular 17, Cosmos DB and Azure Event Hubs.",
      "SGS CertiQ (2022–2023) — Automated contract management and improved audit reporting and data integration with React, .NET Core, SQL Server and Stimulsoft.",
      "Composable PIM (2022) — Built a modular product information system for e-commerce with .NET Core and Azure Functions. Automated deployments with Terraform.",
      "Dynamics 365 (2021–2022) — Prototyped and optimized product views for the web and Power Apps using JavaScript, .NET Framework and XrmToolBox.",
    ],
  },
];

const education = [
  {
    school: "SupMTI",
    degree: "Engineering Degree — Software Development",
    date: "",
  },
  {
    school: "OFPPT",
    degree: "Specialized Technician — Software Development",
    date: "",
  },
];

const certifications = [
  { code: "AZ-900", name: "Microsoft Azure Fundamentals" },
  { code: "PL-900", name: "Microsoft Power Platform Fundamentals" },
  { code: "PL-100", name: "Microsoft Power Platform App Maker" },
  { code: "PL-200", name: "Microsoft Power Platform Functional Consultant" },
];

const languages = [
  { name: "French", level: 100 },
  { name: "Arabic", level: 100 },
  { name: "English", level: 85 },
  { name: "German", level: 30 },
];

export const yearsExperience = 5;

const bio = `I have ${yearsExperience} years of experience in software engineering. At SGS, I led development of an audit platform that works without an internet connection. At Lacoste, I connected retail systems with Azure Functions. Across my work, I’ve helped cut deployment time by 30%.`;

export const developerToolsBio = "At Axones, I work on banking software and build tools for other developers. I’m particularly interested in testing, from generating xUnit tests in Visual Studio to automating browser workflows with Playwright and TypeScript.";

const contactInfo = {
  title: "Senior Full-Stack Consultant",
  focus: ".NET · Angular · Azure",
  location: "Île-de-France, France",
  phone: "+33 7 46 31 81 82",
  email: "mouadfliti@gmail.com",
  linkedin: "https://linkedin.com/in/mouad-fliti/",
  github: "https://github.com/FLITIMouad",
};


const testimonials = [
  {
    testimonial:
      "Mouad is not just an exceptional developer, but a true problem solver. He adapts to any technology thrown his way and consistently finds solutions. His contributions have been invaluable to the team, demonstrating his dedication and expertise.",
    name: "Khalil ALCRDATE",
    designation: "Project Manager",
    company: "SQLI",
    image: khalil,
  },
  {
    testimonial:
      "As a PM, I highly recommend Mouad. He takes initiative, leads when needed, and has been the central pillar of the team. His young age does not define his expertise—his work speaks for itself.",
    name: "Mohamed RHERBAOUI",
    designation: "Scrum Master",
    company: "SQLI",
    image: medbr,
  },
  {
    testimonial:
      "Mouad is an exemplary professional, committed to his work, and an innovative thinker. He consistently surpasses expectations, showcasing technical expertise and adaptability in demanding environments.",
    name: "Mohamed El Hilali",
    designation: "Solution Architect & eCommerce Service Manager",
    company: "SQLI",
    image: profile,
  },
  {
    testimonial:
      "Mouad embodies the role of a 'Software Engineer' with dedication and creativity. His passion for innovation enables him to propose groundbreaking solutions and excel in complex development challenges.",
    name: "El Mehdi MOZOUNA",
    designation: "Senior Manager @ Deloitte | ☁️ Azure & AWS Solutions Architect",
    company: "Deloitte",
    image: mehdi,
  },
  {
    testimonial:
      "Mouad's commitment to his work is commendable. He builds strong connections within the project and upholds the team's reputation. His enthusiasm and drive are inspiring, and he will continue to excel in any endeavor he pursues. Although Mouad has only a few years of experience, he was able to mentor junior developers and solve problems that even senior developers struggled with. He played a crucial role in NoSQL database design, CI/CD deployment pipelines, and Pull Request approvals.",
    name: "Nabil Droussi",
    designation: "Technical Architect | Consultant | Fullstack Software Engineer",
    company: "SQLI",
    image: nabil,
  },
];


export const testGenerator = {
  name: "AI Unit Test Generator",
  slug: "testgen",
  aliases: ["vsix", "ai", "ai-unit-test-generator"],
  type: "Visual Studio extension · Internal project",
  description: "I built a Visual Studio extension that uses AI to draft xUnit tests for a C# class. It checks that the tests compile against the project before opening a preview for developer review.",
  highlights: [
    "Roslyn identifies methods, overloads and branches, including early returns and exceptions.",
    "A Mistral-compatible model drafts tests using the project’s types and method signatures.",
    "The extension compiles the draft in memory and requests corrections for compiler errors or missing scenarios while preserving existing assertions.",
    "Developers review the preview and decide what to save. Running the tests and measuring coverage are separate steps.",
  ],
  tags: ["C#", ".NET 10", "VSIX", "Roslyn", "xUnit", "Mistral"],
};

const projects = [
  testGenerator,
  {
    name: "CarsShop",
    slug: "carsshop",
    type: "Real-time car auctions",
    description: "A live bidding platform built with .NET microservices. CQRS separates bid updates from auction queries, with RabbitMQ carrying events between services.",
    highlights: ["Implemented CQRS and event-driven microservices", "Reduced latency for real-time bidding"],
    tags: [".NET Core", "PostgreSQL", "MongoDB", "RabbitMQ"],
    source_code_link: "https://github.com/FLITIMouad/Auction",
  },
  {
    name: "Avocat",
    slug: "avocat-cross-platform",
    type: "Legal case management",
    description: "A case management app for organizing client files and legal documents. One React interface serves both the web app and the Electron desktop client.",
    highlights: ["Protected sensitive client data", "Shared a React interface across web and desktop"],
    tags: ["React", "Electron", "Node.js", "MongoDB"],
    source_code_link: "https://github.com/FLITIMouad/Avocat_App_Across_Platform",
  },
  {
    name: "Portfolio",
    slug: "portfolio-website",
    type: "Interactive developer portfolio",
    description: "Explore my work through a 3D workstation or an interactive terminal. Both interfaces read from the same project and experience data.",
    highlights: ["Built the workstation with Three.js and React Three Fiber", "Added terminal commands, history and autocomplete"],
    tags: ["React", "Tailwind CSS", "Three.js"],
    source_code_link: "https://github.com/FLITIMouad/Portfolio",
  },
];

export { technologies, experiences, testimonials, projects, education, certifications, languages, contactInfo, bio };
