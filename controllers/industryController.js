const Industry = require("../models/Industry");
const parseJsonFields = require("../utils/parseJsonFields");
const { cloudinary } = require("../config/cloudinary");
const slugify = require("slugify");
const Category = require("../models/Category");

// ================= GET ALL INDUSTRIES =================
// exports.getAllIndustries = async (req, res) => {
//   try {
//     const industries = await Industry.find()
//       .populate("relatedPlatforms", "title slug category")
//       .populate("relatedServices", "title slug shortDescription")
//       .populate(
//         "caseStudies",
//         "title slug clientName results featuredImage"
//       )
//       .sort({ order: 1 });

//     res.status(200).json({
//       success: true,
//       count: industries.length,
//       data: industries,
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

exports.getAllIndustries = async (req, res) => {
  try {
    const industries = await Industry.find()
      .populate("subCategory")
      .sort({ order: 1 });

    res.status(200).json({
      success: true,
      count: industries.length,
      data: industries,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ================= GET SINGLE INDUSTRY =================
// exports.getIndustry = async (req, res) => {
//   try {
//     const industry = await Industry.findOne({
//       slug: req.params.slug,
//     })
//       .populate("relatedPlatforms", "title slug category")
//       .populate("relatedServices", "title slug shortDescription")
//       .populate(
//         "caseStudies",
//         "title slug clientName results featuredImage"
//       );

//     if (!industry) {
//       return res.status(404).json({
//         success: false,
//         message: "Industry not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: industry,
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

// const SubCategory = require("../models/SubCategory");

// 


// const Category = require("../models/Category");

// const Category = require("../models/Category");

exports.getIndustry = async (req, res) => {
  try {
    const { slug } = req.params;


    // ==============================
    // 1. Find Direct Industry Slug
    // ==============================

    let industry = await Industry.findOne({
      slug,
    });


    if (industry) {
      return res.status(200).json({
        success: true,
        data: industry,
      });
    }



    // ==============================
    // 2. Find Subcategory slug
    // inside Category
    // ==============================

    const category = await Category.findOne({
      "subcategories.slug": slug,
    });


    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Industry not found",
      });
    }



    const subCategory = category.subcategories.find(
      (item) => item.slug === slug
    );


    // ==============================
    // 3. Find Industry Using
    // SubCategory ID
    // ==============================

    industry = await Industry.findOne({
      subCategory: subCategory._id,
    });



    if (!industry) {
      return res.status(404).json({
        success: false,
        message: "Industry data not found",
      });
    }



    return res.status(200).json({
      success: true,
      data: industry,
    });



  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};
// ================= CREATE INDUSTRY =================
// exports.createIndustry = async (req, res) => {
//   try {
//     const industry = await Industry.create(req.body);

//     res.status(201).json({
//       success: true,
//       data: industry,
//     });
//   } catch (err) {
//     res.status(400).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

exports.createIndustry = async (req, res) => {
  try {
    const body = { ...req.body };

    const jsonFields = [
      "breadcrumb",
      "hero",
      "theme",
      "overview",
      "solutions",
      "benefits",
      "implementationProcess",
      "technologies",
      "caseStudies",
      "faqs",
      "cta",
    ];

    parseJsonFields(body, jsonFields);

    // Ensure nested objects exist
    body.hero = body.hero || {};
    body.overview = body.overview || {};
    body.theme = body.theme || {};

    const heroFile = req.files?.heroImage?.[0];
    const overviewFile = req.files?.overviewImage?.[0];

    // Hero Image
    if (heroFile) {
      body.hero.heroImage = {
        url: heroFile.path,
        publicId: heroFile.filename,
      };
    }

    // Overview Image
    if (overviewFile) {
      body.overview.image = {
        url: overviewFile.path,
        publicId: overviewFile.filename,
      };
    }

    const industry = await Industry.create(body);

    res.status(201).json({
      success: true,
      data: industry,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// ================= UPDATE INDUSTRY =================
// exports.updateIndustry = async (req, res) => {
//   try {
//     const industry = await Industry.findOneAndUpdate(
//       { slug: req.params.slug },
//       req.body,
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!industry) {
//       return res.status(404).json({
//         success: false,
//         message: "Industry not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: industry,
//     });
//   } catch (err) {
//     res.status(400).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

exports.updateIndustry = async (req, res) => {
  try {
    const body = { ...req.body };

    const jsonFields = [
      "breadcrumb",
      "hero",
      "theme",
      "overview",
      "solutions",
      "benefits",
      "implementationProcess",
      "technologies",
      "caseStudies",
      "faqs",
      "cta",
    ];

    parseJsonFields(body, jsonFields);

    const existingIndustry = await Industry.findOne({
      slug: req.params.slug,
    });

    if (!existingIndustry) {
      return res.status(404).json({
        success: false,
        message: "Industry not found",
      });
    }

    // Generate slug
    if (body.slug?.trim()) {
      body.slug = slugify(body.slug, {
        lower: true,
        strict: true,
      });
    } else if (body.title) {
      body.slug = slugify(body.title, {
        lower: true,
        strict: true,
      });
    }

    body.urlPath = `/industries/${body.slug}`;

    // Duplicate slug check
    const slugExists = await Industry.findOne({
      slug: body.slug,
      _id: { $ne: existingIndustry._id },
    });

    if (slugExists) {
      return res.status(400).json({
        success: false,
        message: "Slug already exists. Please choose another.",
      });
    }

    body.hero = {
      ...(existingIndustry.hero?.toObject?.() || {}),
      ...(body.hero || {}),
    };

    body.theme = {
      ...(existingIndustry.theme?.toObject?.() || {}),
      ...(body.theme || {}),
    };

    body.overview = {
      ...(existingIndustry.overview?.toObject?.() || {}),
      ...(body.overview || {}),
    };

    body.solutions = {
      ...(existingIndustry.solutions?.toObject?.() || {}),
      ...(body.solutions || {}),
    };

    body.benefits = {
      ...(existingIndustry.benefits?.toObject?.() || {}),
      ...(body.benefits || {}),
    };

    body.implementationProcess = {
      ...(existingIndustry.implementationProcess?.toObject?.() || {}),
      ...(body.implementationProcess || {}),
    };

    body.technologies = {
      ...(existingIndustry.technologies?.toObject?.() || {}),
      ...(body.technologies || {}),
    };

    body.caseStudies = {
      ...(existingIndustry.caseStudies?.toObject?.() || {}),
      ...(body.caseStudies || {}),
    };

    body.faqs = {
      ...(existingIndustry.faqs?.toObject?.() || {}),
      ...(body.faqs || {}),
    };

    body.cta = {
      ...(existingIndustry.cta?.toObject?.() || {}),
      ...(body.cta || {}),
    };

    const heroFile = req.files?.heroImage?.[0];
    const overviewFile = req.files?.overviewImage?.[0];

    // Hero Image
    if (heroFile) {
      const oldHeroPublicId =
        existingIndustry.hero?.heroImage?.publicId;

      body.hero.heroImage = {
        url: heroFile.path,
        publicId: heroFile.filename,
      };

      if (
        oldHeroPublicId &&
        oldHeroPublicId !== heroFile.filename
      ) {
        try {
          await cloudinary.uploader.destroy(oldHeroPublicId);
        } catch (err) {
          console.error("Hero image delete error:", err);
        }
      }
    }

    // Overview Image
    if (overviewFile) {
      const oldOverviewPublicId =
        existingIndustry.overview?.image?.publicId;

      body.overview.image = {
        url: overviewFile.path,
        publicId: overviewFile.filename,
      };

      if (
        oldOverviewPublicId &&
        oldOverviewPublicId !== overviewFile.filename
      ) {
        try {
          await cloudinary.uploader.destroy(
            oldOverviewPublicId
          );
        } catch (err) {
          console.error(
            "Overview image delete error:",
            err
          );
        }
      }
    }

    const updatedIndustry =
      await Industry.findOneAndUpdate(
        {
          slug: req.params.slug,
        },
        body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.status(200).json({
      success: true,
      message: "Industry updated successfully",
      data: updatedIndustry,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// ================= DELETE INDUSTRY =================
// exports.deleteIndustry = async (req, res) => {
//   try {
//     const industry = await Industry.findOneAndDelete({
//       slug: req.params.slug,
//     });

//     if (!industry) {
//       return res.status(404).json({
//         success: false,
//         message: "Industry not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Industry deleted successfully",
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

exports.deleteIndustry = async (req, res) => {
  try {
    const industry = await Industry.findOneAndDelete({
      slug: req.params.slug,
    });

    if (!industry) {
      return res.status(404).json({
        success: false,
        message: "Industry not found",
      });
    }

    // Delete Hero Image
    const heroPublicId =
      industry.hero?.heroImage?.publicId;

    if (heroPublicId) {
      try {
        await cloudinary.uploader.destroy(heroPublicId);
      } catch (err) {
        console.error("Hero image delete error:", err);
      }
    }

    // Delete Overview Image
    const overviewPublicId =
      industry.overview?.image?.publicId;

    if (overviewPublicId) {
      try {
        await cloudinary.uploader.destroy(
          overviewPublicId
        );
      } catch (err) {
        console.error(
          "Overview image delete error:",
          err
        );
      }
    }

    await industry.deleteOne();

    res.status(200).json({
      success: true,
      message: "Industry deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ================= TOGGLE PUBLISH =================
exports.togglePublish = async (req, res) => {
  try {
    const industry = await Industry.findById(req.params.id);

    if (!industry) {
      return res.status(404).json({
        success: false,
        message: "Industry not found",
      });
    }

    industry.isPublished = !industry.isPublished;

    await industry.save();

    res.status(200).json({
      success: true,
      message: industry.isPublished
        ? "Published successfully"
        : "Unpublished successfully",
      data: industry,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};