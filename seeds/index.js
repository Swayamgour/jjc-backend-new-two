require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("../models/Service");
const Platform = require("../models/Platform");
const Solution = require("../models/Solution");
const Industry = require("../models/Industry");
const User = require("../models/User");

const connectDB = require("../config/db");

// ---- SEED DATA (from PDF blueprint) ----

const services = [
  { title: "ERP, Finance & Operations", slug: "erp-finance-operations", shortDescription: "Modernize finance, procurement, and operations with Microsoft Dynamics 365.", hero: { heading: "ERP, Finance & Operations Consulting", subHeading: "Streamline your financial operations with Microsoft Dynamics 365." }, overview: "JJC Systems helps businesses evaluate, implement, and optimize Microsoft Dynamics 365 Finance and Operations to connect finance, supply chain, and core business processes.", isPublished: true, order: 1 },
  { title: "CRM, Customer Service & Sales Operations", slug: "crm-customer-service-sales", shortDescription: "Transform customer engagement with Dynamics 365 Sales and Customer Service.", hero: { heading: "CRM & Sales Operations Consulting", subHeading: "Connect sales, service, and marketing on a unified Microsoft platform." }, overview: "We help organizations implement Microsoft Dynamics 365 CRM solutions covering sales pipeline management, customer service workflows, and marketing automation.", isPublished: true, order: 2 },
  { title: "AI Readiness & Copilot Enablement", slug: "ai-readiness-copilot-enablement", shortDescription: "Prepare your Microsoft 365 environment for Copilot adoption with a structured readiness assessment.", hero: { heading: "Microsoft Copilot Readiness Assessment", subHeading: "Evaluate your data governance, security posture, and licensing before Copilot rollout." }, overview: "Microsoft Copilot requires a well-governed M365 environment. JJC Systems conducts readiness assessments covering permissions, data classification, and security baselines.", isPublished: true, order: 3 },
  { title: "Modern Workplace", slug: "modern-workplace", shortDescription: "Enable hybrid work with Microsoft 365, Teams, and SharePoint.", hero: { heading: "Modern Workplace Solutions", subHeading: "Build a connected, collaborative, and secure hybrid work environment." }, overview: "We help organizations transition to modern workplace environments using Microsoft 365 collaboration tools, governance frameworks, and change management support.", isPublished: true, order: 4 },
  { title: "Intranet Portals & Document Management", slug: "intranet-portals-document-management", shortDescription: "Design and deploy SharePoint intranet portals and structured document management systems.", hero: { heading: "SharePoint Intranet & Document Management", subHeading: "Create a connected intranet with controlled document workflows." }, overview: "JJC Systems designs SharePoint-based intranet portals that improve internal communication and implements controlled document management systems.", isPublished: true, order: 5 },
  { title: "Security, Identity & Compliance", slug: "security-identity-compliance", shortDescription: "Strengthen your Microsoft security posture with Defender, Entra ID, and Purview.", hero: { heading: "Microsoft Security, Identity & Compliance", subHeading: "Protect your organization with a layered Microsoft security architecture." }, overview: "We help businesses assess and improve their security posture using Microsoft Defender, Entra ID, Intune, and Purview across identity, endpoint, and data layers.", isPublished: true, order: 6 },
  { title: "Data, Business Intelligence & Reporting", slug: "data-business-intelligence-reporting", shortDescription: "Turn business data into actionable insights with Microsoft Fabric and Power BI.", hero: { heading: "Data, BI & Reporting Consulting", subHeading: "Build dashboards and reports that drive informed decisions." }, overview: "JJC Systems helps organizations connect data sources, build Power BI dashboards, and establish reporting frameworks using Microsoft Fabric and Power BI.", isPublished: true, order: 7 },
  { title: "Endpoint & Device Management", slug: "endpoint-device-management", shortDescription: "Manage and secure corporate devices with Microsoft Intune and Entra ID.", hero: { heading: "Endpoint & Device Management Consulting", subHeading: "Deploy and manage devices securely across your organization." }, overview: "We help IT teams implement Microsoft Intune for mobile device management, application deployment, and endpoint compliance policies.", isPublished: true, order: 8 },
  { title: "Business Process Automation", slug: "business-process-automation", shortDescription: "Automate repetitive workflows using Power Automate, Power Apps, and Microsoft 365.", hero: { heading: "Business Process Automation Consulting", subHeading: "Eliminate manual processes with Microsoft Power Platform automation." }, overview: "JJC Systems helps identify, map, and automate business processes using Power Automate flows, Power Apps, and Microsoft 365 capabilities.", isPublished: true, order: 9 },
  { title: "Teams Calling & Business Voice", slug: "teams-calling-business-voice", shortDescription: "Migrate business phone systems to Microsoft Teams Phone.", hero: { heading: "Teams Calling & Business Voice Consulting", subHeading: "Replace traditional phone systems with Microsoft Teams Phone." }, overview: "We help organizations plan and implement Microsoft Teams Phone (formerly Business Voice), covering direct routing, calling plans, and user adoption.", isPublished: true, order: 10 },
  { title: "Cloud, Virtual Desktop & Infrastructure", slug: "cloud-virtual-desktop-infrastructure", shortDescription: "Design and deploy cloud infrastructure and Azure Virtual Desktop environments.", hero: { heading: "Cloud & Infrastructure Consulting", subHeading: "Migrate, modernize, and manage your infrastructure on Azure." }, overview: "JJC Systems helps businesses plan cloud migration strategies, deploy Azure infrastructure, and implement Azure Virtual Desktop for secure remote access.", isPublished: true, order: 11 },
  { title: "Enterprise System Integration", slug: "enterprise-system-integration", shortDescription: "Connect Microsoft and third-party systems with Azure Integration Services.", hero: { heading: "Enterprise System Integration Consulting", subHeading: "Connect your Microsoft ecosystem with existing business systems." }, overview: "We design integration architectures using Azure Logic Apps, API Management, and Service Bus to connect Dynamics 365, M365, and third-party business systems.", isPublished: true, order: 12 },
  { title: "Microsoft Licensing & Optimization", slug: "microsoft-licensing-optimization", shortDescription: "Audit, optimize, and right-size your Microsoft licensing estate.", hero: { heading: "Microsoft Licensing & Optimization Consulting", subHeading: "Stop overpaying for Microsoft licenses. Optimize for what you use." }, overview: "JJC Systems conducts Microsoft licensing assessments to identify unused licenses, ensure compliance, and recommend cost-effective licensing structures.", isPublished: true, order: 13 },
];

const platforms = [
  { title: "Microsoft 365 Consulting", slug: "microsoft-365-consulting", urlPath: "/microsoft-365-consulting/", category: "Microsoft365", shortDescription: "Microsoft 365 tenant setup, migration, governance, adoption, and optimization.", isPublished: true, order: 1 },
  { title: "SharePoint Consulting Services", slug: "sharepoint-consulting-services", urlPath: "/sharepoint-consulting-services/", category: "Microsoft365", shortDescription: "SharePoint intranet design, document management, migration, and governance.", isPublished: true, order: 2 },
  { title: "Microsoft Teams Consulting", slug: "microsoft-teams-consulting", urlPath: "/microsoft-teams-consulting/", category: "Teams", shortDescription: "Teams deployment, governance, adoption, and Teams Phone implementation.", isPublished: true, order: 3 },
  { title: "Teams Phone Consulting", slug: "teams-phone-consulting", urlPath: "/teams-phone-consulting/", category: "Teams", shortDescription: "Migrate your business phone system to Microsoft Teams Phone.", isPublished: true, order: 4 },
  { title: "Microsoft Security Consulting", slug: "microsoft-security-consulting", urlPath: "/microsoft-security-consulting/", category: "Security", shortDescription: "Security assessment, implementation, and ongoing management across the Microsoft security stack.", isPublished: true, order: 5 },
  { title: "Microsoft Defender Consulting", slug: "microsoft-defender-consulting", urlPath: "/microsoft-defender-consulting/", category: "Security", shortDescription: "Deploy and configure Microsoft Defender for endpoint, identity, and cloud.", isPublished: true, order: 6 },
  { title: "Microsoft Entra ID Consulting", slug: "microsoft-entra-id-consulting", urlPath: "/microsoft-entra-id-consulting/", category: "Security", shortDescription: "Identity governance, conditional access, SSO, and MFA with Microsoft Entra ID.", isPublished: true, order: 7 },
  { title: "Microsoft Intune Consulting", slug: "microsoft-intune-consulting", urlPath: "/microsoft-intune-consulting/", category: "Security", shortDescription: "Device enrollment, compliance policies, application management with Microsoft Intune.", isPublished: true, order: 8 },
  { title: "Power Platform Consulting Services", slug: "power-platform-consulting-services", urlPath: "/power-platform-consulting-services/", category: "PowerPlatform", shortDescription: "Power Apps, Power Automate, Power BI, and Power Pages consulting.", isPublished: true, order: 9 },
  { title: "Microsoft Power BI Consulting Services", slug: "power-bi-consulting-services", urlPath: "/power-bi-consulting-services/", category: "PowerPlatform", shortDescription: "Data modeling, dashboard design, and Power BI reporting consulting.", isPublished: true, order: 10 },
  { title: "Microsoft Copilot Readiness", slug: "microsoft-copilot-readiness", urlPath: "/microsoft-copilot-readiness/", category: "Microsoft365", shortDescription: "Assess your M365 environment readiness for Microsoft Copilot adoption.", isPublished: true, order: 11 },
  { title: "Dynamics 365 Consulting", slug: "dynamics-365-consulting", urlPath: "/dynamics-365-consulting/", category: "Dynamics365", shortDescription: "Dynamics 365 implementation, migration, integration, and support.", isPublished: true, order: 12 },
  { title: "Business Central Consulting", slug: "business-central-consulting", urlPath: "/business-central-consulting/", category: "Dynamics365", shortDescription: "Dynamics 365 Business Central for SMB finance, inventory, and operations.", isPublished: true, order: 13 },
  { title: "Azure Consulting Services", slug: "azure-consulting-services", urlPath: "/azure-consulting-services/", category: "Azure", shortDescription: "Azure cloud migration, infrastructure design, and ongoing Azure management.", isPublished: true, order: 14 },
];

const solutions = [
  { title: "Modern Work", slug: "modern-work", urlPath: "/solutions/modern-work/", shortDescription: "Collaboration and workforce productivity outcomes with Microsoft 365.", isPublished: true, order: 1 },
  { title: "Microsoft Security Solutions", slug: "microsoft-security", urlPath: "/solutions/microsoft-security/", shortDescription: "Layered security across identity, endpoint, and data.", isPublished: true, order: 2 },
  { title: "Cloud Infrastructure", slug: "cloud-infrastructure", urlPath: "/solutions/cloud-infrastructure/", shortDescription: "Business-need cloud infrastructure and modernization on Azure.", isPublished: true, order: 3 },
  { title: "Data & AI Solutions", slug: "data-ai", urlPath: "/solutions/data-ai/", shortDescription: "Connect data, build intelligence, and enable AI-driven decisions.", isPublished: true, order: 4 },
  { title: "Business Applications", slug: "business-applications", urlPath: "/solutions/business-applications/", shortDescription: "ERP and CRM modernization with Microsoft Dynamics 365.", isPublished: true, order: 5 },
  { title: "Microsoft 365 Optimization", slug: "microsoft-365-optimization", urlPath: "/solutions/microsoft-365-optimization/", shortDescription: "Maximize return from your existing Microsoft 365 investment.", isPublished: true, order: 6 },
  { title: "Cloud Migration", slug: "microsoft-cloud-migration", urlPath: "/solutions/microsoft-cloud-migration/", shortDescription: "Structured migration from on-premises or competing clouds to Microsoft Azure.", isPublished: true, order: 7 },
  { title: "SharePoint Intranet & Document Management", slug: "sharepoint-intranet-document-management", urlPath: "/solutions/sharepoint-intranet-document-management/", shortDescription: "Intranet design and controlled document management workflows.", isPublished: true, order: 8 },
  { title: "Power BI Dashboards & Reporting", slug: "power-bi-dashboards-reporting", urlPath: "/solutions/power-bi-dashboards-reporting/", shortDescription: "Management dashboards and KPI reporting for data-driven decisions.", isPublished: true, order: 9 },
  { title: "Workflow Automation", slug: "workflow-automation", urlPath: "/solutions/workflow-automation/", shortDescription: "Automate manual processes with Microsoft Power Automate.", isPublished: true, order: 10 },
  { title: "Endpoint Management", slug: "endpoint-management", urlPath: "/solutions/endpoint-management/", shortDescription: "Device control and endpoint security with Microsoft Intune.", isPublished: true, order: 11 },
  { title: "CRM & ERP Modernization", slug: "crm-erp-modernization", urlPath: "/solutions/crm-erp-modernization/", shortDescription: "Replace or improve disconnected business systems with Dynamics 365.", isPublished: true, order: 12 },
  { title: "Microsoft Managed Services", slug: "microsoft-managed-services", urlPath: "/solutions/microsoft-managed-services/", shortDescription: "Ongoing Microsoft platform support and management.", isPublished: true, order: 13 },
];

const industries = [
  { title: "Manufacturing", slug: "manufacturing", urlPath: "/industries/manufacturing/", overview: "Microsoft solutions for manufacturing production, inventory, procurement, quality, and operations reporting.", workflowTopics: ["Production", "Inventory", "Procurement", "Quality Checks", "Finance Handoffs", "Operational Reporting"], isPublished: true, order: 1 },
  { title: "Healthcare", slug: "healthcare", urlPath: "/industries/healthcare/", overview: "Microsoft solutions for healthcare security, data handling, approvals, and clinical workflows.", workflowTopics: ["Security Roles", "Data Handling", "Approvals", "Reporting", "Service Workflows"], isPublished: true, order: 2 },
  { title: "Construction", slug: "construction", urlPath: "/industries/construction/", overview: "Microsoft solutions for construction project management, field coordination, document control, and cost visibility.", workflowTopics: ["Projects", "Field Updates", "Document Control", "Purchasing", "Cost Visibility"], isPublished: true, order: 3 },
  { title: "Professional Services", slug: "professional-services", urlPath: "/industries/professional-services/", overview: "Microsoft solutions for professional services pipeline management, resource planning, and invoicing.", workflowTopics: ["Pipeline", "Project Tracking", "Resources", "Time & Expense", "Invoicing"], isPublished: true, order: 4 },
  { title: "Nonprofit", slug: "nonprofit", urlPath: "/industries/nonprofit/", overview: "Microsoft solutions for nonprofit donor management, collaboration, and grants reporting.", workflowTopics: ["Donor/Member Data", "Collaboration", "Reporting", "Grants", "Program Operations"], isPublished: true, order: 5 },
  { title: "Financial Services", slug: "financial-services", urlPath: "/industries/financial-services/", overview: "Microsoft solutions for financial services security, compliance-aware workflows, and client communication.", workflowTopics: ["Security", "Approvals", "Client Communication", "Reporting", "Compliance Workflows"], isPublished: true, order: 6 },
  { title: "Energy", slug: "energy", urlPath: "/industries/energy/", overview: "Microsoft solutions for energy asset visibility, field coordination, and operational controls.", workflowTopics: ["Asset Visibility", "Workflow Reporting", "Field Coordination", "Operational Controls"], isPublished: true, order: 7 },
  { title: "Logistics", slug: "logistics", urlPath: "/industries/logistics/", overview: "Microsoft solutions for logistics order management, dispatch, warehouse visibility, and tracking.", workflowTopics: ["Orders", "Vendors", "Dispatch", "Warehouse Visibility", "Tracking", "Reporting"], isPublished: true, order: 8 },
  { title: "Education", slug: "education", urlPath: "/industries/education/", overview: "Microsoft solutions for education collaboration, data governance, security, and reporting.", workflowTopics: ["Collaboration", "Data Governance", "Reporting", "Security", "Adoption"], isPublished: true, order: 9 },
];

const seedDB = async () => {
  await connectDB();

  console.log("🌱 Seeding JJC Systems database...");

  // Clear existing
  await Promise.all([
    Service.deleteMany({}),
    Platform.deleteMany({}),
    Solution.deleteMany({}),
    Industry.deleteMany({}),
  ]);

  // Insert seed data
  const [seededServices, seededPlatforms, seededSolutions, seededIndustries] =
    await Promise.all([
      Service.insertMany(services),
      Platform.insertMany(platforms),
      Solution.insertMany(solutions),
      Industry.insertMany(industries),
    ]);

  console.log(`✅ ${seededServices.length} Services seeded`);
  console.log(`✅ ${seededPlatforms.length} Platforms seeded`);
  console.log(`✅ ${seededSolutions.length} Solutions seeded`);
  console.log(`✅ ${seededIndustries.length} Industries seeded`);

  // Create default admin user
  const existingAdmin = await User.findOne({ email: "admin@jjcsystems.com" });
  if (!existingAdmin) {
    await User.create({
      name: "JJC Admin",
      email: "admin@jjcsystems.com",
      password: "Admin@JJC2024",
      role: "admin",
    });
    console.log("✅ Default admin created: admin@jjcsystems.com / Admin@JJC2024");
    console.log("⚠️  CHANGE THE DEFAULT PASSWORD IMMEDIATELY!");
  }

  console.log("\n🎉 Database seeded successfully!");
  process.exit(0);
};

seedDB().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
