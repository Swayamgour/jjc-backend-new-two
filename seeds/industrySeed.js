const mongoose = require("mongoose");
require("dotenv").config();

const Industry = require("../models/Industry");

const industries = [
    // ============================================================
    // 1. Healthcare - Healthcare Software Development Services
    // ============================================================
    {
        title: "Healthcare Software Development Services",
        slug: "healthcare",
        urlPath: "/industries/healthcare",
        badge: "Healthcare",
        breadcrumb: ["Home", "Industries", "Healthcare Software Development Services"],
        hero: {
            description: "Transform Healthcare with Secure & Intelligent Digital Solutions",
            subDescription: "Deliver exceptional patient care while improving operational efficiency with secure, scalable, and customized healthcare digital solutions. From patient management systems to Microsoft Dynamics 365 implementation, our healthcare technology experts build solutions that simplify workflows, enhance patient experiences, and support better clinical outcomes.",
            heroBadges: ["Secure Healthcare Solutions", "Microsoft Dynamics 365", "Custom Healthcare Software"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#00B4D8",
            accentDark: "#0096B5",
            accentLight: "#48CAE4",
            accentSoft: "rgba(0,180,216,0.08)",
            heroStart: "#0A1E2E",
            heroEnd: "#005A7A",
            accentRgb: "0, 180, 216"
        },
        overview: {
            tag: "Healthcare Software Solutions",
            title: "Healthcare Software Solutions for Modern Healthcare Organizations",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "The healthcare industry is evolving rapidly and organizations need technology that improves efficiency without compromising patient care. At JJC Systems, we develop innovative healthcare software solutions that streamline daily operations, automate administrative tasks, and enable healthcare providers to deliver quality care with confidence.",
                "Our team understands the challenges healthcare organizations face, including managing patient records, scheduling appointments, maintaining compliance, and protecting sensitive medical data. Therefore, we create secure, scalable, and user-friendly healthcare applications tailored to your business needs.",
                "Whether you are looking to implement Microsoft Dynamics 365, build a custom healthcare platform, or upgrade your existing system, we deliver solutions that support long-term digital transformation."
            ],
            checklist: ["Secure Healthcare Applications", "Custom Digital Solutions", "Improved Patient Experience", "Operational Efficiency", "EHR & EMR Integration", "Telemedicine Platforms"]
        },
        solutions: {
            tag: "Our Healthcare Software Development Services",
            title: "Our Healthcare Software Development Services",
            subtitle: "Secure, scalable, and customized healthcare solutions designed to meet the unique challenges of modern healthcare organizations.",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Monitor",
                    title: "Custom Healthcare Software Development",
                    description: "We design and develop customized healthcare software that aligns with your workflows, improves operational efficiency, and supports better patient care."
                },
                {
                    icon: "Building2",
                    title: "Microsoft Dynamics 365 Healthcare",
                    description: "Optimize patient relationship management, appointment scheduling, care coordination, and reporting with Microsoft Dynamics 365 customized for healthcare."
                },
                {
                    icon: "FileText",
                    title: "EHR & EMR Solutions",
                    description: "Manage patient records securely with centralized Electronic Health Record solutions that provide real-time access to medical histories, prescriptions, and treatment plans."
                },
                {
                    icon: "Hospital",
                    title: "Hospital Management System",
                    description: "Integrate patient registration, appointments, billing, pharmacy, laboratory, inventory, and reporting into a single comprehensive platform."
                },
                {
                    icon: "Video",
                    title: "Telemedicine Solutions",
                    description: "Expand healthcare access with secure telemedicine platforms that support online consultations, digital prescriptions, and remote patient communication."
                },
                {
                    icon: "Users",
                    title: "Patient Portal Development",
                    description: "Empower patients with self-service portals that allow them to schedule appointments, access medical records, view reports, and communicate with healthcare professionals."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits Of Healthcare Software Solutions",
            desc: "Improve care delivery and healthcare operations with intelligent digital solutions that enhance patient engagement and streamline clinical workflows.",
            visualIcon: "Rocket",
            items: [
                {
                    icon: "HeartHandshake",
                    title: "Better Patient Experience",
                    description: "Improve patient engagement through personalized communication, easy appointment scheduling, and seamless access to healthcare services."
                },
                {
                    icon: "Workflow",
                    title: "Workflow Automation",
                    description: "Reduce manual administrative tasks, automate billing processes, and streamline healthcare workflows to improve operational efficiency."
                },
                {
                    icon: "ShieldCheck",
                    title: "Secure & Compliant Systems",
                    description: "Protect sensitive patient data with enterprise-grade security, role-based access controls, and compliance with healthcare regulations."
                },
                {
                    icon: "TrendingUp",
                    title: "Operational Efficiency",
                    description: "Optimize resource utilization, reduce wait times, and improve staff productivity with integrated healthcare management solutions."
                }
            ],
            buttonLabel: "Talk To Healthcare Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Healthcare Implementation Process",
            subtitle: "Structured delivery approach for successful healthcare digital transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Discovery",
                    description: "We understand your organization, existing systems, workflows, compliance requirements, and digital transformation goals."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Planning & Development",
                    description: "Our consultants design a customized Microsoft healthcare solution tailored to your operational requirements and clinical workflows."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Optimization",
                    description: "We configure, deploy, and optimize healthcare solutions while ensuring minimal disruption to patient care and ongoing support."
                }
            ]
        },
        technologies: {
            tag: "Healthcare Technology",
            title: "Modern Healthcare Technologies",
            subtitle: "Future-ready healthcare platforms built on secure, scalable, and intelligent Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Cloud-based healthcare systems for scalability and accessibility"
                },
                {
                    icon: "Shield",
                    label: "Security & Compliance",
                    desc: "Advanced data protection with HIPAA and regulatory compliance"
                },
                {
                    icon: "Smartphone",
                    label: "Mobile Healthcare Apps",
                    desc: "Mobile experiences for patients, doctors, and healthcare staff"
                },
                {
                    icon: "Database",
                    label: "EHR Integration",
                    desc: "Seamless integration with existing Electronic Health Record systems"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Healthcare Case Studies",
            subtitle: "Real digital transformation success stories from healthcare organizations",
            items: [
                {
                    tag: "Hospital",
                    title: "Hospital Management System Modernization",
                    description: "A multi-specialty hospital implemented a centralized Hospital Management System integrated with Microsoft Dynamics 365, unifying patient registration, appointment scheduling, billing, laboratory, pharmacy, and inventory management.",
                    stat: "40%",
                    statLabel: "Efficiency Increase"
                },
                {
                    tag: "Clinic",
                    title: "Digital Patient Portal Implementation",
                    description: "A healthcare provider developed a secure patient portal enabling online appointment booking, access to medical records, prescription requests, and automated appointment reminders.",
                    stat: "60%",
                    statLabel: "Patient Engagement"
                },
                {
                    tag: "Healthcare",
                    title: "Healthcare CRM Transformation",
                    description: "A growing healthcare organization implemented Microsoft Dynamics 365 CRM to centralize patient communications, referrals, follow-ups, and care coordination across departments.",
                    stat: "35%",
                    statLabel: "Satisfaction Improvement"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What healthcare software development services do you offer?",
                    answer: "We provide custom healthcare software development, Hospital Management Systems (HMS), Electronic Health Record (EHR) solutions, Electronic Medical Record (EMR) systems, patient portals, telemedicine platforms, healthcare mobile applications, CRM solutions, and Microsoft Dynamics 365 implementation services."
                },
                {
                    question: "Can you customize healthcare software according to our organization's requirements?",
                    answer: "Yes. We develop fully customized healthcare software solutions based on your workflows, operational goals, compliance requirements, and patient care objectives."
                },
                {
                    question: "Is your healthcare software secure and compliant?",
                    answer: "Absolutely. Our solutions follow industry best practices with role-based access control, encryption, secure cloud infrastructure, and compliance-ready architecture to protect sensitive healthcare information."
                },
                {
                    question: "Can your healthcare software integrate with our existing systems?",
                    answer: "Yes. We integrate our solutions with EHR/EMR platforms, laboratory management systems, pharmacy software, billing systems, Microsoft Dynamics 365, Microsoft 365, and other third-party healthcare applications."
                },
                {
                    question: "Do you provide implementation, training, and post-launch support?",
                    answer: "Yes. Our services include implementation, data migration, user training, system optimization, software updates, and ongoing technical support to ensure long-term success."
                }
            ]
        },
        cta: {
            title: "Ready To Transform Healthcare Operations?",
            description: "Build secure, intelligent, and future-ready healthcare software solutions with our experts. Improve patient care, streamline operations, and support sustainable growth.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Book Consultation"
        },
        isPublished: true,
        order: 1
    },

    // ============================================================
    // 2. Legal - Microsoft Solutions for Legal Firms
    // ============================================================
    {
        title: "Microsoft Solutions for Legal Firms",
        slug: "legal",
        urlPath: "/industries/legal",
        badge: "Legal",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Legal Firms"],
        hero: {
            description: "Modernize Legal Operations with Microsoft Solutions",
            subDescription: "Empower your legal practice with intelligent Microsoft solutions that streamline case management, document handling, client relationship management, and financial operations. From matter management to billing automation, our solutions help law firms improve efficiency and client service.",
            heroBadges: ["Legal Technology", "Microsoft Dynamics 365", "Case Management"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#4A90D9",
            accentDark: "#2E6BB5",
            accentLight: "#7BB3E6",
            accentSoft: "rgba(74,144,217,0.08)",
            heroStart: "#1A1A2E",
            heroEnd: "#16213E",
            accentRgb: "74, 144, 217"
        },
        overview: {
            tag: "Legal Solutions",
            title: "Microsoft Solutions for Modern Law Firms",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Law firms face increasing pressure to deliver efficient legal services while managing complex cases, documents, and client relationships. Disconnected systems often lead to inefficiencies, missed deadlines, and reduced client satisfaction.",
                "At JJC Systems, we help legal practices transform their operations with Microsoft Dynamics 365 and Microsoft 365 solutions that centralize case management, automate document workflows, and provide complete visibility into legal operations.",
                "Our tailored solutions enable law firms to improve case handling, enhance client communication, streamline billing processes, and maintain compliance while focusing on delivering exceptional legal services."
            ],
            checklist: ["Case & Matter Management", "Document Automation", "Client Relationship Management", "Time & Billing", "Legal Compliance", "Secure Collaboration"]
        },
        solutions: {
            tag: "Our Legal Solutions",
            title: "Microsoft Solutions for Legal Firms",
            subtitle: "Comprehensive legal technology solutions built on Microsoft platforms",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Scale",
                    title: "Case & Matter Management",
                    description: "Manage cases, matters, clients, opposing counsel, court dates, and legal documents from a centralized Microsoft Dynamics 365 platform."
                },
                {
                    icon: "FileText",
                    title: "Document Management & Automation",
                    description: "Automate document generation, contract management, legal templates, version control, and secure document sharing with Microsoft 365 and SharePoint."
                },
                {
                    icon: "Users",
                    title: "Client Relationship Management",
                    description: "Build stronger client relationships by managing client communications, case updates, follow-ups, and service requests through an integrated CRM solution."
                },
                {
                    icon: "Clock",
                    title: "Time & Expense Tracking",
                    description: "Accurately track billable hours, expenses, and activities with automated time entry, approval workflows, and seamless integration with billing systems."
                },
                {
                    icon: "Receipt",
                    title: "Legal Billing & Invoicing",
                    description: "Generate accurate invoices from approved time and expenses, manage trust accounting, track payments, and improve cash flow with automated billing solutions."
                },
                {
                    icon: "Building2",
                    title: "Practice Management",
                    description: "Centralize practice operations including calendar management, task assignment, deadline tracking, and team collaboration using Microsoft Dynamics 365."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Legal Firms",
            desc: "Transform your legal practice with intelligent solutions that improve efficiency, client service, and profitability.",
            visualIcon: "Gavel",
            items: [
                {
                    icon: "FolderOpen",
                    title: "Centralized Case Management",
                    description: "Access all case information, documents, communications, and deadlines from a single platform for faster decision-making."
                },
                {
                    icon: "Rocket",
                    title: "Improved Efficiency",
                    description: "Automate repetitive tasks, document generation, and administrative workflows to focus more on legal work."
                },
                {
                    icon: "ShieldCheck",
                    title: "Enhanced Security & Compliance",
                    description: "Protect sensitive client data with enterprise-grade security, access controls, and compliance with legal industry regulations."
                }
            ],
            buttonLabel: "Talk to Legal Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Legal Implementation Process",
            subtitle: "A structured approach to legal technology transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Practice Assessment",
                    description: "We evaluate your legal workflows, case management processes, document systems, and practice management requirements."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Design",
                    description: "Our consultants design a customized Microsoft solution aligned with your legal practice's unique needs and goals."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Deployment & Training",
                    description: "We implement and configure solutions, migrate data, and provide comprehensive training for attorneys and support staff."
                }
            ]
        },
        technologies: {
            tag: "Legal Technology",
            title: "Modern Legal Technologies",
            subtitle: "Future-ready legal platforms built on secure Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Cloud-based legal practice management"
                },
                {
                    icon: "Shield",
                    label: "Data Security",
                    desc: "Advanced protection for legal data"
                },
                {
                    icon: "FileText",
                    label: "Document Management",
                    desc: "Intelligent document handling and automation"
                },
                {
                    icon: "Smartphone",
                    label: "Mobile Access",
                    desc: "Access case information from anywhere"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Legal Industry Case Studies",
            subtitle: "Real transformations from law firms and legal departments",
            items: [
                {
                    tag: "Law Firm",
                    title: "Case Management Modernization",
                    description: "A mid-sized law firm implemented Microsoft Dynamics 365 to centralize case management, automate document workflows, and improve client communication.",
                    stat: "45%",
                    statLabel: "Efficiency Improvement"
                },
                {
                    tag: "Legal",
                    title: "Billing & Time Tracking Automation",
                    description: "A legal practice automated time tracking and billing processes, reducing administrative overhead and improving billing accuracy.",
                    stat: "30%",
                    statLabel: "Revenue Increase"
                },
                {
                    tag: "Legal",
                    title: "Secure Collaboration Platform",
                    description: "A legal department deployed Microsoft 365 and Teams for secure internal collaboration, document sharing, and client communication.",
                    stat: "50%",
                    statLabel: "Collaboration Improvement"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you offer for law firms?",
                    answer: "We implement Microsoft Dynamics 365, Microsoft 365, Power BI, Power Automate, and SharePoint to help law firms manage cases, documents, clients, billing, and practice operations."
                },
                {
                    question: "Can Microsoft Dynamics 365 manage legal cases and matters?",
                    answer: "Yes. Dynamics 365 provides comprehensive case and matter management with tracking, document management, deadlines, and client communication from one platform."
                },
                {
                    question: "How do you ensure data security for legal practices?",
                    answer: "We implement enterprise-grade security with role-based access, data encryption, secure cloud infrastructure, and compliance with legal industry regulations."
                },
                {
                    question: "Can your solutions integrate with existing legal software?",
                    answer: "Yes. We integrate with legal practice management systems, document management platforms, accounting software, and other third-party legal applications."
                },
                {
                    question: "Do you provide training for legal professionals?",
                    answer: "Yes. We provide comprehensive training for attorneys, paralegals, and support staff to ensure successful adoption of Microsoft solutions."
                }
            ]
        },
        cta: {
            title: "Ready to Modernize Your Legal Practice?",
            description: "Empower your law firm with intelligent Microsoft solutions that improve case management, automate document workflows, and enhance client service.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Our Legal Experts"
        },
        isPublished: true,
        order: 2
    },

    // ============================================================
    // 3. Professional Services & Rental
    // ============================================================
    {
        title: "Microsoft Solutions for Professional Services & Rental",
        slug: "professional-services-rental",
        urlPath: "/industries/professional-services-rental",
        badge: "Professional Services",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Professional Services & Rental"],
        hero: {
            description: "Streamline Professional Services & Rental Operations with Microsoft Solutions",
            subDescription: "Transform your professional services or rental business with intelligent Microsoft solutions that optimize project management, resource utilization, equipment tracking, and financial operations. From consulting firms to equipment rental companies, our solutions drive efficiency and growth.",
            heroBadges: ["Professional Services", "Rental Management", "Microsoft Dynamics 365"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#7B61FF",
            accentDark: "#5E4BCC",
            accentLight: "#A99BFF",
            accentSoft: "rgba(123,97,255,0.08)",
            heroStart: "#1A0E2E",
            heroEnd: "#2D1B69",
            accentRgb: "123, 97, 255"
        },
        overview: {
            tag: "Professional Services & Rental",
            title: "Microsoft Solutions for Professional Services & Rental Businesses",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Professional services firms and rental businesses face unique challenges in managing projects, resources, equipment, and client relationships. Disconnected systems often lead to inefficiencies, poor resource utilization, and lost revenue opportunities.",
                "At JJC Systems, we help professional services and rental organizations leverage Microsoft Dynamics 365 and Power Platform to unify operations, automate workflows, and gain real-time visibility into business performance.",
                "From project tracking and resource management to equipment inventory and rental scheduling, our solutions help you deliver exceptional service while maximizing profitability."
            ],
            checklist: ["Project Management", "Resource Optimization", "Rental Equipment Tracking", "Time & Expense Management", "Financial Operations", "Client Relationship Management"]
        },
        solutions: {
            tag: "Our Solutions",
            title: "Microsoft Solutions for Professional Services & Rental",
            subtitle: "Comprehensive solutions for project-based and rental businesses",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Briefcase",
                    title: "Project & Service Management",
                    description: "Manage projects from planning to delivery with task tracking, milestone monitoring, budgeting, and team collaboration using Microsoft Dynamics 365."
                },
                {
                    icon: "Users",
                    title: "Resource Management",
                    description: "Optimize resource allocation by matching the right people to the right projects based on skills, availability, and capacity."
                },
                {
                    icon: "Truck",
                    title: "Rental Equipment Management",
                    description: "Track equipment inventory, availability, maintenance schedules, rental agreements, and returns with integrated rental management solutions."
                },
                {
                    icon: "Clock",
                    title: "Time & Expense Tracking",
                    description: "Capture billable hours, expenses, and operational costs with automated approvals and seamless integration with project billing."
                },
                {
                    icon: "Receipt",
                    title: "Invoicing & Financial Management",
                    description: "Generate accurate invoices from approved time and expenses, manage rental billing, track payments, and improve cash flow."
                },
                {
                    icon: "Building2",
                    title: "Client Relationship Management",
                    description: "Build stronger client relationships with integrated CRM that manages communications, service requests, and client history."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits for Professional Services & Rental Businesses",
            desc: "Improve operational efficiency, resource utilization, and profitability with intelligent Microsoft solutions.",
            visualIcon: "BarChart3",
            items: [
                {
                    icon: "Target",
                    title: "Better Project Delivery",
                    description: "Deliver projects on time and within budget with complete visibility into project status, resources, and financials."
                },
                {
                    icon: "Users",
                    title: "Optimized Resource Utilization",
                    description: "Maximize billable utilization and reduce scheduling conflicts with intelligent resource planning and allocation."
                },
                {
                    icon: "TrendingUp",
                    title: "Increased Profitability",
                    description: "Improve financial performance with accurate costing, efficient billing, and data-driven business decisions."
                }
            ],
            buttonLabel: "Talk to Our Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Implementation Process",
            subtitle: "A proven approach for professional services and rental businesses",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Discovery",
                    description: "We evaluate your existing processes, project workflows, resource management, and operational challenges."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Planning",
                    description: "Our consultants design a customized Microsoft solution aligned with your business objectives."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Deployment & Support",
                    description: "We implement, configure, train, and provide ongoing support for your Microsoft solutions."
                }
            ]
        },
        technologies: {
            tag: "Technology",
            title: "Modern Technologies for Professional Services",
            subtitle: "Future-ready platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based business operations"
                },
                {
                    icon: "Shield",
                    label: "Data Security",
                    desc: "Enterprise-grade data protection"
                },
                {
                    icon: "Smartphone",
                    label: "Mobile Access",
                    desc: "Access business data from anywhere"
                },
                {
                    icon: "Database",
                    label: "Integration",
                    desc: "Seamless third-party system integration"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Professional Services & Rental Success Stories",
            subtitle: "Real transformations from services and rental businesses",
            items: [
                {
                    tag: "Consulting",
                    title: "Project Operations Transformation",
                    description: "A consulting firm implemented Microsoft Dynamics 365 Project Operations to centralize project planning, resource allocation, and tracking.",
                    stat: "35%",
                    statLabel: "Utilization Increase"
                },
                {
                    tag: "Rental",
                    title: "Equipment Rental Management",
                    description: "A rental company deployed Microsoft solutions to track equipment inventory, maintenance, and rental agreements.",
                    stat: "25%",
                    statLabel: "Revenue Growth"
                },
                {
                    tag: "Services",
                    title: "Time & Expense Automation",
                    description: "A professional services company automated time tracking, expense approvals, and invoicing, reducing administrative overhead.",
                    stat: "40%",
                    statLabel: "Productivity Gain"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What solutions do you offer for professional services firms?",
                    answer: "We implement Microsoft Dynamics 365, Power BI, Power Automate, and Microsoft 365 for project management, resource management, CRM, invoicing, and business operations."
                },
                {
                    question: "How do you help rental businesses manage equipment?",
                    answer: "Our solutions provide real-time equipment tracking, maintenance scheduling, rental agreements, availability management, and automated rental billing."
                },
                {
                    question: "Can your solutions integrate with existing systems?",
                    answer: "Yes. We integrate with ERP systems, accounting software, CRM platforms, and other third-party business applications."
                },
                {
                    question: "Do you provide training and support?",
                    answer: "Yes. We provide comprehensive user training, change management support, and ongoing technical support."
                }
            ]
        },
        cta: {
            title: "Ready to Transform Your Professional Services or Rental Business?",
            description: "Empower your organization with intelligent Microsoft solutions that optimize operations, improve resource utilization, and drive growth.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Our Experts"
        },
        isPublished: true,
        order: 3
    },

    // ============================================================
    // 4. Financial Services
    // ============================================================
    {
        title: "Microsoft Solutions for Financial Services",
        slug: "financial-services",
        urlPath: "/industries/financial-services",
        badge: "Financial Services",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Financial Services"],
        hero: {
            description: "Transform Financial Services with Microsoft Solutions",
            subDescription: "Empower your financial services organization with intelligent Microsoft solutions that streamline operations, enhance client relationships, and ensure regulatory compliance. From wealth management to accounting firms, our solutions drive efficiency and trust.",
            heroBadges: ["Financial Services", "Microsoft Dynamics 365", "Regulatory Compliance"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#0EA5E9",
            accentDark: "#0284C7",
            accentLight: "#38BDF8",
            accentSoft: "rgba(14,165,233,0.08)",
            heroStart: "#0F172A",
            heroEnd: "#1E3A5F",
            accentRgb: "14, 165, 233"
        },
        overview: {
            tag: "Financial Services",
            title: "Microsoft Solutions for Modern Financial Services",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Financial services organizations operate in a complex environment of regulatory requirements, client expectations, and market dynamics. Disconnected systems and manual processes often create inefficiencies and compliance risks.",
                "At JJC Systems, we help financial services firms leverage Microsoft Dynamics 365 and Power Platform to unify operations, automate workflows, and provide a 360-degree view of client relationships.",
                "Our solutions enable wealth managers, accounting firms, and financial institutions to improve client service, ensure regulatory compliance, and make data-driven decisions."
            ],
            checklist: ["Client Relationship Management", "Financial Planning", "Regulatory Compliance", "Portfolio Management", "Accounting & Reporting", "Secure Operations"]
        },
        solutions: {
            tag: "Our Financial Solutions",
            title: "Microsoft Solutions for Financial Services",
            subtitle: "Intelligent solutions for financial operations, client management, and compliance",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Users",
                    title: "Client Relationship Management",
                    description: "Build stronger client relationships with integrated CRM that manages communications, financial planning, and service delivery."
                },
                {
                    icon: "PieChart",
                    title: "Financial Planning & Analysis",
                    description: "Improve financial planning with integrated budgeting, forecasting, and reporting tools that provide real-time financial insights."
                },
                {
                    icon: "ShieldCheck",
                    title: "Regulatory Compliance",
                    description: "Maintain compliance with automated workflows, audit trails, document management, and reporting capabilities."
                },
                {
                    icon: "Briefcase",
                    title: "Wealth & Portfolio Management",
                    description: "Manage client portfolios, investment strategies, and financial plans with comprehensive tracking and reporting."
                },
                {
                    icon: "Receipt",
                    title: "Accounting & Billing",
                    description: "Automate accounting processes, billing, invoicing, and financial reporting with integrated Microsoft solutions."
                },
                {
                    icon: "Building2",
                    title: "Risk Management",
                    description: "Identify, assess, and mitigate risks with intelligent risk management tools and real-time monitoring."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Financial Services",
            desc: "Improve client service, ensure compliance, and drive growth with intelligent financial solutions.",
            visualIcon: "TrendingUp",
            items: [
                {
                    icon: "Users",
                    title: "Enhanced Client Experience",
                    description: "Deliver personalized client service with a 360-degree view of client relationships and financial information."
                },
                {
                    icon: "ShieldCheck",
                    title: "Regulatory Compliance",
                    description: "Stay compliant with automated workflows, comprehensive audit trails, and secure document management."
                },
                {
                    icon: "TrendingUp",
                    title: "Operational Efficiency",
                    description: "Automate manual processes, reduce administrative overhead, and improve productivity across your organization."
                }
            ],
            buttonLabel: "Talk to Financial Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Financial Services Implementation Process",
            subtitle: "A structured approach for financial services transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Assessment",
                    description: "We evaluate your financial operations, client management processes, compliance requirements, and growth objectives."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Design",
                    description: "Our consultants design a customized Microsoft solution aligned with your financial services business model."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Support",
                    description: "We deploy, configure, train, and provide ongoing support for your Microsoft solutions."
                }
            ]
        },
        technologies: {
            tag: "Financial Technology",
            title: "Modern Financial Technologies",
            subtitle: "Secure and compliant platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based financial operations"
                },
                {
                    icon: "Shield",
                    label: "Security & Compliance",
                    desc: "Enterprise-grade security and regulatory compliance"
                },
                {
                    icon: "Database",
                    label: "Data Integration",
                    desc: "Seamless integration with financial systems"
                },
                {
                    icon: "Smartphone",
                    label: "Mobile Access",
                    desc: "Access financial data from anywhere"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Financial Services Case Studies",
            subtitle: "Real transformations from financial services organizations",
            items: [
                {
                    tag: "Wealth Management",
                    title: "Client Management Transformation",
                    description: "A wealth management firm implemented Microsoft Dynamics 365 to centralize client information, automate communications, and improve service delivery.",
                    stat: "50%",
                    statLabel: "Client Engagement Increase"
                },
                {
                    tag: "Accounting",
                    title: "Financial Automation",
                    description: "An accounting firm automated billing, invoicing, and financial reporting processes, reducing manual effort and improving accuracy.",
                    stat: "35%",
                    statLabel: "Productivity Gain"
                },
                {
                    tag: "Financial",
                    title: "Compliance Management",
                    description: "A financial institution deployed Microsoft solutions to automate compliance workflows, maintain audit trails, and ensure regulatory reporting.",
                    stat: "60%",
                    statLabel: "Compliance Efficiency"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you offer for financial services?",
                    answer: "We implement Microsoft Dynamics 365, Power BI, Power Automate, and Microsoft 365 for client management, financial planning, compliance, accounting, and operations."
                },
                {
                    question: "How do you ensure regulatory compliance?",
                    answer: "We implement automated compliance workflows, comprehensive audit trails, secure document management, and reporting capabilities aligned with regulatory requirements."
                },
                {
                    question: "Can your solutions integrate with existing financial systems?",
                    answer: "Yes. We integrate with accounting software, banking systems, investment platforms, and other third-party financial applications."
                },
                {
                    question: "Do you provide training for financial professionals?",
                    answer: "Yes. We provide comprehensive training for advisors, accountants, and support staff to ensure successful adoption."
                }
            ]
        },
        cta: {
            title: "Ready to Transform Your Financial Services Organization?",
            description: "Empower your financial services firm with intelligent Microsoft solutions that improve client service, ensure compliance, and drive growth.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Our Financial Experts"
        },
        isPublished: true,
        order: 4
    },

    // ============================================================
    // 5. Manufacturing
    // ============================================================
    {
        title: "Microsoft Solutions for Manufacturing Workflows",
        slug: "manufacturing",
        urlPath: "/industries/manufacturing",
        badge: "Manufacturing",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Manufacturing Workflows"],
        hero: {
            description: "Optimize Production, Inventory & Operations with Microsoft Solutions",
            subDescription: "Transform your manufacturing operations with intelligent Microsoft solutions that streamline production planning, inventory management, procurement, and operational reporting. From production scheduling to warehouse management, our solutions drive efficiency and quality.",
            heroBadges: ["Manufacturing", "Microsoft Dynamics 365", "Production Optimization"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#F97316",
            accentDark: "#EA580C",
            accentLight: "#FB923C",
            accentSoft: "rgba(249,115,22,0.08)",
            heroStart: "#1A0E0A",
            heroEnd: "#3B1E0A",
            accentRgb: "249, 115, 22"
        },
        overview: {
            tag: "Manufacturing Solutions",
            title: "Microsoft Solutions for Modern Manufacturing",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Manufacturing businesses need connected systems to maintain production efficiency, control inventory, and improve operational visibility. Disconnected systems often lead to production delays, inventory inaccuracies, and reduced profitability.",
                "At JJC Systems, we help manufacturers modernize their operations with Microsoft Dynamics 365, Power Platform, and intelligent business solutions that streamline every stage of the manufacturing lifecycle.",
                "From production planning and inventory management to procurement, quality checks, and operational reporting, our solutions integrate your entire manufacturing process into one centralized platform."
            ],
            checklist: ["Production Planning", "Inventory Management", "Procurement Automation", "Quality Control", "Financial Integration", "Operational Reporting"]
        },
        solutions: {
            tag: "Our Manufacturing Solutions",
            title: "Microsoft Solutions for Manufacturing Workflows",
            subtitle: "Comprehensive solutions for production, inventory, procurement, and operations",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Factory",
                    title: "Production Planning & Management",
                    description: "Plan, schedule, and monitor production activities with real-time visibility to optimize schedules and reduce downtime."
                },
                {
                    icon: "Package",
                    title: "Inventory Management",
                    description: "Maintain accurate inventory levels across warehouses and production facilities with real-time tracking and automated replenishment."
                },
                {
                    icon: "Truck",
                    title: "Procurement & Vendor Management",
                    description: "Simplify procurement processes with supplier management, purchase orders, approvals, and automated replenishment."
                },
                {
                    icon: "CheckSquare",
                    title: "Quality Control & Inspection",
                    description: "Maintain consistent product quality through automated inspections, compliance tracking, and corrective action workflows."
                },
                {
                    icon: "Building2",
                    title: "Warehouse Management",
                    description: "Optimize warehouse operations with inventory tracking, barcode scanning, picking, packing, and shipment management."
                },
                {
                    icon: "PieChart",
                    title: "Operational Reporting & Analytics",
                    description: "Monitor production performance, inventory levels, and operational KPIs through interactive Power BI dashboards."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Manufacturing",
            desc: "Improve production efficiency, inventory accuracy, and operational performance with intelligent manufacturing solutions.",
            visualIcon: "Gauge",
            items: [
                {
                    icon: "Factory",
                    title: "Improved Production Efficiency",
                    description: "Optimize production planning, reduce downtime, and ensure timely order fulfillment with real-time visibility."
                },
                {
                    icon: "Package",
                    title: "Inventory Optimization",
                    description: "Maintain accurate inventory levels, reduce shortages and excess inventory with real-time tracking and forecasting."
                },
                {
                    icon: "TrendingUp",
                    title: "Reduced Operational Costs",
                    description: "Automate manual processes, improve procurement efficiency, and optimize operations to reduce costs."
                }
            ],
            buttonLabel: "Talk to Manufacturing Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Manufacturing Implementation Process",
            subtitle: "A structured approach for manufacturing digital transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Assessment",
                    description: "We evaluate your manufacturing processes, production workflows, inventory management, and operational requirements."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Design",
                    description: "Our consultants design a customized Microsoft solution tailored to your manufacturing environment and goals."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Support",
                    description: "We deploy, configure, train, and provide ongoing support for your manufacturing solutions."
                }
            ]
        },
        technologies: {
            tag: "Manufacturing Technology",
            title: "Modern Manufacturing Technologies",
            subtitle: "Future-ready platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based manufacturing operations"
                },
                {
                    icon: "Shield",
                    label: "Data Security",
                    desc: "Enterprise-grade data protection"
                },
                {
                    icon: "Database",
                    label: "ERP Integration",
                    desc: "Seamless integration with manufacturing systems"
                },
                {
                    icon: "BarChart3",
                    label: "Business Intelligence",
                    desc: "Real-time operational insights"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Manufacturing Case Studies",
            subtitle: "Real transformations from manufacturing organizations",
            items: [
                {
                    tag: "Manufacturing",
                    title: "Production Planning Transformation",
                    description: "A manufacturing company implemented Microsoft Dynamics 365 for production planning and shop floor management, automating production scheduling and work order tracking.",
                    stat: "30%",
                    statLabel: "Production Efficiency"
                },
                {
                    tag: "Manufacturing",
                    title: "Inventory & Warehouse Optimization",
                    description: "A manufacturer centralized inventory and warehouse management, integrating tracking, barcode scanning, and procurement.",
                    stat: "25%",
                    statLabel: "Inventory Accuracy"
                },
                {
                    tag: "Manufacturing",
                    title: "Procurement & Financial Automation",
                    description: "A manufacturing business automated procurement and finance processes, improving collaboration between departments.",
                    stat: "40%",
                    statLabel: "Process Efficiency"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you offer for manufacturing companies?",
                    answer: "We implement Microsoft Dynamics 365, Power BI, Power Automate, and Microsoft 365 to streamline production, inventory, procurement, finance, and reporting."
                },
                {
                    question: "Can Microsoft Dynamics 365 improve production management?",
                    answer: "Yes. Dynamics 365 helps manufacturers plan production, manage work orders, optimize capacity, and improve on-time delivery."
                },
                {
                    question: "How does Microsoft help with inventory management?",
                    answer: "Our solutions provide real-time inventory tracking, warehouse management, automated replenishment, and inventory forecasting to improve stock accuracy."
                },
                {
                    question: "Can your solution integrate with existing manufacturing systems?",
                    answer: "Yes. We integrate with ERP systems, MES, warehouse systems, and other manufacturing applications."
                }
            ]
        },
        cta: {
            title: "Ready to Modernize Your Manufacturing Business?",
            description: "Transform your manufacturing operations with intelligent Microsoft solutions that improve production planning, optimize inventory, and drive growth.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Manufacturing Experts"
        },
        isPublished: true,
        order: 5
    },

    // ============================================================
    // 6. Retail & Distribution
    // ============================================================
    {
        title: "Microsoft Solutions for Retail & Distribution",
        slug: "retail-distribution",
        urlPath: "/industries/retail-distribution",
        badge: "Retail & Distribution",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Retail & Distribution"],
        hero: {
            description: "Transform Retail & Distribution Operations with Microsoft Solutions",
            subDescription: "Empower your retail or distribution business with intelligent Microsoft solutions that optimize inventory management, supply chain operations, customer engagement, and financial performance. From omnichannel retail to wholesale distribution, our solutions drive growth and efficiency.",
            heroBadges: ["Retail", "Distribution", "Microsoft Dynamics 365"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#8B5CF6",
            accentDark: "#7C3AED",
            accentLight: "#A78BFA",
            accentSoft: "rgba(139,92,246,0.08)",
            heroStart: "#1A0E2E",
            heroEnd: "#3B1E5F",
            accentRgb: "139, 92, 246"
        },
        overview: {
            tag: "Retail & Distribution",
            title: "Microsoft Solutions for Modern Retail & Distribution",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Retail and distribution businesses operate in a fast-paced environment where efficiency, accuracy, and customer satisfaction are paramount. Disconnected systems often lead to inventory issues, supply chain delays, and lost sales opportunities.",
                "At JJC Systems, we help retailers and distributors leverage Microsoft Dynamics 365 and Power Platform to unify operations, optimize supply chains, and deliver exceptional customer experiences.",
                "Our solutions enable businesses to manage inventory, automate procurement, improve customer engagement, and gain real-time visibility across their entire operation."
            ],
            checklist: ["Inventory Management", "Supply Chain Optimization", "Customer Engagement", "Order Management", "Financial Operations", "Omnichannel Commerce"]
        },
        solutions: {
            tag: "Our Retail & Distribution Solutions",
            title: "Microsoft Solutions for Retail & Distribution",
            subtitle: "Comprehensive solutions for retail, wholesale, and distribution operations",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Package",
                    title: "Inventory Management",
                    description: "Maintain accurate inventory across multiple locations with real-time tracking, automated replenishment, and demand forecasting."
                },
                {
                    icon: "Truck",
                    title: "Supply Chain Management",
                    description: "Optimize supply chain operations with supplier management, procurement automation, and logistics coordination."
                },
                {
                    icon: "Users",
                    title: "Customer Relationship Management",
                    description: "Build stronger customer relationships with integrated CRM that manages communications, preferences, and purchase history."
                },
                {
                    icon: "ShoppingCart",
                    title: "Order Management",
                    description: "Streamline order processing from order capture to fulfillment with real-time order tracking and status updates."
                },
                {
                    icon: "Building2",
                    title: "Warehouse & Logistics",
                    description: "Optimize warehouse operations with efficient picking, packing, shipping, and returns management."
                },
                {
                    icon: "PieChart",
                    title: "Business Intelligence & Reporting",
                    description: "Monitor sales performance, inventory levels, customer trends, and operational KPIs through interactive dashboards."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Retail & Distribution",
            desc: "Improve operational efficiency, customer satisfaction, and profitability with intelligent retail solutions.",
            visualIcon: "ShoppingBag",
            items: [
                {
                    icon: "Package",
                    title: "Inventory Optimization",
                    description: "Reduce stockouts and overstock with real-time inventory visibility and intelligent demand forecasting."
                },
                {
                    icon: "Users",
                    title: "Enhanced Customer Experience",
                    description: "Deliver personalized customer experiences with a complete view of customer interactions and preferences."
                },
                {
                    icon: "TrendingUp",
                    title: "Operational Efficiency",
                    description: "Streamline order processing, automate workflows, and improve supply chain visibility to reduce costs."
                }
            ],
            buttonLabel: "Talk to Retail Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Retail & Distribution Implementation Process",
            subtitle: "A structured approach for retail and distribution transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Assessment",
                    description: "We evaluate your retail operations, supply chain processes, inventory management, and customer engagement strategies."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Design",
                    description: "Our consultants design a customized Microsoft solution aligned with your retail or distribution business model."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Support",
                    description: "We deploy, configure, train, and provide ongoing support for your retail solutions."
                }
            ]
        },
        technologies: {
            tag: "Retail Technology",
            title: "Modern Retail & Distribution Technologies",
            subtitle: "Future-ready platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based retail operations"
                },
                {
                    icon: "Smartphone",
                    label: "Mobile Commerce",
                    desc: "Mobile experiences for customers and staff"
                },
                {
                    icon: "Database",
                    label: "Omnichannel Integration",
                    desc: "Seamless integration across sales channels"
                },
                {
                    icon: "BarChart3",
                    label: "Business Intelligence",
                    desc: "Real-time operational insights"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Retail & Distribution Case Studies",
            subtitle: "Real transformations from retail and distribution organizations",
            items: [
                {
                    tag: "Retail",
                    title: "Inventory Management Transformation",
                    description: "A retail chain implemented Microsoft solutions for real-time inventory tracking, automated replenishment, and demand forecasting.",
                    stat: "35%",
                    statLabel: "Inventory Accuracy"
                },
                {
                    tag: "Distribution",
                    title: "Supply Chain Optimization",
                    description: "A distribution company optimized supply chain operations with integrated procurement, supplier management, and logistics coordination.",
                    stat: "25%",
                    statLabel: "Cost Reduction"
                },
                {
                    tag: "Retail",
                    title: "Customer Engagement Improvement",
                    description: "A retailer deployed Microsoft Dynamics 365 CRM to centralize customer data and deliver personalized experiences.",
                    stat: "40%",
                    statLabel: "Customer Satisfaction"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you offer for retail and distribution?",
                    answer: "We implement Microsoft Dynamics 365, Power BI, Power Automate, and Microsoft 365 for inventory management, supply chain, CRM, order management, and reporting."
                },
                {
                    question: "How does Microsoft help with inventory management?",
                    answer: "Our solutions provide real-time inventory tracking, demand forecasting, automated replenishment, and multi-location inventory visibility."
                },
                {
                    question: "Can your solutions integrate with existing retail systems?",
                    answer: "Yes. We integrate with POS systems, e-commerce platforms, ERP systems, and other retail applications."
                },
                {
                    question: "Do you provide training for retail staff?",
                    answer: "Yes. We provide comprehensive training for store managers, warehouse staff, and support teams."
                }
            ]
        },
        cta: {
            title: "Ready to Transform Your Retail or Distribution Business?",
            description: "Empower your organization with intelligent Microsoft solutions that optimize inventory, improve customer engagement, and drive growth.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Our Retail Experts"
        },
        isPublished: true,
        order: 6
    },

    // ============================================================
    // 7. Nonprofits & Associations
    // ============================================================
    {
        title: "Microsoft Solutions for Nonprofit Operations",
        slug: "nonprofits-associations",
        urlPath: "/industries/nonprofits-associations",
        badge: "Nonprofits & Associations",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Nonprofit Operations"],
        hero: {
            description: "Empower Your Mission with Microsoft Solutions for Nonprofits",
            subDescription: "Maximize your nonprofit's impact with intelligent Microsoft solutions that simplify donor management, streamline grant administration, enhance program delivery, and improve collaboration. From fundraising to volunteer coordination, our solutions support your mission.",
            heroBadges: ["Nonprofit Solutions", "Microsoft Dynamics 365", "Donor Management"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#10B981",
            accentDark: "#059669",
            accentLight: "#34D399",
            accentSoft: "rgba(16,185,129,0.08)",
            heroStart: "#0A1E0E",
            heroEnd: "#1A3B2E",
            accentRgb: "16, 185, 129"
        },
        overview: {
            tag: "Nonprofit Solutions",
            title: "Microsoft Solutions for Modern Nonprofit Organizations",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Nonprofit organizations and associations need efficient systems to manage donors, members, grants, programs, and day-to-day operations while maximizing their impact. Disconnected systems often create inefficiencies and limit organizational growth.",
                "At JJC Systems, we help nonprofits embrace digital transformation with Microsoft Dynamics 365, Power Platform, and Microsoft 365 solutions that simplify operations, improve collaboration, and provide complete visibility across the organization.",
                "Our tailored solutions help nonprofit teams collaborate effectively, strengthen donor engagement, simplify grant management, and gain real-time insights into organizational performance."
            ],
            checklist: ["Donor Management", "Grant Administration", "Program Operations", "Volunteer Management", "Financial Management", "Impact Reporting"]
        },
        solutions: {
            tag: "Our Nonprofit Solutions",
            title: "Microsoft Solutions for Nonprofit Operations",
            subtitle: "Comprehensive solutions for donor management, grants, programs, and operations",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Users",
                    title: "Donor & Member Management",
                    description: "Build stronger relationships with donors, members, sponsors, and volunteers with centralized management of contacts, donations, and communications."
                },
                {
                    icon: "FileText",
                    title: "Grant Management",
                    description: "Track grant applications, funding opportunities, approvals, budgets, deadlines, and compliance requirements with automated workflows."
                },
                {
                    icon: "Heart",
                    title: "Program & Case Management",
                    description: "Monitor community programs, beneficiary services, and outreach initiatives with centralized program management and outcome tracking."
                },
                {
                    icon: "Users",
                    title: "Volunteer Management",
                    description: "Organize volunteer registrations, availability, schedules, assignments, and communications to improve volunteer engagement."
                },
                {
                    icon: "Building2",
                    title: "Collaboration & Document Management",
                    description: "Enhance teamwork with Microsoft 365, Teams, and SharePoint for secure document sharing and real-time collaboration."
                },
                {
                    icon: "PieChart",
                    title: "Reporting & Impact Analytics",
                    description: "Monitor donations, membership growth, program performance, grant utilization, and organizational impact with Power BI dashboards."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Nonprofits",
            desc: "Improve operational efficiency, strengthen stakeholder engagement, and maximize community impact with intelligent nonprofit solutions.",
            visualIcon: "Heart",
            items: [
                {
                    icon: "Users",
                    title: "Enhanced Donor Engagement",
                    description: "Build stronger donor relationships with complete visibility into interactions, preferences, and engagement history."
                },
                {
                    icon: "FileText",
                    title: "Simplified Grant Management",
                    description: "Streamline grant applications, funding allocation, compliance tracking, and reporting with automated workflows."
                },
                {
                    icon: "TrendingUp",
                    title: "Operational Efficiency",
                    description: "Automate administrative tasks, improve collaboration, and gain real-time insights to maximize organizational impact."
                }
            ],
            buttonLabel: "Talk to Nonprofit Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Nonprofit Implementation Process",
            subtitle: "A structured approach for nonprofit digital transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Discovery",
                    description: "We evaluate your donor management, grant administration, program operations, and volunteer engagement processes."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Planning",
                    description: "Our consultants design a customized Microsoft solution aligned with your mission and operational goals."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Support",
                    description: "We deploy, configure, train, and provide ongoing support for your nonprofit solutions."
                }
            ]
        },
        technologies: {
            tag: "Nonprofit Technology",
            title: "Modern Nonprofit Technologies",
            subtitle: "Future-ready platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based nonprofit operations"
                },
                {
                    icon: "Shield",
                    label: "Data Security",
                    desc: "Secure donor and member information"
                },
                {
                    icon: "Users",
                    label: "Collaboration Tools",
                    desc: "Microsoft Teams and SharePoint"
                },
                {
                    icon: "BarChart3",
                    label: "Impact Analytics",
                    desc: "Real-time organizational insights"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Nonprofit Case Studies",
            subtitle: "Real transformations from nonprofit organizations",
            items: [
                {
                    tag: "Nonprofit",
                    title: "Donor Management Transformation",
                    description: "A nonprofit implemented Microsoft Dynamics 365 to centralize donor information, automate communications, and manage fundraising campaigns.",
                    stat: "45%",
                    statLabel: "Donor Engagement"
                },
                {
                    tag: "Foundation",
                    title: "Grant & Program Modernization",
                    description: "A charitable foundation digitized grant lifecycle and program management with Dynamics 365 and Power Platform.",
                    stat: "35%",
                    statLabel: "Operational Efficiency"
                },
                {
                    tag: "Nonprofit",
                    title: "Collaboration & Volunteer Management",
                    description: "A community nonprofit adopted Microsoft 365, Teams, and SharePoint to improve staff and volunteer collaboration.",
                    stat: "50%",
                    statLabel: "Collaboration Improvement"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you provide for nonprofit organizations?",
                    answer: "We implement Microsoft Dynamics 365, Microsoft 365, Power BI, Power Automate, and SharePoint for donor management, grants, fundraising, and reporting."
                },
                {
                    question: "Can Microsoft Dynamics 365 manage donor and member information?",
                    answer: "Yes. Dynamics 365 centralizes donor and member data, donation history, communications, memberships, and engagement activities."
                },
                {
                    question: "How do Microsoft solutions help with grant management?",
                    answer: "Our solutions simplify grant applications, funding tracking, compliance management, budgeting, approvals, and reporting."
                },
                {
                    question: "Can Microsoft solutions improve collaboration for nonprofit teams?",
                    answer: "Absolutely. Microsoft Teams, SharePoint, and Microsoft 365 enable secure communication, document sharing, and project collaboration."
                }
            ]
        },
        cta: {
            title: "Ready to Accelerate Your Nonprofit Mission?",
            description: "Modernize your nonprofit operations with intelligent Microsoft solutions that strengthen donor relationships, streamline programs, and maximize impact.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Nonprofit Experts"
        },
        isPublished: true,
        order: 7
    },

    // ============================================================
    // 8. Education
    // ============================================================
    {
        title: "Microsoft Solutions for Education",
        slug: "education",
        urlPath: "/industries/education",
        badge: "Education",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Education"],
        hero: {
            description: "Transform Education with Microsoft Solutions",
            subDescription: "Empower educational institutions with intelligent Microsoft solutions that enhance learning experiences, streamline administration, and improve collaboration. From student management to remote learning, our solutions support academic excellence.",
            heroBadges: ["Education", "Microsoft 365 Education", "Student Management"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#6366F1",
            accentDark: "#4F46E5",
            accentLight: "#818CF8",
            accentSoft: "rgba(99,102,241,0.08)",
            heroStart: "#0A0A1E",
            heroEnd: "#1A1A3E",
            accentRgb: "99, 102, 241"
        },
        overview: {
            tag: "Education Solutions",
            title: "Microsoft Solutions for Modern Educational Institutions",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Educational institutions face increasing demands to deliver quality education while managing student records, administrative tasks, and campus operations efficiently. Disconnected systems often create inefficiencies and limit educational outcomes.",
                "At JJC Systems, we help schools, colleges, and universities leverage Microsoft 365 Education, Dynamics 365, and Power Platform to unify operations, enhance learning experiences, and improve institutional performance.",
                "Our solutions enable educators to focus on teaching while our technology handles student management, administrative workflows, and collaboration."
            ],
            checklist: ["Student Management", "Learning Management", "Administrative Automation", "Collaboration Tools", "Campus Operations", "Reporting & Analytics"]
        },
        solutions: {
            tag: "Our Education Solutions",
            title: "Microsoft Solutions for Education",
            subtitle: "Comprehensive solutions for student management, learning, and administration",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Users",
                    title: "Student Information Management",
                    description: "Manage student records, enrollment, attendance, grades, and academic progress from a centralized platform."
                },
                {
                    icon: "BookOpen",
                    title: "Learning Management Solutions",
                    description: "Deliver engaging learning experiences with Microsoft Teams for Education, SharePoint, and integrated learning platforms."
                },
                {
                    icon: "Building2",
                    title: "Administrative Automation",
                    description: "Automate administrative tasks including scheduling, registration, billing, and reporting with Power Platform solutions."
                },
                {
                    icon: "Users",
                    title: "Collaboration & Communication",
                    description: "Enable seamless communication between students, teachers, parents, and administrators with Microsoft 365 and Teams."
                },
                {
                    icon: "FileText",
                    title: "Document & Records Management",
                    description: "Securely manage student records, academic documents, and administrative files with SharePoint and Microsoft 365."
                },
                {
                    icon: "PieChart",
                    title: "Institutional Analytics",
                    description: "Monitor student performance, enrollment trends, operational efficiency, and institutional KPIs with Power BI dashboards."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Education",
            desc: "Improve learning outcomes, administrative efficiency, and institutional performance with intelligent education solutions.",
            visualIcon: "GraduationCap",
            items: [
                {
                    icon: "Users",
                    title: "Enhanced Learning Experiences",
                    description: "Deliver engaging and personalized learning experiences with integrated collaboration and learning tools."
                },
                {
                    icon: "Building2",
                    title: "Administrative Efficiency",
                    description: "Automate administrative tasks, reduce manual effort, and improve operational efficiency across campus."
                },
                {
                    icon: "TrendingUp",
                    title: "Data-Driven Decision Making",
                    description: "Make informed decisions with real-time insights into student performance, enrollment, and institutional operations."
                }
            ],
            buttonLabel: "Talk to Education Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Education Implementation Process",
            subtitle: "A structured approach for education digital transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Institutional Assessment",
                    description: "We evaluate your educational workflows, student management processes, and administrative operations."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Design",
                    description: "Our consultants design a customized Microsoft solution aligned with your educational institution's goals."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Support",
                    description: "We deploy, configure, train, and provide ongoing support for your education solutions."
                }
            ]
        },
        technologies: {
            tag: "Education Technology",
            title: "Modern Education Technologies",
            subtitle: "Future-ready platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based education platforms"
                },
                {
                    icon: "Shield",
                    label: "Data Security",
                    desc: "Secure student and institutional data"
                },
                {
                    icon: "Users",
                    label: "Collaboration Tools",
                    desc: "Microsoft Teams and SharePoint"
                },
                {
                    icon: "BookOpen",
                    label: "Learning Tools",
                    desc: "Integrated learning management"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Education Case Studies",
            subtitle: "Real transformations from educational institutions",
            items: [
                {
                    tag: "University",
                    title: "Student Management Modernization",
                    description: "A university implemented Microsoft Dynamics 365 to centralize student information, enrollment, and academic records.",
                    stat: "40%",
                    statLabel: "Administrative Efficiency"
                },
                {
                    tag: "School",
                    title: "Remote Learning Transformation",
                    description: "A school adopted Microsoft Teams for Education to deliver remote learning, collaborate, and engage students.",
                    stat: "50%",
                    statLabel: "Student Engagement"
                },
                {
                    tag: "College",
                    title: "Campus Operations Automation",
                    description: "A college automated scheduling, registration, and billing processes with Power Platform solutions.",
                    stat: "35%",
                    statLabel: "Operational Efficiency"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you offer for education institutions?",
                    answer: "We implement Microsoft 365 Education, Dynamics 365, Power BI, Power Automate, and SharePoint for student management, learning, administration, and collaboration."
                },
                {
                    question: "Can Microsoft solutions improve student management?",
                    answer: "Yes. Dynamics 365 provides comprehensive student information management with enrollment, attendance, grades, and academic progress tracking."
                },
                {
                    question: "How do you support remote learning?",
                    answer: "We implement Microsoft Teams for Education, SharePoint, and integrated learning platforms to enable engaging remote and hybrid learning experiences."
                },
                {
                    question: "Do you provide training for educators and administrators?",
                    answer: "Yes. We provide comprehensive training for teachers, administrators, and IT staff to ensure successful adoption."
                }
            ]
        },
        cta: {
            title: "Ready to Transform Your Educational Institution?",
            description: "Empower your school, college, or university with intelligent Microsoft solutions that enhance learning, streamline administration, and drive institutional success.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Education Experts"
        },
        isPublished: true,
        order: 8
    },

    // ============================================================
    // 9. Public Sector
    // ============================================================
    {
        title: "Microsoft Solutions for Public Sector",
        slug: "public-sector",
        urlPath: "/industries/public-sector",
        badge: "Public Sector",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Public Sector"],
        hero: {
            description: "Modernize Public Services with Microsoft Solutions",
            subDescription: "Transform government agencies and public sector organizations with intelligent Microsoft solutions that improve citizen services, enhance operational efficiency, and ensure transparency. From citizen service management to interdepartmental collaboration, our solutions drive public sector excellence.",
            heroBadges: ["Public Sector", "Microsoft Dynamics 365", "Citizen Services"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#1E40AF",
            accentDark: "#1E3A8A",
            accentLight: "#3B82F6",
            accentSoft: "rgba(30,64,175,0.08)",
            heroStart: "#0A0A1E",
            heroEnd: "#1A2E5F",
            accentRgb: "30, 64, 175"
        },
        overview: {
            tag: "Public Sector Solutions",
            title: "Microsoft Solutions for Modern Public Sector Organizations",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Government agencies and public sector organizations are under increasing pressure to deliver faster, more transparent, and citizen-centric services. Disconnected systems and manual processes often slow service delivery and reduce operational efficiency.",
                "At JJC Systems, we help public sector organizations accelerate digital transformation with Microsoft Dynamics 365, Power Platform, Microsoft 365, and Azure solutions that unify operations on a secure and scalable platform.",
                "Our solutions empower government departments to improve service delivery, enhance operational efficiency, make data-driven decisions, and maintain compliance and security."
            ],
            checklist: ["Citizen Service Management", "Case Management", "Budget Management", "Procurement Automation", "Document Management", "Performance Analytics"]
        },
        solutions: {
            tag: "Our Public Sector Solutions",
            title: "Microsoft Solutions for Public Sector",
            subtitle: "Comprehensive solutions for citizen services, government operations, and public administration",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Users",
                    title: "Citizen Service Management",
                    description: "Deliver faster and more efficient public services by managing citizen requests, applications, complaints, and service cases from a centralized platform."
                },
                {
                    icon: "FileText",
                    title: "Case Management",
                    description: "Track every case from submission to resolution with automated workflows, task assignments, approvals, and real-time status updates."
                },
                {
                    icon: "Building2",
                    title: "Finance & Budget Management",
                    description: "Improve financial planning by managing budgets, expenditures, grants, procurement, and financial reporting within an integrated Microsoft ecosystem."
                },
                {
                    icon: "Truck",
                    title: "Procurement & Vendor Management",
                    description: "Simplify procurement with automated purchase requests, vendor management, approval workflows, contract tracking, and purchase order management."
                },
                {
                    icon: "FileText",
                    title: "Document & Records Management",
                    description: "Digitize and securely manage government records, official documents, approvals, and correspondence using SharePoint and Microsoft 365."
                },
                {
                    icon: "PieChart",
                    title: "Reporting & Performance Analytics",
                    description: "Monitor departmental performance, service delivery, budgets, and operational KPIs through interactive Power BI dashboards."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Public Sector",
            desc: "Improve citizen service delivery, operational efficiency, and transparency with intelligent public sector solutions.",
            visualIcon: "Building2",
            items: [
                {
                    icon: "Users",
                    title: "Enhanced Citizen Services",
                    description: "Deliver faster, more transparent, and citizen-centric services with centralized case management and automated workflows."
                },
                {
                    icon: "ShieldCheck",
                    title: "Transparency & Accountability",
                    description: "Increase transparency with automated workflows, comprehensive audit trails, and real-time reporting capabilities."
                },
                {
                    icon: "TrendingUp",
                    title: "Operational Efficiency",
                    description: "Automate administrative tasks, improve interdepartmental collaboration, and reduce operational costs across government organizations."
                }
            ],
            buttonLabel: "Talk to Public Sector Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Public Sector Implementation Process",
            subtitle: "A structured approach for public sector digital transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Government Assessment",
                    description: "We evaluate existing government workflows, citizen services, finance operations, and departmental collaboration needs."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Design",
                    description: "Our consultants design a Microsoft solution tailored to your department's operational goals and compliance requirements."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Support",
                    description: "We deploy, configure, train, and provide ongoing support for your public sector solutions."
                }
            ]
        },
        technologies: {
            tag: "Public Sector Technology",
            title: "Modern Public Sector Technologies",
            subtitle: "Secure and compliant platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Secure cloud-based government operations"
                },
                {
                    icon: "Shield",
                    label: "Security & Compliance",
                    desc: "Enterprise-grade security and regulatory compliance"
                },
                {
                    icon: "Users",
                    label: "Collaboration Tools",
                    desc: "Microsoft Teams and SharePoint"
                },
                {
                    icon: "BarChart3",
                    label: "Performance Analytics",
                    desc: "Real-time government operational insights"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Public Sector Case Studies",
            subtitle: "Real transformations from government and public sector organizations",
            items: [
                {
                    tag: "Government",
                    title: "Digital Citizen Service Portal",
                    description: "A government department implemented Microsoft Dynamics 365 for citizen service management, digitizing citizen requests, complaints, and permits.",
                    stat: "55%",
                    statLabel: "Response Time Improvement"
                },
                {
                    tag: "Public Agency",
                    title: "Budget & Procurement Automation",
                    description: "A public agency automated procurement approvals, vendor management, purchase orders, and budget monitoring with Dynamics 365 and Power Platform.",
                    stat: "40%",
                    statLabel: "Process Efficiency"
                },
                {
                    tag: "Public Sector",
                    title: "Department Collaboration Platform",
                    description: "A public sector organization deployed Microsoft 365, Teams, and SharePoint to improve collaboration between departments.",
                    stat: "45%",
                    statLabel: "Collaboration Improvement"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you provide for the public sector?",
                    answer: "We implement Microsoft Dynamics 365, Microsoft 365, Azure, Power BI, Power Apps, and SharePoint for citizen services, procurement, finance, and reporting."
                },
                {
                    question: "Can Microsoft Dynamics 365 improve citizen service management?",
                    answer: "Yes. Dynamics 365 enables organizations to manage citizen requests, cases, applications, permits, and service delivery through a centralized platform."
                },
                {
                    question: "Can Microsoft solutions integrate with existing government systems?",
                    answer: "Yes. We integrate with ERP systems, finance applications, HRMS, GIS platforms, and other government applications."
                },
                {
                    question: "Do you provide implementation and training for government staff?",
                    answer: "Yes. We offer complete implementation services, including user training and change management for government teams."
                }
            ]
        },
        cta: {
            title: "Ready to Build a Smarter Public Sector?",
            description: "Transform public service delivery with intelligent Microsoft solutions that modernize operations, improve citizen experiences, and drive digital transformation.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Public Sector Experts"
        },
        isPublished: true,
        order: 9
    },

    // ============================================================
    // 10. Construction & Field Services
    // ============================================================
    {
        title: "Microsoft Solutions for Construction & Field Services",
        slug: "construction-field-services",
        urlPath: "/industries/construction-field-services",
        badge: "Construction & Field Services",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Construction & Field Services"],
        hero: {
            description: "Optimize Construction & Field Operations with Microsoft Solutions",
            subDescription: "Transform your construction or field service business with intelligent Microsoft solutions that streamline project management, resource allocation, equipment tracking, and field operations. From construction projects to field service delivery, our solutions drive efficiency and profitability.",
            heroBadges: ["Construction", "Field Services", "Microsoft Dynamics 365"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#D97706",
            accentDark: "#B45309",
            accentLight: "#F59E0B",
            accentSoft: "rgba(217,119,6,0.08)",
            heroStart: "#1A0E0A",
            heroEnd: "#3B2E0A",
            accentRgb: "217, 119, 6"
        },
        overview: {
            tag: "Construction & Field Services",
            title: "Microsoft Solutions for Modern Construction & Field Services",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Construction and field service businesses face unique challenges in managing projects, resources, equipment, and field operations across multiple sites. Disconnected systems often lead to project delays, cost overruns, and reduced profitability.",
                "At JJC Systems, we help construction and field service organizations leverage Microsoft Dynamics 365 and Power Platform to unify operations, optimize resource utilization, and gain real-time visibility into project performance.",
                "From project planning and resource allocation to equipment tracking and field service delivery, our solutions help you deliver projects on time and within budget."
            ],
            checklist: ["Project Management", "Resource Allocation", "Equipment Tracking", "Field Service Management", "Financial Control", "Safety & Compliance"]
        },
        solutions: {
            tag: "Our Construction Solutions",
            title: "Microsoft Solutions for Construction & Field Services",
            subtitle: "Comprehensive solutions for project management, field operations, and resource optimization",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Building2",
                    title: "Construction Project Management",
                    description: "Manage construction projects from planning to completion with task tracking, milestone monitoring, budgeting, and team collaboration."
                },
                {
                    icon: "Users",
                    title: "Resource & Workforce Management",
                    description: "Optimize workforce allocation by matching the right people to the right projects based on skills, availability, and location."
                },
                {
                    icon: "Truck",
                    title: "Equipment & Asset Management",
                    description: "Track equipment inventory, maintenance schedules, utilization, and availability across multiple construction sites."
                },
                {
                    icon: "Clock",
                    title: "Field Service Management",
                    description: "Manage field service operations with scheduling, dispatching, work order management, and real-time status updates."
                },
                {
                    icon: "Receipt",
                    title: "Project Financial Management",
                    description: "Manage project budgets, costs, invoicing, and financial reporting with integrated financial management solutions."
                },
                {
                    icon: "PieChart",
                    title: "Operational Reporting & Analytics",
                    description: "Monitor project progress, resource utilization, equipment performance, and operational KPIs through interactive dashboards."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for Construction & Field Services",
            desc: "Improve project delivery, resource utilization, and profitability with intelligent construction solutions.",
            visualIcon: "Building2",
            items: [
                {
                    icon: "Building2",
                    title: "Better Project Delivery",
                    description: "Deliver construction projects on time and within budget with complete visibility into project status, resources, and financials."
                },
                {
                    icon: "Users",
                    title: "Optimized Resource Utilization",
                    description: "Maximize workforce and equipment utilization with intelligent resource planning and allocation."
                },
                {
                    icon: "TrendingUp",
                    title: "Increased Profitability",
                    description: "Improve financial performance with accurate project costing, efficient billing, and data-driven business decisions."
                }
            ],
            buttonLabel: "Talk to Construction Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our Construction Implementation Process",
            subtitle: "A proven approach for construction and field services transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Discovery",
                    description: "We evaluate your construction workflows, project management processes, resource allocation, and field operations."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Planning",
                    description: "Our consultants design a customized Microsoft solution aligned with your construction business objectives."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Deployment & Support",
                    description: "We implement, configure, train, and provide ongoing support for your construction solutions."
                }
            ]
        },
        technologies: {
            tag: "Construction Technology",
            title: "Modern Construction Technologies",
            subtitle: "Future-ready platforms built on Microsoft technologies",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based construction operations"
                },
                {
                    icon: "Shield",
                    label: "Data Security",
                    desc: "Secure project and client data"
                },
                {
                    icon: "Smartphone",
                    label: "Mobile Access",
                    desc: "Access project data from the field"
                },
                {
                    icon: "Database",
                    label: "Integration",
                    desc: "Seamless system integration"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "Construction & Field Services Case Studies",
            subtitle: "Real transformations from construction and field service organizations",
            items: [
                {
                    tag: "Construction",
                    title: "Construction Project Management",
                    description: "A construction company implemented Microsoft Dynamics 365 for project planning, resource allocation, and financial management.",
                    stat: "30%",
                    statLabel: "Project Efficiency"
                },
                {
                    tag: "Field Services",
                    title: "Field Service Management Transformation",
                    description: "A field service provider deployed Microsoft solutions for scheduling, dispatching, and work order management.",
                    stat: "35%",
                    statLabel: "Service Efficiency"
                },
                {
                    tag: "Construction",
                    title: "Equipment Management Optimization",
                    description: "A construction firm implemented equipment tracking and maintenance scheduling with Microsoft solutions.",
                    stat: "25%",
                    statLabel: "Equipment Utilization"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you offer for construction and field services?",
                    answer: "We implement Microsoft Dynamics 365, Power BI, Power Automate, and Microsoft 365 for project management, resource allocation, equipment tracking, and field operations."
                },
                {
                    question: "Can Microsoft Dynamics 365 manage construction projects?",
                    answer: "Yes. Dynamics 365 provides comprehensive project management with task tracking, milestones, budgeting, resource allocation, and real-time reporting."
                },
                {
                    question: "How does Microsoft help with equipment management?",
                    answer: "Our solutions provide real-time equipment tracking, maintenance scheduling, utilization monitoring, and availability management."
                },
                {
                    question: "Can your solutions integrate with existing construction systems?",
                    answer: "Yes. We integrate with ERP systems, accounting software, project management platforms, and other construction applications."
                }
            ]
        },
        cta: {
            title: "Ready to Transform Your Construction or Field Service Business?",
            description: "Empower your organization with intelligent Microsoft solutions that improve project delivery, optimize resources, and drive growth.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Construction Experts"
        },
        isPublished: true,
        order: 10
    },

    // ============================================================
    // 11. Small & Mid-Market Enterprises
    // ============================================================
    {
        title: "Microsoft Solutions for Small & Mid-Market Enterprises",
        slug: "small-mid-market-enterprises",
        urlPath: "/industries/small-mid-market-enterprises",
        badge: "SME",
        breadcrumb: ["Home", "Industries", "Microsoft Solutions for Small & Mid-Market Enterprises"],
        hero: {
            description: "Accelerate Business Growth with Microsoft Solutions",
            subDescription: "Empower your small or mid-market enterprise with flexible, scalable, and cost-effective Microsoft solutions that streamline operations, improve customer engagement, and enable smarter decisions. From CRM to business intelligence, our solutions help growing businesses compete in today's digital economy.",
            heroBadges: ["SME Solutions", "Microsoft Dynamics 365", "Business Growth"],
            heroImage: { url: "", publicId: "" }
        },
        theme: {
            accent: "#0284C7",
            accentDark: "#0369A1",
            accentLight: "#38BDF8",
            accentSoft: "rgba(2,132,199,0.08)",
            heroStart: "#0A1628",
            heroEnd: "#1A3A5F",
            accentRgb: "2, 132, 199"
        },
        overview: {
            tag: "SME Solutions",
            title: "Microsoft Solutions for Small & Mid-Market Enterprises",
            brandLabel: "JJC Systems",
            image: { url: "", publicId: "" },
            paragraphs: [
                "Small and mid-market enterprises need flexible, scalable, and cost-effective technology to compete in today's digital economy. As businesses grow, managing sales, finance, inventory, customer relationships, and operations across disconnected systems becomes increasingly difficult.",
                "At JJC Systems, we help growing businesses streamline operations, improve customer engagement, and make smarter decisions with Microsoft Dynamics 365, Microsoft 365, Power Platform, Power BI, and Azure solutions.",
                "From sales and customer relationship management to finance, inventory, operations, reporting, and workflow automation, our Microsoft solutions bring your entire business together on one intelligent platform."
            ],
            checklist: ["Customer Relationship Management", "Sales & Opportunity Management", "Finance & Accounting", "Inventory & Warehouse Management", "Business Intelligence", "Workflow Automation"]
        },
        solutions: {
            tag: "Our SME Solutions",
            title: "Microsoft Solutions for Small & Mid-Market Enterprises",
            subtitle: "Comprehensive solutions for growing businesses to streamline operations and accelerate growth",
            bg: "#ffffff",
            columns: 3,
            alignLeft: true,
            items: [
                {
                    icon: "Users",
                    title: "Customer Relationship Management",
                    description: "Build stronger customer relationships with Dynamics 365 CRM for managing leads, opportunities, communications, and service requests from one platform."
                },
                {
                    icon: "Briefcase",
                    title: "Sales & Opportunity Management",
                    description: "Track your sales pipeline, monitor opportunities, forecast revenue, and improve conversion rates with intelligent sales automation."
                },
                {
                    icon: "Receipt",
                    title: "Finance & Accounting Management",
                    description: "Simplify financial operations through automated invoicing, accounts payable, accounts receivable, and financial reporting."
                },
                {
                    icon: "Package",
                    title: "Inventory & Warehouse Management",
                    description: "Manage inventory levels, stock movement, warehouse operations, and order fulfillment with real-time visibility."
                },
                {
                    icon: "PieChart",
                    title: "Business Intelligence & Reporting",
                    description: "Gain real-time insights into sales, finance, operations, and customer performance through interactive Power BI dashboards."
                },
                {
                    icon: "Workflow",
                    title: "Workflow Automation",
                    description: "Automate repetitive business processes, approvals, document management, and notifications using Microsoft Power Automate."
                }
            ]
        },
        benefits: {
            tag: "Benefits",
            title: "Benefits of Microsoft Solutions for SMEs",
            desc: "Improve productivity, reduce operational costs, and scale confidently with intelligent business solutions.",
            visualIcon: "Rocket",
            items: [
                {
                    icon: "Users",
                    title: "Improved Customer Relationships",
                    description: "Build stronger customer relationships with a complete view of interactions, preferences, and engagement history."
                },
                {
                    icon: "Rocket",
                    title: "Increased Sales Productivity",
                    description: "Automate sales processes, improve pipeline visibility, and accelerate deal closure with intelligent sales tools."
                },
                {
                    icon: "TrendingUp",
                    title: "Scalable Business Growth",
                    description: "Support sustainable growth with scalable solutions that grow with your business and adapt to changing needs."
                }
            ],
            buttonLabel: "Talk to SME Experts"
        },
        implementationProcess: {
            tag: "Process",
            title: "Our SME Implementation Process",
            subtitle: "A structured approach for small and mid-market enterprise transformation",
            steps: [
                {
                    step: 1,
                    icon: "Search",
                    title: "Business Assessment",
                    description: "We evaluate your current systems, business workflows, sales processes, and future business goals."
                },
                {
                    step: 2,
                    icon: "Settings",
                    title: "Solution Planning",
                    description: "Our consultants design a customized implementation strategy aligned with your business objectives and growth plans."
                },
                {
                    step: 3,
                    icon: "Rocket",
                    title: "Implementation & Support",
                    description: "We deploy, configure, train, and provide ongoing support for your Microsoft solutions."
                }
            ]
        },
        technologies: {
            tag: "SME Technology",
            title: "Modern SME Technologies",
            subtitle: "Future-ready platforms built on Microsoft technologies for growing businesses",
            columns: 4,
            items: [
                {
                    icon: "Cloud",
                    label: "Cloud Solutions",
                    desc: "Scalable cloud-based business operations"
                },
                {
                    icon: "Shield",
                    label: "Data Security",
                    desc: "Secure business data and applications"
                },
                {
                    icon: "Smartphone",
                    label: "Mobile Access",
                    desc: "Access business data from anywhere"
                },
                {
                    icon: "BarChart3",
                    label: "Business Intelligence",
                    desc: "Real-time business insights"
                }
            ],
            footerLink: ""
        },
        caseStudies: {
            tag: "Success Stories",
            title: "SME Case Studies",
            subtitle: "Real transformations from small and mid-market enterprises",
            items: [
                {
                    tag: "Distribution",
                    title: "CRM & Sales Transformation",
                    description: "A growing distribution company implemented Microsoft Dynamics 365 CRM to centralize customer data, automate follow-ups, and improve pipeline visibility.",
                    stat: "45%",
                    statLabel: "Sales Efficiency"
                },
                {
                    tag: "Manufacturing",
                    title: "Finance & Operations Modernization",
                    description: "A mid-sized manufacturing business replaced manual processes with Dynamics 365 Business Central for invoicing, financial reporting, and inventory management.",
                    stat: "35%",
                    statLabel: "Cost Reduction"
                },
                {
                    tag: "Retail",
                    title: "Business Intelligence Implementation",
                    description: "A retail business implemented Power BI dashboards to monitor sales performance, inventory levels, and customer trends in real time.",
                    stat: "50%",
                    statLabel: "Decision Speed"
                }
            ]
        },
        faqs: {
            tag: "Frequently Asked Questions",
            title: "Frequently Asked Questions",
            items: [
                {
                    question: "What Microsoft solutions do you provide for small and mid-market enterprises?",
                    answer: "We implement Microsoft Dynamics 365, Business Central, Microsoft 365, Azure, Power BI, Power Apps, and Power Automate for sales, finance, operations, inventory, customer management, and reporting."
                },
                {
                    question: "Can Microsoft Dynamics 365 help growing businesses?",
                    answer: "Yes. Dynamics 365 helps businesses manage customer relationships, sales, finance, inventory, operations, and reporting from one integrated platform."
                },
                {
                    question: "Do you provide Microsoft implementation services?",
                    answer: "Absolutely. We provide complete implementation services including consulting, solution design, deployment, customization, integration, data migration, user training, and ongoing support."
                },
                {
                    question: "Can Microsoft solutions integrate with our existing business applications?",
                    answer: "Yes. Our experts integrate Dynamics 365 with ERP systems, accounting software, CRM platforms, e-commerce solutions, and other business applications."
                }
            ]
        },
        cta: {
            title: "Ready to Grow Your Business with Microsoft Solutions?",
            description: "Transform your business with intelligent Microsoft solutions that streamline operations, improve customer experiences, and accelerate growth. Partner with JJC Systems to build a connected, scalable, and future-ready enterprise.",
            primaryLabel: "Get Started Today",
            secondaryLabel: "Talk to Our SME Experts"
        },
        isPublished: true,
        order: 11
    }
];

const seedIndustries = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");

        await Industry.deleteMany({});
        await Industry.insertMany(industries);

        console.log("All 11 Industries Seeded Successfully!");
        console.log("Total Documents Inserted:", industries.length);
        process.exit(0);
    } catch (error) {
        console.error("Error seeding industries:", error);
        process.exit(1);
    }
};

seedIndustries();