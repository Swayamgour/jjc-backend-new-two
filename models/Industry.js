// const mongoose = require("mongoose");
// const slugify = require("slugify");

// PDF blueprint: 9 industry pages
// Manufacturing, Healthcare, Construction, Professional Services,
// Nonprofit, Financial Services, Energy, Logistics, Education

// const industrySchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true,
//       unique: true,
//     },

//     slug: {
//       type: String,
//       unique: true,
//       lowercase: true,
//     },

//     // e.g. /industries/manufacturing/
//     urlPath: String,

//     shortDescription: {
//       type: String,
//       maxlength: 300,
//     },

//     hero: {
//       heading: String,
//       subHeading: String,
//       image: String,
//       ctaText: { type: String, default: "Schedule a Consultation" },
//     },

//     overview: { type: String, required: true },

//     // Industry-specific workflow challenges (blueprint: practical, not generic)
//     workflowChallenges: [
//       {
//         title: String,
//         description: String,
//       },
//     ],

//     // Core workflow topics (from blueprint - e.g. for Manufacturing: production, inventory, procurement)
//     workflowTopics: [String],

//     // How Microsoft solutions help (specific to this industry)
//     solutions: [
//       {
//         title: String,
//         description: String,
//         platforms: [String], // Microsoft product names
//       },
//     ],

//     // Which Microsoft platforms are most relevant
//     relatedPlatforms: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Platform",
//       },
//     ],

//     // Which services are relevant
//     relatedServices: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Service",
//       },
//     ],

//     caseStudies: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "CaseStudy",
//       },
//     ],

//     faqs: [
//       {
//         question: String,
//         answer: String,
//       },
//     ],

//     seo: {
//       metaTitle: String,
//       metaDescription: { type: String, maxlength: 160 },
//       keywords: [String],
//       ogImage: String,
//       canonicalUrl: String,
//     },

//     isPublished: { type: Boolean, default: false },
//     order: { type: Number, default: 0 },
//   },
//   { timestamps: true }
// );

// industrySchema.pre("save", function (next) {
//   if (this.isModified("title") || this.isNew) {
//     this.slug = slugify(this.title, { lower: true, strict: true });
//   }
//   next();
// });

// module.exports = mongoose.model("Industry", industrySchema);

const mongoose = require("mongoose");
const slugify = require("slugify");

/* -------------------------------- */
/* Common Schemas */
/* -------------------------------- */

const imageSchema = new mongoose.Schema(
	{
		url: String,
		publicId: String,
	},
	{ _id: false },
);

const processStepSchema = new mongoose.Schema(
	{
		step: Number,
		icon: String,
		title: String,
		description: String,
	},
	{ _id: false },
);

const technologySchema = new mongoose.Schema(
	{
		icon: String,
		label: String,
		desc: String,
	},
	{ _id: false },
);

const solutionSchema = new mongoose.Schema(
	{
		icon: String,
		title: String,
		description: String,
	},
	{ _id: false },
);

const benefitItemSchema = new mongoose.Schema(
	{
		icon: String,
		title: String,
		description: String,
	},
	{ _id: false },
);

const caseStudyItemSchema = new mongoose.Schema(
	{
		tag: String,
		title: String,
		description: String,
		stat: String,
		statLabel: String,
		color: String,
	},
	{ _id: false },
);

const faqSchema = new mongoose.Schema(
	{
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
	{ _id: false },
);

/* -------------------------------- */
/* Industry Schema */
/* -------------------------------- */

const industrySchema = new mongoose.Schema(
	{
		/* Basic */

		title: {
			type: String,
			required: true,
			unique: true,
			trim: true,
		},

		slug: {
			type: String,
			unique: true,
			lowercase: true,
		},

    urlPath: String,
    
    badge: String,

		breadcrumb: [String],

		order: {
			type: Number,
			default: 0,
		},

		isPublished: {
			type: Boolean,
			default: true,
		},

		/* Hero */

		hero: {
			
			description: String,

			subDescription: String,

			heroBadges: [String],

			heroImage: imageSchema,
		},

		/* Theme */

		theme: {
			accent: String,
			accentDark: String,
			accentLight: String,
			accentSoft: String,
			heroStart: String,
			heroEnd: String,
			accentRgb: String,
		},

		/* Overview */

		overview: {
			tag: String,

			title: String,

			brandLabel: String,

			image: imageSchema,

			paragraphs: [String],

			checklist: [String],
		},

		/* Key Solutions */

		solutions: {
			tag: String,

			title: String,

			subtitle: String,

			bg: String,

			columns: Number,

			alignLeft: Boolean,

			items: [solutionSchema],
		},

		/* Benefits */

		benefits: {
			tag: String,

			title: String,

			desc: String,

			visualIcon: String,

			miniIcons: [String],

			items: [benefitItemSchema],

			buttonLabel: String,
		},

		/* Implementation */

		implementationProcess: {
			tag: String,

			title: String,

			subtitle: String,

			steps: [processStepSchema],
		},

		/* Technologies */

		technologies: {
			tag: String,

			title: String,

			subtitle: String,

			columns: Number,

			items: [technologySchema],

			footerLink: String,
		},

		/* Case Studies */

		caseStudies: {
			tag: String,

			title: String,

			subtitle: String,

			items: [caseStudyItemSchema],
		},

		// relatedCaseStudies: [
		// 	{
		// 		type: mongoose.Schema.Types.ObjectId,
		// 		ref: "CaseStudy",
		// 	},
		// ],

    // Which Microsoft platforms are most relevant
		// relatedPlatforms: [
		// 	{
		// 		type: mongoose.Schema.Types.ObjectId,
		// 		ref: "Platform",
		// 	},
		// ],

    // Which services are relevant
		// relatedServices: [
		// 	{
		// 		type: mongoose.Schema.Types.ObjectId,
		// 		ref: "Service",
		// 	},
		// ],

		/* FAQ */

		faqs: {
			tag: String,

			title: String,

			items: [faqSchema],
		},

		/* CTA */

		cta: {
			title: String,

			description: String,

			primaryLabel: String,

			secondaryLabel: String,
		},
		
	},
	{
		timestamps: true,
	},
);

industrySchema.pre("save", function () {
  if (this.isModified("title") || !this.slug) {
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

  this.urlPath = `/industries/${this.slug}`;
});

module.exports = mongoose.model("Industry", industrySchema);
