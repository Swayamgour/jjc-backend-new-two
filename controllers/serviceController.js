



const Service = require("../models/Service");
const { cloudinary } = require("../config/cloudinary");
const slugify = require("slugify");

// const populate = [
//   { path: "relatedPlatforms", select: "title slug category" },
//   {
//     path: "caseStudies",
//     select: "title slug clientName industry results featuredImage",
//   },
// ];

// =======================
// JSON PARSER HELPER
// =======================
const parseJsonFields = (body, fields) => {
  fields.forEach((field) => {
    if (body[field] && typeof body[field] === "string") {
      try {
        body[field] = JSON.parse(body[field]);
      } catch (err) {
        throw new Error(`Invalid JSON in ${field}`);
      }
    }
  });
};

// GET ALL
// exports.getAllServices = async (req, res) => {
//   try {
//     // const query = req.user ? {} : { isPublished: true };

//     const services = await Service.find()
//       .populate("relatedPlatforms", "title slug category")
//       .sort({ order: 1 });

//     res.status(200).json({
//       success: true,
//       count: services.length,
//       data: services,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find()
      .populate("category", "name")
      .sort({ order: 1 });

    const data = services.map((service) => {
      const obj = service.toObject();

      obj.category = service.category?._id.toString() || "";
      obj.subCategory = service.subCategory?.toString() || "";

      return obj;
    });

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

// GET ONE BY SLUG
// exports.getService = async (req, res) => {
//   try {
//     const service = await Service.findOne({
//       slug: req.params.slug,
//     }).populate(populate);

//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: service,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

exports.getService = async (req, res) => {
  try {
    const service = await Service.findOne({
      slug: req.params.slug,
    }).populate("category", "name subcategories");

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const serviceObj = service.toObject();

    // Convert populated category object back to its id
    serviceObj.category = service.category?._id.toString() || "";

    // Ensure subCategory is also a string
    serviceObj.subCategory = service.subCategory?.toString() || "";

    res.status(200).json({
      success: true,
      data: serviceObj,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// CREATE
// exports.createService = async (req, res) => {
//   try {
//     const service = await Service.create(req.body);

//     res.status(201).json({
//       success: true,
//       data: service,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

exports.createService = async (req, res) => {
  try {
    const body = { ...req.body };

    const jsonFields = [
      "hero",
      "challenges",
      "serviceScope",
      "relatedPlatforms",
      "deliveryProcess",
      "industryExamples",
      "costFactors",
      "benefits",
      "faqs",
      "caseStudies",
      "seo",
    ];

    parseJsonFields(body, jsonFields);

    // Cloudinary image (multer-storage-cloudinary)
    if (req.file) {
      body.hero = {
        ...(body.hero || {}),
        image: {
          url: req.file.path,
          publicId: req.file.filename,
        },
      };
    }

    const service = await Service.create(body);

    res.status(201).json({
      success: true,
      data: service,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE BY SLUG
// exports.updateService = async (req, res) => {
//   try {
//     const service = await Service.findOneAndUpdate(
//       { slug: req.params.slug },
//       req.body,
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: service,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

exports.updateService = async (req, res) => {
  try {
    const body = { ...req.body };

    const jsonFields = [
      "hero",
      "challenges",
      "serviceScope",
      "relatedPlatforms",
      "deliveryProcess",
      "industryExamples",
      "costFactors",
      "benefits",
      "faqs",
      "caseStudies",
      "seo",
    ];

    parseJsonFields(body, jsonFields);

    const existingService = await Service.findOne({
      slug: req.params.slug,
    });

    if (!existingService) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    // slug update if title changes
    // if (body.title) {
    //   body.slug = slugify(body.title, {
    //     lower: true,
    //     strict: true,
    //   });
    // }
    
    // Slug: use admin-entered slug if provided,
    // otherwise generate it from the title.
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

    // Check if another service already uses this slug
    const slugExists = await Service.findOne({
      slug: body.slug,
      _id: { $ne: existingService._id },
    });

    if (slugExists) {
      return res.status(400).json({
        success: false,
        message: "Slug already exists. Please choose another.",
      });
    }

    // merge hero safely
    body.hero = {
      ...(existingService.hero?.toObject?.() || {}),
      ...(body.hero || {}),
    };

    // Cloudinary image update
    if (req.file) {
      const oldPublicId = existingService.hero?.image?.publicId;

      body.hero.image = {
        url: req.file.path,
        publicId: req.file.filename,
      };

      // delete old image
      if (oldPublicId && oldPublicId !== req.file.filename) {
        try {
          await cloudinary.uploader.destroy(oldPublicId);
        } catch (err) {
          console.error("Cloudinary delete error:", err);
        }
      }
    }

    const updatedService = await Service.findOneAndUpdate(
  { slug: req.params.slug },
  body,
  {
    new: true,
    runValidators: true,
  }
).populate("category", "name slug subcategories");

    res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: updatedService,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// DELETE BY SLUG
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findOneAndDelete({
      slug: req.params.slug,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }
    
    // delete image from cloudinary
    const publicId = service.hero?.image?.publicId;
    
    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (err) {
        console.error("Cloudinary delete error:", err);
      }
    }

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// TOGGLE PUBLISH BY ID
exports.togglePublish = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    service.isPublished = !service.isPublished;
    await service.save();

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// MENU
exports.getMenuServices = async (req, res) => {
  try {
    const services = await Service.find({
      isPublished: true,
    })
      .select("title slug shortDescription")
      .sort({ order: 1 });

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
