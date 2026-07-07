const Platform = require("../models/Platform");
const Category = require("../models/Category");
const { cloudinary } = require("../config/cloudinary");
const slugify = require("slugify");
const crud = require("../utils/crudFactory");
const parseJsonFields = require("../utils/parseJsonFields");

// const populate = [
//   { path: "relatedServices", select: "title slug shortDescription" },
//   { path: "caseStudies", select: "title slug clientName results featuredImage" },
// ];

// GET /api/platforms
// exports.getAllPlatforms = async (req, res) => {
//   try {
//     const filter = {};

//     if (req.query.category) {
//       filter.category = req.query.category;
//     }

//     const platforms = await Platform.find(filter)
//       .populate("relatedServices", "title slug shortDescription")
//       .populate(
//         "caseStudies",
//         "title slug clientName results featuredImage"
//       )
//       .sort({ order: 1 });

//     res.status(200).json({
//       success: true,
//       count: platforms.length,
//       data: platforms,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


// GET /api/platforms/:slug
// exports.getPlatform = async (req, res) => {
//   try {
    
//     const platform = await Platform.findOne({
//       slug:req.params.slug
//     });

//     if (!platform) {
//       return res.status(404).json({
//         success: false,
//         message: "Platform not found",
//       });
//     }

    
//     const platformObj = platform.toObject();

//     platformObj.subCategory = platform.subCategory?.toString() || "";

//     res.status(200).json({
//       success: true,
//       data: platformObj,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


// POST /api/platforms
// exports.createPlatform = crud.create(Platform);


// PUT /api/platforms/:slug
// exports.updatePlatform = async (req, res) => {
//   try {
//     const platform = await Platform.findOneAndUpdate(
//       { slug: req.params.slug },
//       req.body,
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!platform) {
//       return res.status(404).json({
//         success: false,
//         message: "Platform not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: platform,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// DELETE /api/platforms/:slug
// exports.deletePlatform = async (req, res) => {
//   try {
//     const platform = await Platform.findOneAndDelete({
//       slug: req.params.slug,
//     });

//     if (!platform) {
//       return res.status(404).json({
//         success: false,
//         message: "Platform not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Platform deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


// exports.getPlatform = async (req, res) => {
//   try {
//     const platform = await Platform.findOne({
//       slug: req.params.slug,
//     })
//       .populate("relatedServices")
//       .populate("caseStudies");

//     if (!platform) {
//       return res.status(404).json({
//         success: false,
//         message: "Platform not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: platform,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// GET /api/platforms/menu - grouped by category for mega menu
// exports.getMenuPlatforms = async (req, res) => {
//   try {
//     const platforms = await Platform.find({
//       isPublished: true,
//     })
//       .select("title slug category shortDescription")
//       .sort({ category: 1, order: 1 });

//     const grouped = platforms.reduce((acc, item) => {
//       if (!acc[item.category]) {
//         acc[item.category] = [];
//       }

//       acc[item.category].push(item);
//       return acc;
//     }, {});

//     res.status(200).json({
//       success: true,
//       data: grouped,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// =======================
// JSON PARSER HELPER
// =======================
// const parseJsonFields = (body, fields) => {
//   fields.forEach((field) => {
//     if (body[field] && typeof body[field] === "string") {
//       try {
//         body[field] = JSON.parse(body[field]);
//       } catch (err) {
//         throw new Error(`Invalid JSON in ${field}`);
//       }
//     }
//   });
// };

exports.getAllPlatforms = async (req, res) => {
  try {
    const filter = {};

    if (req.query.subCategory) {
      filter.subCategory = req.query.subCategory;
    }

    const platforms = await Platform.find(filter).sort({ order: 1 });

    const data = await Promise.all(
      platforms.map(async (platform) => {
        const obj = platform.toObject();

        const category = await Category.findOne(
          {
            "subcategories._id": platform.subCategory,
          },
          {
            subcategories: 1,
          }
        );

        if (category) {
          const subCategory = category.subcategories.id(platform.subCategory);

          obj.subCategory = platform.subCategory; // ObjectId
          obj.subCategoryName = subCategory?.name || "";
        } else {
          obj.subCategory = platform.subCategory;
          obj.subCategoryName = "";
        }

        return obj;
      })
    );

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getPlatform = async (req, res) => {
  try {
    const platform = await Platform.findOne({
      slug: req.params.slug,
    });

    if (!platform) {
      return res.status(404).json({
        success: false,
        message: "Platform not found",
      });
    }

    const platformObj = platform.toObject();

    const category = await Category.findOne(
      {
        "subcategories._id": platform.subCategory,
      },
      {
        subcategories: 1,
      }
    );

    if (category) {
      const subCategory = category.subcategories.id(platform.subCategory);

      platformObj.subCategory = platform.subCategory; // ObjectId
      platformObj.subCategoryName = subCategory?.name || "";
    } else {
      platformObj.subCategory = platform.subCategory;
      platformObj.subCategoryName = "";
    }

    res.status(200).json({
      success: true,
      data: platformObj,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.createPlatform = async (req, res) => {
  try {
    const body = { ...req.body };

    const jsonFields = [
      "breadcrumb",
      "hero",
      "overview",
      "capabilities",
      "benefits",
      "implementationProcess",
      "industries",
      "caseStudies",
      "faqs",
      "cta",
      "theme",
      "seo",
    ];

    parseJsonFields(body, jsonFields);

    // Ensure nested objects exist
    body.hero = body.hero || {};
    body.overview = body.overview || {};

    const heroFile = req.files?.heroImage?.[0];
    const overviewFile = req.files?.overviewImage?.[0];

    // Hero Image
    if (heroFile) {
      body.hero.image = {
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
    
    body.urlPath = `/platforms/${slugify(body.title, {
      lower: true,
      strict: true,
    })}`;

    const platform = await Platform.create(body);

    res.status(201).json({
      success: true,
      data: platform,
    });
  } catch (error) {
    console.error("Create Platform Error:", error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// exports.updatePlatform = async (req, res) => {
//   try {
//     const body = { ...req.body };

//     const jsonFields = [
//       "breadcrumb",
//       "hero",
//       "overview",
//       "capabilities",
//       "benefits",
//       "implementationProcess",
//       "industries",
//       "caseStudies",
//       "faqs",
//       "cta",
//       "theme",
//       "seo",
//     ];

//     parseJsonFields(body, jsonFields);

//     const existingPlatform = await Platform.findOne({
//       slug: req.params.slug,
//     });

//     if (!existingPlatform) {
//       return res.status(404).json({
//         success: false,
//         message: "Platform not found",
//       });
//     }

//     // Generate slug
//     if (body.slug?.trim()) {
//       body.slug = slugify(body.slug, {
//         lower: true,
//         strict: true,
//       });
//     } else if (body.title) {
//       body.slug = slugify(body.title, {
//         lower: true,
//         strict: true,
//       });
//     }

//     // Duplicate slug check
//     const slugExists = await Platform.findOne({
//       slug: body.slug,
//       _id: { $ne: existingPlatform._id },
//     });

//     if (slugExists) {
//       return res.status(400).json({
//         success: false,
//         message: "Slug already exists. Please choose another.",
//       });
//     }

//     // Merge hero object
//     body.hero = {
//       ...(existingPlatform.hero?.toObject?.() || {}),
//       ...(body.hero || {}),
//     };

//     // Update hero image
//     if (req.file) {
//       const oldPublicId = existingPlatform.hero?.image?.publicId;

//       body.hero.image = {
//         url: req.file.path,
//         publicId: req.file.filename,
//       };

//       if (oldPublicId && oldPublicId !== req.file.filename) {
//         try {
//           await cloudinary.uploader.destroy(oldPublicId);
//         } catch (err) {
//           console.error("Cloudinary delete error:", err);
//         }
//       }
//     }
    
//     const updatedPlatform = await Platform.findOneAndUpdate(
//       { slug: req.params.slug },
//       body,
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     res.status(200).json({
//       success: true,
//       message: "Platform updated successfully",
//       data: updatedPlatform,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message || "Internal server error",
//     });
//   }
// };

exports.updatePlatform = async (req, res) => {
  try {
    const body = { ...req.body };

    const jsonFields = [
      "breadcrumb",
      "hero",
      "overview",
      "capabilities",
      "benefits",
      "implementationProcess",
      "industries",
      "caseStudies",
      "faqs",
      "cta",
      "theme",
      "seo",
    ];

    parseJsonFields(body, jsonFields);

    const existingPlatform = await Platform.findOne({
      slug: req.params.slug,
    });

    if (!existingPlatform) {
      return res.status(404).json({
        success: false,
        message: "Platform not found",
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

    // Duplicate slug check
    const slugExists = await Platform.findOne({
      slug: body.slug,
      _id: { $ne: existingPlatform._id },
    });

    if (slugExists) {
      return res.status(400).json({
        success: false,
        message: "Slug already exists. Please choose another.",
      });
    }

    // Merge Hero
    body.hero = {
      ...(existingPlatform.hero?.toObject?.() || {}),
      ...(body.hero || {}),
    };

    // Merge Overview
    body.overview = {
      ...(existingPlatform.overview?.toObject?.() || {}),
      ...(body.overview || {}),
    };

    const heroFile = req.files?.heroImage?.[0];
    const overviewFile = req.files?.overviewImage?.[0];

    // Hero Image
    if (heroFile) {
      const oldHeroPublicId =
        existingPlatform.hero?.image?.publicId;

      body.hero.image = {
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
        existingPlatform.overview?.image?.publicId;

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

    const updatedPlatform =
      await Platform.findOneAndUpdate(
        { slug: req.params.slug },
        body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.status(200).json({
      success: true,
      message: "Platform updated successfully",
      data: updatedPlatform,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error.message || "Internal server error",
    });
  }
};

// exports.deletePlatform = async (req, res) => {
//   try {
//     const platform = await Platform.findOne({
//       slug: req.params.slug,
//     });

//     if (!platform) {
//       return res.status(404).json({
//         success: false,
//         message: "Platform not found",
//       });
//     }

//     // Delete hero image from Cloudinary
//     const publicId = platform.hero?.image?.publicId;

//     if (publicId) {
//       try {
//         await cloudinary.uploader.destroy(publicId);
//       } catch (err) {
//         console.error("Cloudinary delete error:", err);
//       }
//     }

//     await platform.deleteOne();

//     res.status(200).json({
//       success: true,
//       message: "Platform deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


// PATCH /api/platforms/:slug/publish

exports.deletePlatform = async (req, res) => {
  try {
    const platform = await Platform.findOne({
      slug: req.params.slug,
    });

    if (!platform) {
      return res.status(404).json({
        success: false,
        message: "Platform not found",
      });
    }

    // Delete Hero Image
    const heroPublicId = platform.hero?.image?.publicId;

    if (heroPublicId) {
      try {
        await cloudinary.uploader.destroy(heroPublicId);
      } catch (err) {
        console.error("Hero image delete error:", err);
      }
    }

    // Delete Overview Image
    const overviewPublicId =
      platform.overview?.image?.publicId;

    if (overviewPublicId) {
      try {
        await cloudinary.uploader.destroy(overviewPublicId);
      } catch (err) {
        console.error(
          "Overview image delete error:",
          err
        );
      }
    }

    await platform.deleteOne();

    res.status(200).json({
      success: true,
      message: "Platform deleted successfully",
    });
  } catch (error) {
    console.error("Delete Platform Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.togglePublish = async (req, res) => {
  try {
    const platform = await Platform.findById(req.params.id);

    if (!platform) {
      return res.status(404).json({
        success: false,
        message: "Platform not found",
      });
    }

    platform.isPublished = !platform.isPublished;

    await platform.save();

    res.status(200).json({
      success: true,
      data: platform,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// Group platforms by Category Name → Subcategory Name.
// exports.getMenuPlatforms = async (req, res) => {
//   try {
//     const platforms = await Platform.find({
//       isPublished: true,
//     })
//       .select("title slug subCategory shortDescription order")
//       .sort({ order: 1 });

//     const grouped = {};

//     for (const platform of platforms) {
//       const category = await Category.findOne(
//         {
//           "subcategories._id": platform.subCategory,
//         },
//         {
//           name: 1,
//           subcategories: 1,
//         }
//       );

//       if (!category) continue;

//       const subCategory = category.subcategories.id(platform.subCategory);

//       if (!subCategory) continue;

//       // Group by category
//       if (!grouped[category.name]) {
//         grouped[category.name] = {};
//       }

//       // Group by subcategory
//       if (!grouped[category.name][subCategory.name]) {
//         grouped[category.name][subCategory.name] = [];
//       }

//       grouped[category.name][subCategory.name].push({
//         title: platform.title,
//         slug: platform.slug,
//         shortDescription: platform.shortDescription,
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: grouped,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


// group by subcategory name
exports.getMenuPlatforms = async (req, res) => {
  try {
    const platforms = await Platform.find({
      isPublished: true,
    })
      .select("title slug subCategory shortDescription order")
      .sort({ order: 1 });

    const grouped = {};

    for (const platform of platforms) {
      const category = await Category.findOne(
        {
          "subcategories._id": platform.subCategory,
        },
        {
          subcategories: 1,
        }
      );

      if (!category) continue;

      const subCategory = category.subcategories.id(platform.subCategory);

      if (!subCategory) continue;

      if (!grouped[subCategory.name]) {
        grouped[subCategory.name] = [];
      }

      grouped[subCategory.name].push({
        title: platform.title,
        slug: platform.slug,
        shortDescription: platform.shortDescription,
      });
    }

    res.status(200).json({
      success: true,
      data: grouped,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};