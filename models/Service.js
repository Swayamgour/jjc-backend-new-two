const mongoose = require("mongoose");
const slugify = require("slugify");


/* ---------------- Common Schemas ---------------- */

const imageSchema = new mongoose.Schema(
  {
    url: String,
    publicId: String,
  },
  { _id: false }
);


const contentCardSchema = new mongoose.Schema(
  {
    icon: String,
    title: String,
    subtitle: String,
    description: String,
  },
  { _id: false }
);


const faqSchema = new mongoose.Schema(
  {
    question: String,
    answer: String,
  },
  { _id: false }
);


/* ---------------- Service Schema ---------------- */

const serviceSchema = new mongoose.Schema(
  {

    title: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },


    slug: {
      type: String,
      unique: true,
      trim: true
    },


    urlPath: {
      type: String,
      // unique: true
    },


    badge: String,


    shortDescription: {
      type: String,
      required: true
    },


    breadcrumb: [String],



    /* Hero */

    hero: {


      heading: {
        type: String,
        required: true
      },

      highlightedHeading: String,

      description: String,

      subDescription: String,

      badges: [String],

      image: imageSchema,


      ctaText: {
        type: String,
        default: "Schedule Consultation"
      },


      ctaLink: {
        type: String,
        default: "/contact"
      }

    },




    /* Overview */

    overview: {


      tag: String,


      title: String,


      brandLabel: String,


      image: imageSchema,


      paragraphs: [String],


      checklist: [String]

    },



    /* Challenges */

    challenges: {


      tag: String,

      title: String,

      subtitle: String,


      items: [contentCardSchema]

    },




    /* Service Scope */

    serviceScope: {


      tag: String,

      title: String,

      subtitle: String,


      items: [contentCardSchema]


    },




    /* Platforms */


    relatedPlatforms: {


      tag: String,

      title: String,

      subtitle: String,


      items: [contentCardSchema]


    },




    /* Delivery */


    deliveryProcess: {


      tag: String,


      title: String,


      subtitle: String,


      steps: [

        {
          _id: false,
          step: Number,
          icon: String,
          title: String,
          description: String
        }

      ]

    },




    /* Industries */


    industryExamples: {


      tag: String,


      title: String,


      subtitle: String,


      items: [
        {
          _id: false,
          icon: String,
          industry: String,
          example: String
        }
      ]

    },





    /* Cost */


    costFactors: {


      tag: String,


      title: String,


      subtitle: String,


      items: [contentCardSchema]

    },





    /* Benefits */


    benefits: {


      tag: String,


      title: String,


      description: String,


      items: [contentCardSchema]

    },




    /* FAQ */

    faqs: {


      tag: String,


      title: String,


      items: [faqSchema]


    },





    /* Case Studies */


    caseStudies: {


      tag: String,


      title: String,


      subtitle: String,


      items: [contentCardSchema]


    },





    /* CTA */


    cta: {


      title: String,


      description: String,


      primaryLabel: String,


      secondaryLabel: String

    },





    theme: {


      accent: String,

      accentDark: String,

      accentLight: String,

      accentSoft: String,

      heroStart: String,

      heroEnd: String,

      accentRgb: String

    },




    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },



    subCategory: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },




    seo: {


      metaTitle: String,


      metaDescription: {
        type: String,
        maxlength: 160
      },


      keywords: [String],


      ogImage: String,


      canonicalUrl: String

    },



    isPublished: {
      type: Boolean,
      default: true
    },



    order: {
      type: Number,
      default: 0
    }



  },
  {
    timestamps: true
  }
);



serviceSchema.index({ slug: 1 });
serviceSchema.index({ category: 1 });
serviceSchema.index({ subCategory: 1 });



serviceSchema.pre("save", function () {

  if (!this.slug) {

    this.slug = slugify(this.title, {
      lower: true,
      strict: true
    });

  } else {

    this.slug = slugify(this.slug, {
      lower: true,
      strict: true
    });

  }

});



module.exports = mongoose.model(
  "Service",
  serviceSchema
);