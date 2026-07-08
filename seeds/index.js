const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Platform = require("../models/Platform");
const Category = require("../models/Category");

dotenv.config();

const data = {
  title: "Microsoft Azure Virtual Desktop",
  badge:
    "SECURE DESKTOPS. WORK FROM ANYWHERE. TRANSFORM YOUR WORKFORCE WITH CLOUD VDI.",
  shortDescription:
    "In today's hybrid and remote work environment, organizations need a secure, scalable, and cost-effective way to deliver virtual desktops and applications to employees, contractors, and partners—regardless of their location or device. Microsoft Azure Virtual Desktop (AVD) is a comprehensive desktop and application virtualization service that runs in Azure, enabling organizations to deliver a full Windows desktop experience with multi-session capabilities, enterprise-grade security, and seamless integration with Microsoft 365. Whether you are enabling remote work, modernizing legacy VDI infrastructure, or supporting business continuity, our Azure Virtual Desktop Consulting Services provide the strategic guidance and technical expertise needed for successful VDI transformation.",
  breadcrumb: ["Home", "Platforms", "Microsoft Azure Virtual Desktop"],
  hero: {
    heading: "Microsoft Azure Virtual Desktop",
    highlightedHeading: "Secure Desktops. Work from Anywhere.",
    description:
      "Microsoft Azure Virtual Desktop provides secure, scalable virtual desktops and applications to empower employees to work from anywhere, on any device.",
    subDescription:
      "JJC Systems provides end-to-end Azure Virtual Desktop consulting services — from assessment and architecture design to deployment, optimization, and ongoing support.",
    badges: [
      "Microsoft Solutions Partner",
      "VDI & Modern Work Experts",
      "End-to-End Support",
    ],
  },
  overview: {
    tag: "WHAT IS MICROSOFT AZURE VIRTUAL DESKTOP?",
    title: "Azure Virtual Desktop Consulting Services",
    brandLabel: "Microsoft Azure Virtual Desktop",
    paragraphs: [
      "Microsoft Azure Virtual Desktop (AVD) is a comprehensive desktop and application virtualization service that runs in Azure. It enables organizations to deliver a full Windows desktop experience with multi-session capabilities, enterprise-grade security, and seamless integration with Microsoft 365 . Unlike traditional VDI solutions that require complex on-premises infrastructure, AVD is a cloud-native service that eliminates the need for expensive hardware, reduces management overhead, and provides flexible scalability based on business needs .",
      "Whether you are enabling remote work, modernizing legacy VDI infrastructure, supporting business continuity, or providing secure access for contractors and partners, our Azure Virtual Desktop Consulting Services provide the strategic guidance and technical expertise needed for successful VDI transformation. From strategy to implementation, JJC Systems helps you unlock the full potential of Microsoft Azure Virtual Desktop.",
    ],
    checklist: [
      "Azure Virtual Desktop readiness assessment",
      "AVD architecture and design",
      "AVD deployment and configuration",
      "Windows 11/10 multi-session setup",
      "Microsoft 365 Apps for Enterprise deployment",
      "FSLogix profile management configuration",
      "Application delivery and management",
      "Azure Active Directory (Entra ID) integration",
      "Identity and access management",
      "Conditional Access policies setup",
      "Network and connectivity design (VPN, ExpressRoute)",
      "Security and compliance implementation",
      "Performance monitoring and optimization",
      "Cost management and optimization",
      "User training and adoption",
      "Ongoing support and optimization",
    ],
  },
  capabilities: {
    tag: "WHY CHOOSE OUR AZURE VIRTUAL DESKTOP CONSULTING SERVICES?",
    title: "Deliver Secure Virtual Desktops with Enterprise-Grade VDI",
    subtitle:
      "Azure Virtual Desktop is the only VDI that delivers multi-session Windows 11 and Windows 10, enterprise-grade security, and Microsoft 365 Apps for Enterprise, all in the cloud . It provides a unique set of capabilities that enable organizations to transform their workforce with secure, scalable, and cost-effective virtual desktops.",
    items: [
      {
        icon: "Monitor",
        title: "Full Windows Desktop Experience",
        description:
          "Deliver a full Windows 11 or Windows 10 desktop experience with multi-session capabilities. Provide users with a familiar, productive environment that works seamlessly with Microsoft 365 apps.",
      },
      {
        icon: "Smartphone",
        title: "Anywhere, Any Device Access",
        description:
          "Enable users to access their desktops and applications from any device—Windows, macOS, iOS, Android, or web browsers. Support remote and hybrid work with secure, anywhere access.",
      },
      {
        icon: "Shield",
        title: "Enterprise-Grade Security",
        description:
          "Protect your virtual desktop environment with Azure's comprehensive security capabilities including Conditional Access, Multi-Factor Authentication (MFA), Zero Trust architecture, and Microsoft Defender integration.",
      },
      {
        icon: "Cloud",
        title: "Scalable and Cost-Effective",
        description:
          "Scale resources up or down based on demand with Azure's pay-as-you-go model. Optimize costs with Azure Hybrid Benefit, Reserved Instances, and auto-scaling capabilities.",
      },
    ],
  },
  assessment: {
    tag: "AZURE VIRTUAL DESKTOP READINESS ASSESSMENT",
    title: "Evaluate Your VDI Readiness and Develop a Strategy",
    subtitle:
      "Before deploying Azure Virtual Desktop, organizations need a clear understanding of their current VDI environment, user requirements, and business objectives. Our AVD Readiness Assessment helps you evaluate your readiness, identify optimization opportunities, and develop a strategic deployment roadmap.",
    items: [
      {
        icon: "Search",
        title: "Current State Assessment",
        description:
          "Assess your current VDI environment, infrastructure, and user requirements. Evaluate existing on-premises VDI solutions (Citrix, VMware Horizon) and identify migration opportunities.",
      },
      {
        icon: "Users",
        title: "User Profile Analysis",
        description:
          "Analyze user profiles, application usage patterns, and performance requirements. Identify user personas and their specific VDI needs for right-sizing.",
      },
      {
        icon: "Settings",
        title: "Cost Analysis & TCO",
        description:
          "Compare on-premises VDI costs with Azure Virtual Desktop costs. Develop a Total Cost of Ownership (TCO) analysis to understand the financial benefits of cloud VDI.",
      },
      {
        icon: "Target",
        title: "Deployment Roadmap",
        description:
          "Develop a strategic deployment roadmap aligned with your business objectives. Define migration phases, success criteria, and implementation priorities.",
      },
    ],
  },
  architecture: {
    tag: "AVD ARCHITECTURE & DESIGN",
    title: "Design Scalable and Secure Virtual Desktop Infrastructure",
    subtitle:
      "A well-architected Azure Virtual Desktop deployment is essential for performance, security, and cost optimization. Our AVD Architecture Services help you design and deploy a scalable, secure, and cost-effective VDI infrastructure that meets your business requirements.",
    items: [
      {
        icon: "Settings",
        title: "Host Pool Design",
        description:
          "Design host pools for different user groups and workload requirements. Configure pooled (multi-session) or personal (single-session) host pools based on user needs.",
      },
      {
        icon: "Monitor",
        title: "Session Host Configuration",
        description:
          "Configure session hosts with Windows 11/10 multi-session, Windows Server, or Windows 10/11 Enterprise. Right-size virtual machines based on user workload requirements.",
      },
      {
        icon: "Cloud",
        title: "FSLogix Profile Management",
        description:
          "Implement FSLogix profile containers for user profile and Office container management. Ensure seamless user experience with fast logon and consistent settings.",
      },
      {
        icon: "Network",
        title: "Networking Architecture",
        description:
          "Design virtual network architecture including Azure Virtual Network (VNet), subnets, network security groups (NSGs), and Azure Firewall. Ensure secure connectivity with on-premises resources.",
      },
    ],
  },
  deployment: {
    tag: "AZURE VIRTUAL DESKTOP DEPLOYMENT",
    title: "Deploy and Configure Your Virtual Desktop Environment",
    subtitle:
      "Our Azure Virtual Desktop Deployment Services help you deploy and configure your AVD environment with proven best practices. We manage the entire deployment lifecycle from initial configuration to user access and management.",
    items: [
      {
        icon: "Settings",
        title: "AVD Service Configuration",
        description:
          "Configure Azure Virtual Desktop service including workspace, host pools, application groups, and session hosts. Set up service principals and role-based access control (RBAC).",
      },
      {
        icon: "Monitor",
        title: "Session Host Provisioning",
        description:
          "Provision session hosts with Windows 11/10 multi-session or Windows Server. Configure virtual machines, operating system, and application deployment.",
      },
      {
        icon: "Users",
        title: "User & Group Management",
        description:
          "Assign users and groups to application groups and workspaces. Manage user assignments and permissions for desktop and application access.",
      },
      {
        icon: "Plug",
        title: "Application Delivery",
        description:
          "Deploy applications to session hosts using MSIX app attach, RemoteApp, or application packaging. Deliver seamless application experiences to end users.",
      },
    ],
  },
  identitySecurity: {
    tag: "IDENTITY & SECURITY MANAGEMENT",
    title: "Secure Access with Enterprise-Grade Identity and Security",
    subtitle:
      "Security is paramount for virtual desktop environments. Our Identity and Security Services help you implement comprehensive security controls to protect your AVD environment, user identities, and data.",
    items: [
      {
        icon: "Key",
        title: "Azure Active Directory (Entra ID) Integration",
        description:
          "Integrate AVD with Azure Active Directory (Entra ID) for identity management. Enable single sign-on (SSO) and seamless authentication for users.",
      },
      {
        icon: "Shield",
        title: "Conditional Access Policies",
        description:
          "Implement Conditional Access policies to control access to virtual desktops and applications. Enforce Multi-Factor Authentication (MFA), device compliance, and location-based access controls.",
      },
      {
        icon: "Lock",
        title: "Zero Trust Architecture",
        description:
          "Implement Zero Trust security principles including least-privilege access, continuous verification, and micro-segmentation. Protect against threats with comprehensive security controls.",
      },
      {
        icon: "Database",
        title: "Data Protection & DLP",
        description:
          "Protect data with encryption, data loss prevention (DLP) policies, and information protection. Prevent unauthorized data exfiltration from virtual desktops.",
      },
    ],
  },
  fslogix: {
    tag: "FSLOGIX PROFILE MANAGEMENT",
    title: "Optimize User Experience with FSLogix Profile Containers",
    subtitle:
      "FSLogix is a critical component of Azure Virtual Desktop that provides user profile management and Office container management. It ensures a seamless user experience with fast logon times, consistent settings, and optimal performance.",
    items: [
      {
        icon: "Users",
        title: "User Profile Management",
        description:
          "Implement FSLogix profile containers for roaming user profiles. Ensure consistent user settings, preferences, and customizations across sessions.",
      },
      {
        icon: "Cloud",
        title: "Office Container Configuration",
        description:
          "Configure FSLogix Office containers for Microsoft 365 Apps. Optimize performance with Outlook cache, OneDrive sync, and Teams data in containers.",
      },
      {
        icon: "Database",
        title: "Profile Storage Management",
        description:
          "Manage profile storage in Azure Files or Azure NetApp Files. Implement tiered storage and lifecycle management for cost optimization.",
      },
      {
        icon: "Zap",
        title: "Performance Optimization",
        description:
          "Optimize FSLogix performance with VHD/VHDX disk management, caching, and network optimization. Ensure fast logon times and responsive user experience.",
      },
    ],
  },
  applicationDelivery: {
    tag: "APPLICATION DELIVERY & MANAGEMENT",
    title: "Deliver Applications Seamlessly to End Users",
    subtitle:
      "Application delivery is a key consideration for virtual desktop environments. Our Application Delivery Services help you package, deploy, and manage applications for your AVD environment.",
    items: [
      {
        icon: "Package",
        title: "MSIX App Attach",
        description:
          "Implement MSIX app attach for dynamic application delivery. Deliver applications on-demand without modifying the base image.",
      },
      {
        icon: "Settings",
        title: "Application Packaging",
        description:
          "Package applications for deployment to session hosts. Use MSIX, App-V, or traditional application packaging methods based on application requirements.",
      },
      {
        icon: "Cloud",
        title: "RemoteApp Delivery",
        description:
          "Deliver individual applications as RemoteApp instead of full desktops. Provide users with seamless application access without the full desktop experience.",
      },
      {
        icon: "Plug",
        title: "Application Management",
        description:
          "Manage application lifecycle including deployment, updates, and retirement. Ensure applications are current, secure, and available to users.",
      },
    ],
  },
  networking: {
    tag: "NETWORKING & CONNECTIVITY",
    title: "Design Secure and High-Performance Network Connectivity",
    subtitle:
      "Network connectivity is critical for virtual desktop performance. Our Networking Services help you design and implement a secure, high-performance network architecture for your AVD environment.",
    items: [
      {
        icon: "Network",
        title: "Virtual Network Design",
        description:
          "Design Azure Virtual Network (VNet) architecture including subnets, network security groups (NSGs), and network peering. Ensure secure and isolated network environments.",
      },
      {
        icon: "Cloud",
        title: "VPN & ExpressRoute Connectivity",
        description:
          "Implement secure connectivity between on-premises networks and Azure. Use VPN Gateway or ExpressRoute for private, high-bandwidth connections.",
      },
      {
        icon: "Wifi",
        title: "RDP Shortpath",
        description:
          "Implement RDP Shortpath for improved network performance and reliability. Enable direct UDP-based connectivity between clients and session hosts.",
      },
      {
        icon: "Shield",
        title: "Network Security",
        description:
          "Implement network security controls including Azure Firewall, network security groups (NSGs), and application security groups (ASGs). Protect your AVD environment from network-based threats.",
      },
    ],
  },
  performanceMonitoring: {
    tag: "PERFORMANCE MONITORING & OPTIMIZATION",
    title: "Monitor and Optimize Virtual Desktop Performance",
    subtitle:
      "Performance monitoring and optimization are essential for delivering a positive user experience. Our Performance Services help you monitor, analyze, and optimize your AVD environment for peak performance.",
    items: [
      {
        icon: "Monitor",
        title: "Performance Monitoring",
        description:
          "Implement performance monitoring using Azure Monitor, Log Analytics, and AVD Insights. Monitor session host performance, user experience, and application health.",
      },
      {
        icon: "BarChart",
        title: "User Experience Analytics",
        description:
          "Analyze user experience with Azure Virtual Desktop Insights. Identify performance bottlenecks, connectivity issues, and user satisfaction metrics.",
      },
      {
        icon: "Settings",
        title: "Performance Optimization",
        description:
          "Optimize session host performance with VM sizing, disk configuration, and memory management. Improve user experience with performance tuning.",
      },
      {
        icon: "Zap",
        title: "Auto-Scaling Configuration",
        description:
          "Implement auto-scaling to optimize costs and performance. Automatically scale session hosts based on user demand and workload patterns.",
      },
    ],
  },
  costOptimization: {
    tag: "COST MANAGEMENT & OPTIMIZATION",
    title: "Optimize Virtual Desktop Costs with Intelligent Management",
    subtitle:
      "Cost management is a key consideration for virtual desktop deployments. Our Cost Optimization Services help you understand, manage, and optimize your AVD costs.",
    items: [
      {
        icon: "TrendingUp",
        title: "Cost Analysis & Tracking",
        description:
          "Implement cost tracking and analysis using Azure Cost Management. Understand cost drivers and identify optimization opportunities.",
      },
      {
        icon: "Settings",
        title: "Azure Hybrid Benefit",
        description:
          "Leverage Azure Hybrid Benefit to reduce costs with Windows Server and SQL Server licenses. Apply existing on-premises licenses to Azure VMs.",
      },
      {
        icon: "Cloud",
        title: "Reserved Instances",
        description:
          "Optimize costs with Azure Reserved Instances for predictable workloads. Commit to 1-year or 3-year terms for significant cost savings.",
      },
      {
        icon: "Zap",
        title: "Auto-Scaling & Deallocation",
        description:
          "Implement auto-scaling and VM deallocation to reduce costs during off-peak hours. Automatically scale resources based on demand patterns.",
      },
    ],
  },
  benefits: {
    tag: "BUSINESS BENEFITS",
    title: "Unlock the Power of Azure Virtual Desktop Consulting",
    description:
      "Implementing Microsoft Azure Virtual Desktop provides significant advantages for organizations of all sizes.",
    buttonLabel: "Schedule a Consultation",
    items: [
      {
        title: "Enable Remote & Hybrid Work",
        description:
          "Empower employees to work from anywhere, on any device. Support remote work, hybrid work, and business continuity with secure virtual desktops.",
      },
      {
        title: "Reduce VDI Costs",
        description:
          "Eliminate expensive on-premises VDI hardware. Reduce management overhead with Azure's pay-as-you-go model and intelligent cost optimization.",
      },
      {
        title: "Simplify IT Management",
        description:
          "Simplify virtual desktop management with Azure's cloud-native platform. Reduce operational overhead with automated provisioning and management.",
      },
      {
        title: "Enhance Security",
        description:
          "Protect your data and applications with enterprise-grade security. Implement Zero Trust security with Conditional Access, MFA, and Defender integration.",
      },
      {
        title: "Support Business Continuity",
        description:
          "Ensure business continuity with disaster recovery and business continuity capabilities. Maintain operations during disruptions with cloud-based VDI.",
      },
      {
        title: "Scale with Confidence",
        description:
          "Scale your virtual desktop environment up or down based on demand. Support workforce growth and seasonal demands with flexible scaling.",
      },
    ],
  },
  industries: {
    tag: "INDUSTRIES WE SERVE",
    title: "Tailored Solutions for Every Industry",
    subtitle:
      "Our Azure Virtual Desktop Consulting services support organizations across various industries. Each solution is customized based on industry-specific requirements, compliance needs, and user scenarios.",
    items: [
      { icon: "Briefcase", title: "Professional Services", desc: "Remote Work" },
      { icon: "Landmark", title: "Financial Services", desc: "Secure Access" },
      { icon: "HeartPulse", title: "Healthcare", desc: "Virtual Care" },
      { icon: "School", title: "Education", desc: "Remote Learning" },
      { icon: "ShoppingCart", title: "Retail", desc: "Store Operations" },
      { icon: "Factory", title: "Manufacturing", desc: "Factory Workers" },
      { icon: "Server", title: "Technology", desc: "Development & Testing" },
      { icon: "Building", title: "Government", desc: "Secure Collaboration" },
    ],
    footerLink: "Explore All Industries",
  },
  implementationProcess: {
    tag: "OUR CONSULTING PROCESS",
    title: "Structured Approach for VDI Success",
    subtitle:
      "We follow a structured engagement model to ensure successful Azure Virtual Desktop implementation. Our process includes assessment, architecture, deployment, and ongoing optimization.",
    steps: [
      {
        step: 1,
        icon: "Search",
        title: "Discovery & Assessment",
        description:
          "Assess your current VDI environment, user requirements, and business objectives. Develop a strategic AVD deployment roadmap.",
      },
      {
        step: 2,
        icon: "ClipboardList",
        title: "Architecture Design",
        description:
          "Design a secure, scalable, and cost-optimized AVD architecture. Create a comprehensive implementation plan.",
      },
      {
        step: 3,
        icon: "Settings",
        title: "Deployment & Configuration",
        description:
          "Deploy and configure Azure Virtual Desktop including host pools, session hosts, and FSLogix profile management.",
      },
      {
        step: 4,
        icon: "Plug",
        title: "Integration",
        description:
          "Integrate AVD with Azure Active Directory (Entra ID), Microsoft 365, and other enterprise services. Enable seamless user access.",
      },
      {
        step: 5,
        icon: "Users",
        title: "User Testing & Validation",
        description:
          "Validate user experience with pilot testing. Ensure performance, security, and usability meet requirements.",
      },
      {
        step: 6,
        icon: "GraduationCap",
        title: "Training & Adoption",
        description:
          "Train administrators and end users on AVD management and usage. Enable successful adoption across the organization.",
      },
      {
        step: 7,
        icon: "LifeBuoy",
        title: "Support & Optimization",
        description:
          "Provide ongoing support and optimization. Continuously improve performance, security, and cost efficiency.",
      },
    ],
  },
  whyChooseUs: {
    tag: "WHY CHOOSE JJC FOR AZURE VIRTUAL DESKTOP CONSULTING?",
    title: "Your Trusted Partner for VDI Transformation",
    subtitle:
      "Organizations trust us because we combine deep technical expertise with business strategy to deliver VDI solutions that drive measurable outcomes.",
    items: [
      {
        icon: "Award",
        title: "Certified Azure Experts",
        description:
          "Our team consists of certified Azure consultants with deep expertise in Azure Virtual Desktop, FSLogix, and VDI architecture.",
      },
      {
        icon: "Target",
        title: "Proven Deployment Methodology",
        description:
          "We use battle-tested methodologies for AVD assessment, architecture, deployment, and optimization. Our approach minimizes risk and accelerates time to value.",
      },
      {
        icon: "Plug",
        title: "End-to-End Services",
        description:
          "From assessment and architecture design to deployment, optimization, and ongoing support, we provide comprehensive services throughout your VDI journey.",
      },
      {
        icon: "LifeBuoy",
        title: "Long-Term Partnership",
        description:
          "We provide ongoing support, optimization, and strategic guidance to ensure your AVD environment continues to deliver value over the long term.",
      },
    ],
  },
  caseStudies: {
    tag: "SUCCESS STORIES",
    title: "Real Results from Real Businesses",
    subtitle:
      "See how organizations have transformed their workforce with Azure Virtual Desktop solutions.",
    items: [
      {
        tag: "Enterprise",
        title: "50% Reduction in VDI Costs with Azure Virtual Desktop",
        description:
          "A global enterprise reduced VDI infrastructure costs by 50% and improved user experience by 60% by migrating from on-premises Citrix to Azure Virtual Desktop, leveraging Azure's pay-as-you-go model and optimized VM sizing.",
        stat: "50%",
        statLabel: "VDI Cost Reduction",
      },
      {
        tag: "Healthcare",
        title: "10,000+ Remote Users Enabled with AVD",
        description:
          "A healthcare provider enabled 10,000+ remote workers to securely access patient records and clinical applications using Azure Virtual Desktop, ensuring business continuity during the pandemic.",
        stat: "10,000+",
        statLabel: "Remote Users Enabled",
      },
      {
        tag: "Financial Services",
        title: "99.99% Uptime Achieved with AVD",
        description:
          "A financial services firm achieved 99.99% uptime and improved security compliance by implementing Azure Virtual Desktop with Conditional Access policies and multi-factor authentication.",
        stat: "99.99%",
        statLabel: "Uptime Achieved",
      },
    ],
  },
  faqs: {
    tag: "FREQUENTLY ASKED QUESTIONS",
    title: "Got Questions? We've Got Answers.",
    items: [
      {
        question: "What is Microsoft Azure Virtual Desktop?",
        answer:
          "Microsoft Azure Virtual Desktop is a comprehensive desktop and application virtualization service that runs in Azure. It enables organizations to deliver a full Windows desktop experience with multi-session capabilities, enterprise-grade security, and seamless integration with Microsoft 365.",
      },
      {
        question: "What are the key benefits of Azure Virtual Desktop?",
        answer:
          "Key benefits include enabling remote and hybrid work, reducing VDI costs (eliminate on-premises hardware), simplifying IT management (cloud-native platform), enhancing security (Zero Trust, Conditional Access), supporting business continuity (DR capabilities), and scaling with confidence (flexible scaling based on demand).",
      },
      {
        question: "What is Windows 11/10 multi-session?",
        answer:
          "Windows 11/10 multi-session is a unique capability of Azure Virtual Desktop that allows multiple users to connect to the same Windows desktop simultaneously. This enables significant cost savings compared to traditional VDI where each user requires a separate VM.",
      },
      {
        question: "What is FSLogix?",
        answer:
          "FSLogix is a profile management solution for Azure Virtual Desktop that provides user profile and Office container management. It ensures a seamless user experience with fast logon times, consistent settings, and optimal performance.",
      },
      {
        question: "What is the difference between pooled and personal host pools?",
        answer:
          "Pooled host pools (multi-session) allow multiple users to share the same session hosts, optimizing costs for task workers. Personal host pools (single-session) assign dedicated session hosts to each user, providing personalized experiences for power users and developers.",
      },
      {
        question: "How does Azure Virtual Desktop ensure security?",
        answer:
          "AVD provides enterprise-grade security with Azure Active Directory (Entra ID) integration, Conditional Access policies, Multi-Factor Authentication (MFA), Zero Trust architecture, data encryption, and Microsoft Defender integration for comprehensive threat protection.",
      },
      {
        question: "What is RDP Shortpath?",
        answer:
          "RDP Shortpath is a feature that improves network performance and reliability for Azure Virtual Desktop by enabling direct UDP-based connectivity between clients and session hosts, reducing latency and improving user experience.",
      },
      {
        question: "How does Azure Virtual Desktop support cost optimization?",
        answer:
          "AVD supports cost optimization through Azure Hybrid Benefit (use existing Windows Server licenses), Reserved Instances (1-3 year commitments), auto-scaling (scale based on demand), VM deallocation (reduce costs during off-peak hours), and right-sizing VMs based on workload requirements.",
      },
      {
        question: "What devices can access Azure Virtual Desktop?",
        answer:
          "Azure Virtual Desktop can be accessed from any device including Windows, macOS, iOS, Android, and web browsers. Users can access their desktops and applications from virtually any endpoint.",
      },
      {
        question: "Why choose JJC for Azure Virtual Desktop consulting?",
        answer:
          "Our certified Azure experts provide expert-led assessment, architecture design, deployment, optimization, and ongoing support. We combine deep technical expertise with business strategy to deliver VDI solutions that drive measurable outcomes.",
      },
    ],
  },
  cta: {
    title: "Ready to Transform Your Workforce with Azure Virtual Desktop?",
    description:
      "Let's empower your organization with secure, scalable virtual desktops to enable remote work, enhance security, and reduce costs with Microsoft Azure Virtual Desktop.",
    primaryLabel: "Schedule a Consultation",
    secondaryLabel: "Request an Assessment",
  },
  theme: {
    accent: "#005BA1",
    accentDark: "#004A82",
    accentLight: "#3380B8",
    accentSoft: "rgba(0,91,161,0.08)",
    heroStart: "#0A1A2A",
    heroEnd: "#003A6A",
    accentRgb: "0,91,161",
  },
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const category = await Category.findOne({ slug: "platforms" });

    const sub = category.subcategories.find(
      (x) => x.slug === "microsoft-azure-virtual-desktop"
    );

    if (!sub) {
      throw new Error("subcategory not found");
    }

    await Platform.deleteOne({ slug: "microsoft-azure-virtual-desktop" });

    await Platform.create({
      ...data,
      slug: "microsoft-azure-virtual-desktop",
      urlPath: "/platforms/microsoft-azure-virtual-desktop",
      subCategory: sub._id,
      isPublished: true,
      order: 14,
    });

    console.log("Microsoft Azure Virtual Desktop Added Successfully");
    process.exit();
  } catch (err) {
    console.error("Error seeding Microsoft Azure Virtual Desktop:", err);
    process.exit(1);
  }
};

seed();