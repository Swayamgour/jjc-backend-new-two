require("dotenv").config();

const connectDB = require("../config/db");
const Category = require("../models/Category");

const categories = [
  {
    name: "Industry Solutions",
    slug: "industry-solutions",
    order: 1,
    isPublished: true,

    subcategories: [
      { name: "Healthcare", slug: "healthcare" },
      { name: "Legal", slug: "legal" },
      {
        name: "Professional Services & Rental",
        slug: "professional-services-rental"
      },
      {
        name: "Financial Services",
        slug: "financial-services"
      },
      {
        name: "Manufacturing",
        slug: "manufacturing"
      },
      {
        name: "Retail & Distribution",
        slug: "retail-distribution"
      },
      {
        name: "Nonprofits & Associations",
        slug: "nonprofits-associations"
      },
      {
        name: "Education",
        slug: "education"
      },
      {
        name: "Public Sector",
        slug: "public-sector"
      },
      {
        name: "Construction & Field Services",
        slug: "construction-field-services"
      },
      {
        name: "Small & Mid-Market Enterprises",
        slug: "small-mid-market-enterprises"
      },
    ],
  },


  {
    name: "Services",
    slug: "services",
    order: 2,
    isPublished: true,

    subcategories: [

      {
        name: "IT Strategy & Consulting",
        slug:"it-strategy-consulting"
      },

      {
        name:"ERP, Finance & Operations",
        slug:"erp-finance-operations"
      },

      {
        name:"CRM, Customer Service & Sales Operations",
        slug:"crm-customer-service-sales-operations"
      },

      {
        name:"AI Readiness & Copilot Enablement",
        slug:"ai-readiness-copilot-enablement"
      },

      {
        name:"Modern Workplace",
        slug:"modern-workplace"
      },

      {
        name:"Cybersecurity, Identity & Compliance",
        slug:"cybersecurity-identity-compliance"
      },

      {
        name:"Data, Business Intelligence & Reporting",
        slug:"data-business-intelligence-reporting"
      },

      {
        name:"Business Process Automation (Robotic Process Automation)",
        slug:"business-process-automation"
      },

      {
        name:"Teams Calling & Business Voice",
        slug:"teams-calling-business-voice"
      },

      {
        name:"Cloud, Virtual Desktop & Infrastructure",
        slug:"cloud-virtual-desktop-infrastructure"
      },

      {
        name:"Enterprise System Integration",
        slug:"enterprise-system-integration"
      },

      {
        name:"Microsoft Licensing & Optimization",
        slug:"microsoft-licensing-optimization"
      },

      {
        name:"Managed IT",
        slug:"managed-it"
      },

      {
        name:"Digital Transformation",
        slug:"digital-transformation"
      },

      {
        name:"IT Recruitment",
        slug:"it-recruitment"
      },

    ],
  },



  {
    name:"Platforms",
    slug:"platforms",
    order:3,
    isPublished:true,

    subcategories:[

      {
        name:"Dynamics 365 Business Central",
        slug:"dynamics-365-business-central"
      },

      {
        name:"Dynamics 365 Sales",
        slug:"dynamics-365-sales"
      },

      {
        name:"Dynamics 365 Customer Insights",
        slug:"dynamics-365-customer-insights"
      },

      {
        name:"Dynamics 365 Customer Service",
        slug:"dynamics-365-customer-service"
      },

      {
        name:"Dynamics 365 Finance",
        slug:"dynamics-365-finance"
      },

      {
        name:"Dynamics 365 Field Service",
        slug:"dynamics-365-field-service"
      },

      {
        name:"Microsoft 365",
        slug:"microsoft-365"
      },

      {
        name:"Microsoft Copilot",
        slug:"microsoft-copilot"
      },

      {
        name:"Microsoft Purview",
        slug:"microsoft-purview"
      },

      {
        name:"Microsoft Fabric",
        slug:"microsoft-fabric"
      },

      {
        name:"Microsoft Intune",
        slug:"microsoft-intune"
      },

      {
        name:"Microsoft Defender",
        slug:"microsoft-defender"
      },

      {
        name:"Microsoft Power Platform",
        slug:"microsoft-power-platform"
      },

      {
        name:"Microsoft Azure Cloud",
        slug:"microsoft-azure-cloud"
      },

      {
        name:"Microsoft Azure Virtual Desktop",
        slug:"microsoft-azure-virtual-desktop"
      },

    ]

  }

];


// seed

const seedCategory = async()=>{

 try{

  await connectDB();

  console.log("🌱 Category seeding started");


  await Category.deleteMany({});


  const data = await Category.insertMany(
    categories
  );


  console.log(
    `✅ ${data.length} Categories added`
  );


  process.exit();


 }catch(error){

  console.log(
    "❌ Seed Error",
    error
  );

  process.exit(1);

 }

};


seedCategory();
