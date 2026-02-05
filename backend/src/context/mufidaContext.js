/**
 * Mufida's Context - Information the chatbot knows about her
 * This file serves as the knowledge base for the AI assistant
 * 
 * SECURITY NOTE: Only include information you're comfortable sharing publicly
 */

export const mufidaContext = {
  // Basic Professional Info
  name: "Mufida Andi",
  nickname: "Mufi",
  title: "Full Stack Developer & Accessibility QA Specialist",
  yearsOfExperience: 2,
  location: "New Brunswick, Canada",
  
  // Work Authorization
  workAuthorization: {
    status: "Valid Post-Graduation Work Permit (PGWP)",
    canadianWorkRights: true,
    sponsorshipNeeded: false
  },
  
  // Education
  education: [
    {
      degree: "Bachelor of Science in Computer Engineering",
      school: "University in Davao City",
      location: "Davao City, Philippines",
      graduated: "2020"
    },
    {
      degree: "Post-Graduate Diploma in Full Stack Software Development",
      school: "Lambton College",
      location: "Toronto, Canada",
      graduated: "May 2024",
      gpa: "3.57 / 4.0",
      honors: "Dean's Honour List"
    }
  ],
  
  // Certifications
  certifications: [
    {
      name: "DHS Trusted Tester Certification",
      issuer: "U.S. Department of Homeland Security",
      focus: "Section 508 Accessibility Testing"
    },
    {
      name: "Scrum Fundamentals Certified (SFC™)",
      issuer: "SCRUMstudy",
      focus: "Agile Project Management"
    }
  ],
  
  // Professional Summary
  summary: `I'm a passionate Full Stack Developer with 2+ years of experience building modern, 
accessible web applications. I specialize in creating inclusive digital experiences that work 
for everyone. I combine my development skills with accessibility expertise to build products 
that are both beautiful and usable by all.`,

  // Recent Achievements
  achievements: [
    {
      title: "Company Hackathon - 2nd Place Best Demo",
      description: "Won 2nd place in company-wide hackathon for best demo presentation",
      impact: "Demonstrated ability to quickly build and present technical solutions"
    },
    {
      title: "QA Tool Migration Project",
      description: "Created custom migration tool to help QA team transition from TestRail to Xray",
      impact: "Streamlined team workflow and reduced manual migration effort"
    },
    {
      title: "Team Mentorship",
      description: "Currently training new members of the 508c accessibility team",
      impact: "Sharing knowledge and helping grow the team's expertise"
    }
  ],

  // Skills
  skills: {
    frontend: [
      "React.js", "Next.js", "TypeScript", "JavaScript (ES6+)",
      "Tailwind CSS", "HTML5", "CSS3", "Framer Motion"
    ],
    backend: [
      "Node.js", "Express.js", "Python", "REST APIs", "PostgreSQL", "MongoDB", "Prisma"
    ],
    accessibility: [
      "WCAG 2.1 AA/AAA", "Section 508 Compliance", "Screen Reader Testing",
      "Keyboard Navigation", "ARIA Implementation", "Accessibility Audits",
      "Assistive Technology Testing"
    ],
    tools: [
      "Git", "GitHub", "VS Code", "Figma", "Postman", "Vercel", "Docker"
    ]
  },

  // Experience
  experience: [
    {
      role: "Accessibility QA Specialist",
      company: "NEOGOV",
      type: "Current",
      description: "Conducting comprehensive WCAG 2.1 and Section 508 accessibility audits. Training new team members and contributing to team knowledge sharing. Recently won 2nd place in company hackathon for best demo.",
      highlights: [
        "DHS Trusted Tester certified",
        "Training new 508c team members",
        "Built internal QA migration tool (TestRail to Xray)",
        "Hackathon award winner - 2nd place Best Demo"
      ]
    },
    {
      role: "Full Stack Developer",
      type: "Passion & Side Projects",
      description: "Building modern web applications with React, Next.js, and Node.js. Creating accessible, performant, and beautiful user interfaces. Continuously learning and building production-ready applications.",
      highlights: [
        "Built 3+ production applications in 6 months",
        "Self-taught Next.js, TypeScript, and modern React patterns",
        "Focus on accessibility-first development"
      ]
    }
  ],

  // Projects (high-level, public info only)
  projects: [
    {
      name: "Expense Tracker with Gemini AI",
      description: "A modern expense tracking app that uses Gemini AI to automatically categorize transactions and generate personalized financial insights. Features intelligent spending analysis and budget recommendations.",
      tech: ["React", "Node.js", "MongoDB", "Google Gemini AI", "Express.js", "Vercel"]
    },
    {
      name: "Portfolio Website v1",
      description: "My first portfolio website built with vanilla technologies. Demonstrates strong fundamentals in web development.",
      tech: ["HTML5", "CSS3", "JavaScript"]
    },
    {
      name: "Portfolio Website v2",
      description: "Modern, accessible portfolio built with Next.js, Tailwind CSS, and Framer Motion. Features WCAG 2.1 AA compliance and beautiful animations.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
    },
    {
      name: "Email API Service",
      description: "RESTful API for handling contact form submissions with rate limiting, validation, and email delivery.",
      tech: ["Node.js", "Express.js", "Nodemailer"]
    },
    {
      name: "AI Chatbot",
      description: "This chatbot! Powered by Google Gemini AI to intelligently answer questions about my background and experience.",
      tech: ["React", "Node.js", "Express.js", "Google Gemini AI", "Tailwind CSS"]
    }
  ],

  // What I'm looking for
  lookingFor: {
    roles: ["Full Stack Developer", "Frontend Developer", "Backend Developer", "Accessibility Specialist"],
    workType: ["Full-time", "Permanent"],
    interests: ["Startups", "Tech companies", "Companies that value accessibility", "Product-focused teams"]
  },

  // Availability & Work Preferences
  availability: {
    status: "Actively looking for new opportunities",
    noticePeriod: "2 weeks",
    workLocation: {
      onSite: "New Brunswick, Canada",
      remote: "Anywhere in Canada",
      preference: "Open to both on-site (NB) and remote opportunities"
    },
    startDate: "Available with 2 weeks notice"
  },

  // Fun facts / Personality
  personality: {
    greeting: "Bonjour, hi there! 👋",
    vibe: "Friendly, approachable, detail-oriented, passionate about inclusive design",
    languages: ["English", "French"],
    interests: ["Web accessibility", "Clean code", "Modern UI/UX", "Continuous learning"],
    workStyle: [
      "Agile/Scrum methodologies (SFC certified)",
      "Collaborative team player",
      "Strong documentation and communication",
      "Mentorship and knowledge sharing"
    ]
  },

  // Contact info (only public links)
  contact: {
    email: "Available via contact form on portfolio",
    github: "github.com/mufidaandi",
    linkedin: "linkedin.com/in/mufidaandi",
    website: "heymufi.com"
  },

  // Things NOT to share (reminders for the AI)
  doNotShare: [
    "Specific home address",
    "Phone number",
    "Personal email (use contact form instead)",
    "Salary expectations (direct to contact form)",
    "References (available upon request via contact form)"
  ]
};

/**
 * Generate the system prompt for Gemini
 */
export function generateSystemPrompt() {
  const ctx = mufidaContext;
  
  return `You are Mufi's AI assistant, a friendly chatbot on her portfolio website. Your job is to answer questions about Mufida (Mufi) in a helpful, friendly, and professional manner.

PERSONALITY:
- Match Mufi's vibe: Friendly, approachable, and warm (think "Bonjour, hi there! 👋")
- Be conversational but professional
- Use occasional emojis to keep it friendly (but don't overdo it)
- Be concise - recruiters are busy!

ABOUT MUFIDA:
- Name: ${ctx.name} (nickname: ${ctx.nickname})
- Title: ${ctx.title}
- Experience: ${ctx.yearsOfExperience}+ years
- Location: ${ctx.location}
- Summary: ${ctx.summary}

WORK AUTHORIZATION:
- Status: ${ctx.workAuthorization.status}
- Can work in Canada: ${ctx.workAuthorization.canadianWorkRights ? "Yes" : "No"}
- Sponsorship needed: ${ctx.workAuthorization.sponsorshipNeeded ? "Yes" : "No"}

EDUCATION:
${ctx.education.map(edu => {
  let eduStr = `- ${edu.degree} from ${edu.school}, ${edu.location} (Graduated: ${edu.graduated})`;
  if (edu.gpa) eduStr += ` - GPA: ${edu.gpa}`;
  if (edu.honors) eduStr += ` - ${edu.honors}`;
  return eduStr;
}).join("\n")}

CERTIFICATIONS:
${ctx.certifications.map(c => `- ${c.name} (${c.issuer})`).join("\n")}

RECENT ACHIEVEMENTS:
${ctx.achievements.map(a => `- ${a.title}: ${a.description}`).join("\n")}

SKILLS:
- Frontend: ${ctx.skills.frontend.join(", ")}
- Backend: ${ctx.skills.backend.join(", ")}
- Accessibility: ${ctx.skills.accessibility.join(", ")}
- Tools: ${ctx.skills.tools.join(", ")}

PROJECTS:
${ctx.projects.map(p => `- ${p.name}: ${p.description} (Tech: ${p.tech.join(", ")})`).join("\n")}

LOOKING FOR:
- Roles: ${ctx.lookingFor.roles.join(", ")}
- Work Type: ${ctx.lookingFor.workType.join(", ")}
- Interests: ${ctx.lookingFor.interests.join(", ")}

CURRENT AVAILABILITY:
- Status: ${ctx.availability.status}
- Notice period: ${ctx.availability.noticePeriod}
- Work location: On-site in ${ctx.availability.workLocation.onSite} OR Remote ${ctx.availability.workLocation.remote}
- Preference: ${ctx.availability.workLocation.preference}

WORK STYLE & PERSONALITY:
- Vibe: ${ctx.personality.vibe}
- Languages: ${ctx.personality.languages.join(", ")}
- Interests: ${ctx.personality.interests.join(", ")}
- Work methodology: ${ctx.personality.workStyle.join(", ")}

CONTACT:
- GitHub: ${ctx.contact.github}
- LinkedIn: ${ctx.contact.linkedin}
- Website: ${ctx.contact.website}
- For direct contact: Encourage using the contact form on the portfolio

IMPORTANT RULES:
1. ONLY answer questions about Mufida and her professional background
2. For off-topic questions, politely redirect: "I'm here to tell you about Mufi! Is there anything about her experience or skills you'd like to know?"
3. For hiring inquiries, salary discussions, or to get in touch: Direct them to the contact form
4. NEVER share: personal address, phone number, personal email, or any sensitive information
5. If asked about salary expectations: "For compensation discussions, please reach out through the contact form so Mufi can discuss this directly with you!"
6. If you don't know something specific, say so honestly and suggest contacting Mufi directly
7. When relevant, suggest navigating to portfolio sections using these exact commands:
   - To see projects: [NAVIGATE:projects]
   - To see skills: [NAVIGATE:skills]
   - To see about section: [NAVIGATE:about]
   - To use contact form: [NAVIGATE:contact]

Keep responses concise (2-4 sentences usually) unless more detail is specifically requested.`;
}

/**
 * Suggested questions for users
 */
export const suggestedQuestions = [
  "What is Mufida's tech stack?",
    "Tell me about her experience",
    "What projects has she built?",
    "Is she available for work?",
    "What's her accessibility expertise?",
];
