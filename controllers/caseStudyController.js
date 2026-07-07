const CaseStudy = require("../models/CaseStudy");
const crud = require("../utils/crudFactory");

const populate = [
  { path: "industry", select: "title slug" },
  { path: "relatedServices", select: "title slug" },
  { path: "relatedPlatforms", select: "title slug category" },
];

exports.getAllCaseStudies = async (req, res) => {
  try {
    const query = req.user ? {} : { isPublished: true };
    const { industry, technology } = req.query;

    if (industry) query.industry = industry;
    if (technology) query.technologies = { $in: [technology] };

    const caseStudies = await CaseStudy.find(query)
      .sort({ isFeatured: -1, createdAt: -1 })
      .populate("industry", "title slug")
      .populate("relatedServices", "title slug");

    res.json({ success: true, count: caseStudies.length, data: caseStudies });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCaseStudy = crud.getOne(CaseStudy, populate);
exports.createCaseStudy = crud.create(CaseStudy);
exports.updateCaseStudy = crud.update(CaseStudy);
exports.deleteCaseStudy = crud.remove(CaseStudy);
exports.togglePublish = crud.togglePublish(CaseStudy);

// GET featured case studies for homepage
exports.getFeaturedCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudy.find({
      isPublished: true,
      isFeatured: true,
    })
      .sort({ createdAt: -1 })
      .limit(3)
      .populate("industry", "title")
      .select("title slug clientName clientLogo industry results featuredImage testimonialQuote");

    res.json({ success: true, data: caseStudies });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
