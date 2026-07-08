const mongoose = require("mongoose");
const dotenv = require("dotenv");
const slugify = require("slugify");

const Platform = require("../models/Platform");
const Category = require("../models/Category");

dotenv.config();

const data = {
  title: "Dynamics 365 Finance",
  badge:
    "EMPOWER YOUR FINANCIAL OPERATIONS WITH MICROSOFT DYNAMICS 365 FINANCE.",
  shortDescription:
    "In today's fast-changing business environment, organizations need more than traditional accounting tools to manage financial complexity. Businesses require real-time financial visibility, automation, compliance readiness, and intelligent forecasting to stay competitive. This is where Microsoft Dynamics 365 Finance becomes a powerful solution.",
  breadcrumb: ["Home", "Platforms", "Dynamics 365 Finance"],
  hero: {
    heading: "Dynamics 365 Finance",
    highlightedHeading: "Empower Your Financial Operations",
    description:
      "Microsoft Dynamics 365 Finance helps organizations streamline financial operations, automate accounting processes, and gain complete control over global financial management.",
    subDescription:
      "JJC Systems implements Microsoft Dynamics 365 Finance solutions end-to-end — from strategy and configuration to training and ongoing support.",
    badges: [
      "Microsoft Solutions Partner",
      "Finance Transformation Experts",
      "End-to-End Support",
    ],
  },
  overview: {
    tag: "WHAT IS DYNAMICS 365 FINANCE?",
    title: "Dynamics 365 Finance Service",
    brandLabel: "Dynamics 365 Finance",
    paragraphs: [
      "Our Dynamics 365 Finance Service helps organizations streamline financial operations, automate accounting processes, and gain complete control over global financial management. As a trusted Microsoft Dynamics 365 consultant, we deliver end-to-end solutions including implementation, migration, integration, reporting, and ongoing support.",
      "Whether you are upgrading from legacy ERP systems or implementing a cloud-based financial platform for the first time, our Dynamics 365 consulting services ensure a smooth and successful transformation. From strategy to implementation, JJC Systems helps you unlock the full potential of Dynamics 365 Finance.",
    ],
    checklist: [
      "Dynamics 365 Finance implementation",
      "Financial system configuration",
      "ERP modernization consulting",
      "Migration from legacy systems",
      "Integration with Microsoft ecosystem",
      "Financial reporting & analytics",
      "General Ledger (GL) management",
      "Accounts Payable (AP)",
      "Accounts Receivable (AR)",
      "Fixed asset management",
      "Cash flow management",
      "Budgeting and forecasting",
      "Bank reconciliation",
      "Multi-currency operations",
      "Tax management",
      "Financial consolidation",
      "Ongoing support & optimization",
    ],
  },
  capabilities: {
    tag: "WHY CHOOSE OUR DYNAMICS 365 FINANCE SERVICE?",
    title: "Tailored Financial Solutions Aligned with Your Business",
    subtitle:
      "Financial management is the backbone of every organization. Poor financial systems lead to delayed reporting, errors in accounting, compliance risks, and inefficient decision-making. Our consultants design tailored financial solutions that align with your business structure and growth goals. We focus on delivering scalable, secure, and intelligent finance solutions built on Microsoft cloud technology.",
    items: [
      {
        icon: "Settings",
        title: "Financial System Configuration",
        description:
          "Configure Dynamics 365 Finance to match your business structure and requirements.",
      },
      {
        icon: "Server",
        title: "ERP Modernization Consulting",
        description:
          "Modernize your financial operations with cloud-based ERP solutions.",
      },
      {
        icon: "Database",
        title: "Migration from Legacy Systems",
        description: "Securely migrate financial data from legacy ERP systems.",
      },
      {
        icon: "Plug",
        title: "Integration with Microsoft Ecosystem",
        description: "Seamlessly integrate with Power BI, Excel, Teams, and Azure.",
      },
    ],
  },
  implementation: {
    tag: "DYNAMICS 365 FINANCE IMPLEMENTATION SERVICES",
    title: "Proper Planning and Structured Execution for Success",
    subtitle:
      "A successful ERP finance system starts with proper planning and structured execution. Our implementation approach ensures minimal disruption and maximum efficiency. Our implementation methodology follows Microsoft best practices to ensure accuracy, scalability, and long-term stability.",
    items: [
      {
        icon: "ClipboardList",
        title: "Business Requirement Analysis",
        description: "Understand your financial processes and business requirements.",
      },
      {
        icon: "Settings",
        title: "System Architecture Design",
        description: "Design a scalable system architecture for financial operations.",
      },
      {
        icon: "Database",
        title: "General Ledger Configuration",
        description: "Configure general ledger and chart of accounts for your business.",
      },
      {
        icon: "Shield",
        title: "Compliance Setup",
        description: "Set up tax configuration and compliance for global operations.",
      },
    ],
  },
  financialManagement: {
    tag: "FINANCIAL MANAGEMENT & ACCOUNTING SOLUTIONS",
    title: "Powerful Tools to Manage Global Financial Operations",
    subtitle:
      "Microsoft Dynamics 365 Finance provides powerful tools to manage global financial operations. Our consulting services help organizations configure and optimize these features for maximum value. With structured financial processes, businesses gain better control and improved decision-making capabilities.",
    items: [
      {
        icon: "Database",
        title: "General Ledger Management",
        description: "Manage general ledger with structured accounting processes.",
      },
      {
        icon: "CreditCard",
        title: "Accounts Payable & Receivable",
        description: "Streamline AP and AR processes for efficient financial management.",
      },
      {
        icon: "Building",
        title: "Fixed Asset Management",
        description: "Track and manage fixed assets with automated depreciation.",
      },
      {
        icon: "TrendingUp",
        title: "Budgeting & Forecasting",
        description: "Plan budgets and forecast financial performance with confidence.",
      },
    ],
  },
  migration: {
    tag: "MIGRATION SERVICES FOR DYNAMICS 365 FINANCE",
    title: "Secure and Seamless Migration from Legacy Systems",
    subtitle:
      "Migrating from legacy ERP systems can be complex and risky without proper planning. Our experts ensure secure and seamless migration to Dynamics 365 Finance. We ensure data integrity and business continuity throughout the migration process.",
    items: [
      {
        icon: "Server",
        title: "Legacy ERP Migration",
        description: "Migrate from Microsoft Dynamics AX, SAP, Oracle, and QuickBooks.",
      },
      {
        icon: "Database",
        title: "Data Extraction & Cleansing",
        description: "Extract and cleanse financial data from legacy systems.",
      },
      {
        icon: "Shield",
        title: "Validation & Reconciliation",
        description: "Validate and reconcile data for accuracy and integrity.",
      },
      {
        icon: "CheckCircle",
        title: "Post-Migration Support",
        description: "Provide post-migration support for smooth business continuity.",
      },
    ],
  },
  integration: {
    tag: "INTEGRATION WITH MICROSOFT ECOSYSTEM",
    title: "Unified Business Ecosystem for Real-Time Data Flow",
    subtitle:
      "Modern financial systems must integrate seamlessly with other business applications. Our Dynamics 365 Finance Service includes integration with Microsoft and third-party platforms to create a unified business ecosystem. This integration ensures real-time data flow and improved financial transparency across departments.",
    items: [
      {
        icon: "BarChart",
        title: "Power BI Integration",
        description: "Connect with Power BI for advanced financial reporting and analytics.",
      },
      {
        icon: "FileText",
        title: "Microsoft Excel Integration",
        description: "Seamlessly work with financial data in Excel.",
      },
      {
        icon: "Users",
        title: "Teams Collaboration",
        description: "Collaborate with Teams for better financial operations.",
      },
      {
        icon: "Cloud",
        title: "Azure Services Integration",
        description: "Integrate with Azure for scalable cloud infrastructure.",
      },
    ],
  },
  reporting: {
    tag: "FINANCIAL REPORTING & ANALYTICS",
    title: "Intelligent Reporting Systems for Business Success",
    subtitle:
      "Accurate financial reporting is critical for business success. We help organizations build intelligent reporting systems using Dynamics 365 Finance and Power BI. With real-time analytics, businesses can make informed strategic decisions quickly.",
    items: [
      {
        icon: "BarChart",
        title: "Profit & Loss Reports",
        description: "Generate accurate P&L reports for business performance tracking.",
      },
      {
        icon: "PieChart",
        title: "Balance Sheet Dashboards",
        description: "Monitor financial health with balance sheet dashboards.",
      },
      {
        icon: "TrendingUp",
        title: "Financial Forecasting",
        description: "Forecast financial performance with AI-driven analytics.",
      },
      {
        icon: "Target",
        title: "Executive KPI Dashboards",
        description: "Track key financial metrics with executive dashboards.",
      },
    ],
  },
  workflowAutomation: {
    tag: "WORKFLOW AUTOMATION IN FINANCE OPERATIONS",
    title: "Automate Financial Processes for Efficiency and Accuracy",
    subtitle:
      "Manual financial processes slow down business operations and increase the risk of human error. We help organizations automate financial workflows using Microsoft Dynamics 365 Finance and Power Platform. Automation improves accuracy, reduces processing time, and enhances operational efficiency.",
    items: [
      {
        icon: "FileText",
        title: "Invoice Processing Workflows",
        description: "Automate invoice processing with intelligent workflows.",
      },
      {
        icon: "CheckCircle",
        title: "Approval Management Systems",
        description: "Streamline approvals with automated approval workflows.",
      },
      {
        icon: "CreditCard",
        title: "Expense Management Automation",
        description: "Automate expense reporting and approval processes.",
      },
      {
        icon: "Zap",
        title: "Payment Processing Workflows",
        description: "Automate payment processing with integrated workflows.",
      },
    ],
  },
  supportServices: {
    tag: "MANAGED SUPPORT SERVICES",
    title: "Continuous Support for Optimized Financial Systems",
    subtitle:
      "Our relationship does not end after implementation. We provide continuous support to ensure your financial system remains optimized and secure. We ensure your Dynamics 365 Finance environment evolves with your business needs.",
    items: [
      {
        icon: "Monitor",
        title: "System Monitoring",
        description: "Monitor system performance with proactive alerts and monitoring.",
      },
      {
        icon: "Settings",
        title: "Performance Optimization",
        description: "Optimize system performance for better user experience.",
      },
      {
        icon: "Shield",
        title: "Compliance Updates",
        description: "Keep your system compliant with regulatory updates.",
      },
      {
        icon: "LifeBuoy",
        title: "User Support",
        description: "Provide user support and issue resolution for your finance team.",
      },
    ],
  },
  benefits: {
    tag: "BUSINESS BENEFITS",
    title: "Unlock the Power of Dynamics 365 Finance Service",
    description:
      "Implementing Microsoft Dynamics 365 Finance provides several long-term advantages for businesses of all sizes.",
    buttonLabel: "Schedule a Consultation",
    items: [
      {
        title: "Real-Time Financial Visibility",
        description:
          "Gain instant access to financial data and performance metrics across departments.",
      },
      {
        title: "Improved Decision-Making",
        description: "Make faster and smarter business decisions using AI-driven insights.",
      },
      {
        title: "Strong Compliance & Security",
        description:
          "Ensure compliance with global financial regulations and data protection standards.",
      },
      {
        title: "Cost Efficiency",
        description: "Reduce operational costs by automating manual financial processes.",
      },
      {
        title: "Scalable Financial System",
        description:
          "Easily expand operations across regions, currencies, and business units.",
      },
      {
        title: "Enhanced Productivity",
        description:
          "Improve finance team efficiency with automated workflows and centralized data.",
      },
    ],
  },
  industries: {
    tag: "INDUSTRIES WE SERVE",
    title: "Tailored Solutions for Every Industry",
    subtitle:
      "Our Dynamics 365 Finance Service is designed for multiple industries. Each solution is customized based on industry-specific financial requirements.",
    items: [
      { icon: "Factory", title: "Manufacturing", description: "Financial Operations" },
      { icon: "ShoppingCart", title: "Retail", description: "Financial Management" },
      { icon: "HeartPulse", title: "Healthcare", description: "Financial Compliance" },
      { icon: "Building", title: "Construction", description: "Project Financials" },
      { icon: "Landmark", title: "Financial Services", description: "Regulatory Compliance" },
      { icon: "Truck", title: "Logistics", description: "Financial Operations" },
      { icon: "School", title: "Education", description: "Budget Management" },
      { icon: "Briefcase", title: "Professional Services", description: "Financial Management" },
      { icon: "Server", title: "IT & Software", description: "Financial Operations" },
      { icon: "Building2", title: "Government", description: "Public Financials" },
    ],
    footerLink: "Explore All Industries",
  },
  implementationProcess: {
    tag: "OUR CONSULTING PROCESS",
    title: "Structured Approach for Successful Implementation",
    subtitle:
      "We follow a structured approach to ensure successful implementation of your Dynamics 365 Finance environment.",
    steps: [
      {
        step: 1,
        icon: "Search",
        title: "Discovery Phase",
        description: "Understand financial processes and business requirements.",
      },
      {
        step: 2,
        icon: "ClipboardList",
        title: "Solution Design",
        description: "Create a customized architecture for Dynamics 365 Finance.",
      },
      {
        step: 3,
        icon: "Settings",
        title: "Implementation",
        description: "Configure system modules and financial workflows.",
      },
      {
        step: 4,
        icon: "Database",
        title: "Data Migration",
        description: "Securely migrate financial data from legacy systems.",
      },
      {
        step: 5,
        icon: "Plug",
        title: "Integration",
        description: "Connect finance system with Microsoft and third-party tools.",
      },
      {
        step: 6,
        icon: "CheckCircle",
        title: "Testing & Validation",
        description: "Ensure accuracy and performance before go-live.",
      },
      {
        step: 7,
        icon: "LifeBuoy",
        title: "Support & Optimization",
        description: "Provide ongoing improvements and technical support.",
      },
    ],
  },
  whyChooseUs: {
    tag: "WHY CHOOSE OUR DYNAMICS 365 FINANCE SERVICE?",
    title: "Your Trusted Partner for Financial Excellence",
    subtitle:
      "Organizations trust us because we deliver reliable, scalable, and business-focused financial solutions. Our goal is to help businesses achieve financial excellence through modern ERP transformation.",
    items: [
      {
        icon: "Award",
        title: "Certified Microsoft Experts",
        description:
          "Our team consists of certified Microsoft Dynamics 365 experts with deep financial expertise.",
      },
      {
        icon: "Target",
        title: "End-to-End Finance Transformation",
        description: "We provide complete finance transformation from strategy to implementation.",
      },
      {
        icon: "Shield",
        title: "Secure Migration & Integration",
        description: "We ensure secure data migration and seamless integration with your systems.",
      },
      {
        icon: "LifeBuoy",
        title: "Long-Term Support Partnership",
        description: "We provide ongoing support and optimization for long-term success.",
      },
    ],
  },
  caseStudies: {
    tag: "SUCCESS STORIES",
    title: "Real Results from Real Businesses",
    subtitle:
      "See how JJC Systems has helped organizations transform their financial operations with Dynamics 365 Finance solutions.",
    items: [
      {
        tag: "Manufacturing",
        title: "Reduced Financial Close Time by 60% with Dynamics 365 Finance",
        description:
          "A global manufacturing company reduced their month-end financial close time from 15 days to 6 days using automated financial workflows and real-time reporting.",
        stat: "60%",
        statLabel: "Faster Financial Close",
      },
      {
        tag: "Financial Services",
        title: "Achieved 99.9% Financial Data Accuracy with Automated Reconciliation",
        description:
          "A financial services firm achieved near-perfect data accuracy by automating reconciliation processes and eliminating manual data entry errors.",
        stat: "99.9%",
        statLabel: "Data Accuracy Achieved",
      },
      {
        tag: "Retail",
        title: "Increased Financial Visibility by 70% with Real-Time Dashboards",
        description:
          "A retail chain gained 70% better financial visibility using Power BI dashboards integrated with Dynamics 365 Finance for real-time performance monitoring.",
        stat: "70%",
        statLabel: "Financial Visibility Increase",
      },
    ],
  },
  faqs: {
    tag: "FREQUENTLY ASKED QUESTIONS",
    title: "Got Questions? We've Got Answers.",
    items: [
      {
        question: "What is Dynamics 365 Finance Service?",
        answer:
          "It is a consulting service that helps businesses implement, configure, migrate, integrate, and support Microsoft Dynamics 365 Finance for financial management.",
      },
      {
        question: "What does Microsoft Dynamics 365 Finance do?",
        answer:
          "It helps organizations manage accounting, budgeting, forecasting, compliance, and global financial operations in a unified cloud platform.",
      },
      {
        question: "Can Dynamics 365 Finance integrate with other Microsoft tools?",
        answer:
          "Yes, it integrates with Power BI, Excel, Teams, Azure, and other Microsoft applications for seamless operations.",
      },
      {
        question: "Do you provide migration services?",
        answer:
          "Yes, we provide secure migration from legacy ERP systems like SAP, Oracle, and Dynamics AX.",
      },
      {
        question: "Is Dynamics 365 Finance suitable for large enterprises?",
        answer: "Yes, it is designed for medium and large enterprises with complex financial operations.",
      },
      {
        question: "Do you offer ongoing support?",
        answer:
          "Yes, we provide full managed support including monitoring, optimization, and troubleshooting.",
      },
      {
        question: "Can financial reports be customized?",
        answer:
          "Yes, we build custom dashboards and reports using Power BI and Dynamics 365 tools.",
      },
      {
        question: "How long does implementation take?",
        answer:
          "It depends on business size and complexity, typically ranging from a few weeks to several months.",
      },
      {
        question: "Is Dynamics 365 Finance cloud-based?",
        answer: "Yes, it is a fully cloud-based ERP financial management solution.",
      },
      {
        question: "Why choose your consulting services?",
        answer:
          "Because we provide expert-led implementation, integration, migration, and long-term support tailored to your business needs.",
      },
    ],
  },
  cta: {
    title: "Ready to Transform Your Financial Operations with Dynamics 365 Finance?",
    description:
      "Let's empower your organization with modern financial management to gain real-time visibility, automate processes, and drive business growth.",
    primaryLabel: "Schedule a Consultation",
    secondaryLabel: "Request an Assessment",
  },
  theme: {
    accent: "#00A3AD",
    accentDark: "#00858A",
    accentLight: "#33BCC6",
    accentSoft: "rgba(0,163,173,0.08)",
    heroStart: "#0A1A1A",
    heroEnd: "#005A5A",
    accentRgb: "0,163,173",
  },
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const category = await Category.findOne({ slug: "platforms" });

    const sub = category.subcategories.find(
      (x) => x.slug === "dynamics-365-finance-service"
    );

    if (!sub) {
      throw new Error("subcategory not found");
    }

    await Platform.deleteOne({ slug: "dynamics-365-finance-service" });

    await Platform.create({
      ...data,
      slug: "dynamics-365-finance-service",
      urlPath: "/platforms/dynamics-365-finance-service",
      subCategory: sub._id,
      isPublished: true,
      order: 6,
    });

    console.log("Dynamics 365 Finance Added");
    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seed();