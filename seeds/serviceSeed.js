const mongoose = require("mongoose");
require("dotenv").config();

const Service = require("../models/Service");

const services = [

{
  title:"IT Strategy Consulting Services",

  slug:"it-strategy-consulting",

  badge:"IT Consulting",

  shortDescription:
  "Strategic IT consulting services to align technology with business goals.",


  breadcrumb:[
    "Home",
    "Services",
    "IT Strategy Consulting"
  ],


  hero:{

    heading:
    "Build a Smarter Business with Strategic IT Consulting",

    highlightedHeading:
    "Strategic IT Consulting",

    description:
    "Create a future-ready technology roadmap with expert IT strategy consulting services.",

    subDescription:
    "Improve efficiency, reduce costs, strengthen cybersecurity and accelerate digital transformation.",


    badges:[
      "Digital Transformation",
      "Cloud Strategy",
      "Cybersecurity"
    ],


    ctaText:
    "Book a Free Strategy Session",

    ctaLink:
    "/contact"

  },



  overview:{

    tag:"Overview",

    title:
    "Technology Strategy For Business Growth",

    brandLabel:"JJC Systems",


    paragraphs:[

      `Technology has become the driving force behind business innovation,
      operational excellence and customer satisfaction.`,

      `JJC Systems provides IT Strategy Consulting services that help
      organizations make smarter technology decisions.`

    ],


    checklist:[

      "IT Roadmap Development",

      "Cloud Transformation Strategy",

      "Cybersecurity Planning",

      "Enterprise Technology Modernization"

    ]

  },




  challenges:{

    tag:"Challenges",

    title:
    "Business Challenges We Solve",

    subtitle:
    "Remove technology barriers",


    items:[


      {
        icon:"Server",
        title:"Outdated IT Infrastructure",
        subtitle:"Legacy systems limit growth",
        description:
        "Modernize old infrastructure with scalable solutions."
      },


      {
        icon:"Cloud",
        title:"Cloud Adoption Uncertainty",
        subtitle:"Plan your cloud journey",
        description:
        "Create secure cloud migration strategies."
      },


      {
        icon:"ShieldCheck",
        title:"Cybersecurity Risks",
        subtitle:"Protect business data",
        description:
        "Reduce threats with security-first IT planning."
      }


    ]

  },





  serviceScope:{


    tag:"Services",

    title:"Our IT Strategy Consulting Services",

    subtitle:
    "Complete technology consulting support",


    items:[


      {
        icon:"ClipboardList",
        title:"IT Roadmap Development",
        description:
        "Create technology plans aligned with business objectives."
      },


      {
        icon:"CloudCog",
        title:"Cloud Strategy Consulting",
        description:
        "Plan cloud adoption and modernization."
      },


      {
        icon:"Shield",
        title:"Cybersecurity Strategy",
        description:
        "Improve security governance and compliance."
      }

    ]

  },






  relatedPlatforms:{


    tag:"Platforms",

    title:
    "Technology Platforms We Support",


    subtitle:
    "Modern enterprise ecosystem",


    items:[


      {
        icon:"Azure",
        title:"Microsoft Azure",
        description:
        "Enterprise cloud transformation."
      },


      {
        icon:"Briefcase",
        title:"Microsoft 365",
        description:
        "Modern workplace solutions."
      },


      {
        icon:"Cloud",
        title:"AWS",
        description:
        "Scalable cloud infrastructure."
      }

    ]

  },






  deliveryProcess:{


    tag:"Process",

    title:
    "Our Consulting Process",


    subtitle:
    "Structured technology transformation",


    steps:[


      {
        step:1,
        icon:"Search",
        title:"Business Discovery",
        description:
        "Understand business goals and challenges."
      },


      {
        step:2,
        icon:"Clipboard",
        title:"Technology Assessment",
        description:
        "Analyze infrastructure and applications."
      },


      {
        step:3,
        icon:"Rocket",
        title:"Implementation Roadmap",
        description:
        "Create future-ready IT strategy."
      }


    ]

  },







  industryExamples:{


    tag:"Industries",


    title:
    "Industries We Support",


    subtitle:
    "Solutions for every sector",


    items:[


      {
        icon:"HeartPulse",
        industry:"Healthcare",
        example:
        "Secure healthcare technology transformation."
      },


      {
        icon:"Factory",
        industry:"Manufacturing",
        example:
        "Industry 4.0 and automation planning."
      }

    ]

  },






  costFactors:{


    tag:"Pricing",


    title:"Cost Factors",


    subtitle:
    "Based on business needs",


    items:[


      {
        icon:"Building2",
        title:"Business Size",
        description:
        "Scope depends on company size."
      },


      {
        icon:"CloudCog",
        title:"Cloud Requirements",
        description:
        "Migration complexity impacts planning."
      }


    ]

  },






  benefits:{


    tag:"Benefits",

    title:
    "Benefits Of IT Strategy Consulting",

    description:
    "Build efficient and scalable technology systems.",


    items:[


      {
        icon:"DollarSign",
        title:"Reduce IT Cost",
        description:
        "Optimize technology spending."
      },


      {
        icon:"Shield",
        title:"Better Security",
        description:
        "Improve protection and compliance."
      }


    ]

  },





  faqs:{


    tag:"FAQs",

    title:
    "Frequently Asked Questions",


    items:[


      {
        question:
        "What is IT strategy consulting?",

        answer:
        "It helps businesses align technology investments with business goals."
      },


      {
        question:
        "Can it reduce IT costs?",

        answer:
        "Yes, by removing inefficiencies and optimizing systems."
      }


    ]

  },






  caseStudies:{


    tag:"Success Stories",


    title:
    "Customer Results",


    subtitle:
    "Real transformation examples",


    items:[


      {
        icon:"TrendingUp",
        title:
        "Cloud Modernization Success",

        subtitle:
        "35% Cost Reduction",

        description:
        "Reduced infrastructure cost through cloud strategy."
      }


    ]

  },






  cta:{


    title:
    "Start Your IT Transformation",


    description:
    "Talk with our consultants today.",


    primaryLabel:
    "Get Started",


    secondaryLabel:
    "Contact Us"


  },





  theme:{


    accent:"#2563EB",

    accentDark:"#0F3D91",

    accentLight:"#4F8CFF",

    accentSoft:"#EFF6FF",

    heroStart:"#021B4E",

    heroEnd:"#0B5ED7",

    accentRgb:"37,99,235"

  },





  seo:{


    metaTitle:
    "IT Strategy Consulting Services | JJC Systems",


    metaDescription:
    "Expert IT strategy consulting services for digital transformation.",


    keywords:[

      "IT Strategy Consulting",

      "Technology Consulting",

      "Digital Transformation"

    ]

  },



  category:"6a4cd950e256b8315a6accdf",


  subCategory:"6a4cd950e256b8315a6acce0",


  isPublished:true,


  order:1

}

];






const seedServices = async()=>{


try{


await mongoose.connect(
process.env.MONGO_URI
);



await Service.deleteMany();



await Service.insertMany(
services
);



console.log(
"Services Seeded Successfully"
);



process.exit();



}catch(error){


console.log(error);


process.exit(1);


}


};



seedServices();