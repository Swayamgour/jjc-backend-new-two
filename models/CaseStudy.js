const mongoose = require("mongoose");
const slugify = require("slugify");

// Blueprint rule: "Use only real, approved, supportable evidence"
// Client logo approval required, real results only

const caseStudySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    slug: { type: String, unique: true, lowercase: true },

    // Client details (only publish with approval)
    clientName: { type: String, required: true },
    clientLogo: String, // Cloudinary URL - needs approval
    clientLogoApproved: { type: Boolean, default: false },

    industry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Industry",
    },

    // Problem-Solution-Results structure
    challenge: { type: String, required: true },
    solution: { type: String, required: true },

    // Measurable results only (no invented metrics)
    results: [
      {
        metric: String, // e.g. "Time saved per week"
        value: String, // e.g. "12 hours"
        description: String,
      },
    ],

    // Microsoft technologies used
    technologies: [String],

    // Link to relevant service/platform pages
    relatedServices: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],

    relatedPlatforms: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Platform",
      },
    ],

    featuredImage: String,

    // Testimonial quote from this case study
    testimonialQuote: String,
    testimonialPerson: String,
    testimonialRole: String,

    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: false },

    // Blueprint: city pages later - tag location for future use
    location: String,

    seo: {
      metaTitle: String,
      metaDescription: { type: String, maxlength: 160 },
      ogImage: String,
    },
  },
  { timestamps: true }
);

caseStudySchema.pre("save", function (next) {
  if (this.isModified("title") || this.isNew) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model("CaseStudy", caseStudySchema);
