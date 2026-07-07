const mongoose = require("mongoose");
const slugify = require("slugify");

// PDF blueprint ke anusaar: 13 service pages
// ERP, CRM, AI Readiness, Modern Workplace, Intranet, Security,
// Data & BI, Endpoint, BPA, Teams Calling, Cloud, Integration, Licensing

// const serviceSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: [true, "Service title required"],
//       trim: true,
//       unique: true,
//     },

//     slug: {
//       type: String,
//       unique: true,
//       lowercase: true,
//     },

//     shortDescription: {
//       type: String,
//       required: true,
//       maxlength: 300,
//     },

//     // Hero section
//     hero: {
//       heading: { type: String, required: true },
//       subHeading: String,
//       image: String, // Cloudinary URL
//       ctaText: { type: String, default: "Schedule a Consultation" },
//       ctaLink: { type: String, default: "/contact" },
//     },

//     // Intro paragraph
//     overview: { type: String, required: true },

//     // Buyer problems this service solves
//     challenges: [
//       {
//         title: String,
//         description: String,
//       },
//     ],

//     // What JJC does
//     serviceScope: [
//       {
//         title: String,
//         description: String,
//         icon: String, // icon name from your SVG library
//       },
//     ],

//     // Microsoft products relevant to this service
//     relatedPlatforms: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Platform",
//       },
//     ],

//     // Delivery steps (assessment → planning → impl → support)
//     deliveryProcess: [
//       {
//         step: { type: Number },
//         title: String,
//         description: String,
//       },
//     ],

//     // Industry-specific examples
//     industryExamples: [
//       {
//         industry: String,
//         example: String,
//       },
//     ],

//     // Cost factors (no fixed pricing)
//     costFactors: [String],

//     benefits: [String],

//     faqs: [
//       {
//         question: String,
//         answer: String,
//       },
//     ],

//     // Related case studies
//     caseStudies: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "CaseStudy",
//       },
//     ],

//     // SEO fields (per-page, as per blueprint)
//     seo: {
//       metaTitle: String,
//       metaDescription: { type: String, maxlength: 160 },
//       keywords: [String],
//       ogImage: String,
//       canonicalUrl: String,
//     },

//     isPublished: { type: Boolean, default: true },
//     order: { type: Number, default: 0 }, // for menu ordering
//   },
//   { timestamps: true }
// );

// // Auto-generate slug
// serviceSchema.pre("save", function () {
//   if (this.isModified("title") || this.isNew) {
//     this.slug = slugify(this.title, {
//       lower: true,
//       strict: true,
//     });
//   }
// });

// module.exports = mongoose.model("Service", serviceSchema);


const contentCardSchema = new mongoose.Schema(
  {
    icon: String,
    title: String,
    subtitle: String,
    description: String,
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
    {
      title: {
      type: String,
      required: [true, "Service title required"],
      trim: true,
      unique: true,
      // maxlength: 100,
    },

    // slug: {
    //   type: String,
    //   unique: true,
    //   lowercase: true,
    // },
      
    slug: {
      type: String,
      unique: true,
      trim: true,
    },

    shortDescription: {
      type: String,
      required: true,
      maxlength: 300,
    },
    
    // Hero section
    hero: {
      heading: {
        type: String,
        required: true,
        trim: true,
      },
      subHeading: {
        type: String,
        trim: true,
      },
      image: {
        url: String,
        publicId: String,
      },
      ctaText: {
        type: String,
        default: "Schedule a Consultation",
      },
      ctaLink: {
        type: String,
        default: "/contact",
      },
    },
        
    // Intro paragraph
    overview: { type: String, required: true },
    
    // Buyer problems this service solves
    challenges: [contentCardSchema],
    
    // What JJC does
    serviceScope:[contentCardSchema],
    
    // Microsoft products relevant to this service
    // relatedPlatforms: [
    //   {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "Platform",
    //   },
    // ],
    relatedPlatforms: [contentCardSchema],

    
    // Delivery steps (assessment → planning → impl → support)
    deliveryProcess: [
      {
        _id: false,
        step: Number,
        title: String,
        description: String,
      },
    ],
    
     // Industry-specific examples
    industryExamples: [
      {
        _id: false,
        industry: String,
        example: String,
      },
    ],

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    
    subCategory: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    
    // Cost factors (no fixed pricing)
    // costFactors: [String],
    
    costFactors: [contentCardSchema],

    // benefits: [String],
    
    benefits: [contentCardSchema],

    faqs: [
      {
         _id: false,
        question: {
          type: String,
          required: true,
          trim: true,
        },
        answer: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],

    // Related case studies
    // caseStudies: [
    //   {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "CaseStudy",
    //   },
    // ],
    
    caseStudies: [contentCardSchema],

     // SEO fields (per-page, as per blueprint)
    seo: {
      metaTitle: String,
      metaDescription: { type: String, maxlength: 160 },
      keywords: [String],
      ogImage: String,
      canonicalUrl: String,
    },

    isPublished: { type: Boolean, default: true },
    order: { type: Number, default: 0 }, // for menu ordering
  },
  {
    timestamps: true,
  }
);

serviceSchema.index({ slug: 1 });
serviceSchema.index({ category: 1 });
serviceSchema.index({ isPublished: 1 });

// Auto-generate slug
// serviceSchema.pre("save", function () {
//   if (this.isModified("title") || this.isNew) {
//     this.slug = slugify(this.title, {
//       lower: true,
//       strict: true,
//     });
//   }
// });

serviceSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = slugify(this.title, {
      lower: true,
      strict: true,
    });
  } else {
    this.slug = slugify(this.slug, {
      lower: true,
      strict: true,
    });
  }

  next();
});

module.exports = mongoose.model("Service", serviceSchema);
