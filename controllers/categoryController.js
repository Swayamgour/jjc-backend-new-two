const Category = require("../models/Category");
const slugify = require("slugify");

exports.createCategory = async (req, res) => {
  try {
    const exists = await Category.findOne({
      name: req.body.name,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    const category = await Category.create(req.body);

    res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.addSubcategory = async (req, res) => {
  try {
    const { name, slug } = req.body;
    
    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Subcategory name is required",
      });
    }

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const exists = category.subcategories.some(
      (sub) => sub.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Subcategory already exists",
      });
    }

    const finalSlug = slugify(
      slug?.trim() || name,
      {
        lower: true,
        strict: true,
      }
    );

    const slugExists =
      category.subcategories.some(
        (sub) => sub.slug === finalSlug
      );

    if (slugExists) {
      return res.status(400).json({
        success: false,
        message:
          "Subcategory slug already exists",
      });
    }

    
    category.subcategories.push({
      name: name.trim(),
      slug: slug?.trim(),
    });

    await category.save();

    res.status(200).json({
      success: true,
      message: "Subcategory added successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .sort({ order: 1 })
      .lean();

    const categoriesWithItems = categories.map((category) => ({
  ...category,
  items:
    category.subcategories?.map((sub) => ({
      label: sub.name,
      slug: sub.slug,
    })) || [],
}));    

    res.json({
      success: true,
      data: categoriesWithItems,
    });
  } catch (error) {
    console.error("Get Categories Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getCategoryBySlug = async (req, res) => {
  try {
    const category = await Category.findOne({
      slug: req.params.slug,
      isPublished: true,
    }).lean();

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const items =
      category.subcategories?.map((sub) => ({
        label: sub.name,
        slug: sub.slug,
      })) || [];

    res.status(200).json({
      success: true,
      data: {
        heading: category.name,
        slug: category.slug,
        items,
      },
    });
  } catch (error) {
    console.error("Get Category Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const body = { ...req.body };

    const existingCategory = await Category.findById(req.params.id);

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Update category slug if name changes
    if (body.name) {
      body.slug = slugify(body.name, {
        lower: true,
        strict: true,
      });
    }

    // Generate subcategory slugs if subcategories are sent
    if (body.subcategories) {
      body.subcategories = body.subcategories.map((sub) => ({
        ...sub,
        slug: slugify(sub.name, {
          lower: true,
          strict: true,
        }),
      }));
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: updatedCategory,
    });
  } catch (error) {
    console.error("Update Category Error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

exports.updateSubcategory = async (req, res) => {
  try {
    const { name, slug } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Subcategory name is required",
      });
    }

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const subcategory = category.subcategories.id(
      req.params.subId
    );

    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: "Subcategory not found",
      });
    }

    // Duplicate name check
    const exists = category.subcategories.some(
      (sub) =>
        sub._id.toString() !== req.params.subId &&
        sub.name.toLowerCase() ===
          name.toLowerCase()
    );

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Subcategory already exists",
      });
    }

    const finalSlug = slugify(
      slug?.trim() || name,
      {
        lower: true,
        strict: true,
      }
    );

    const slugExists =
      category.subcategories.some(
        (sub) =>
          sub._id.toString() !==
            req.params.subId &&
          sub.slug === finalSlug
      );

    if (slugExists) {
      return res.status(400).json({
        success: false,
        message:
          "Subcategory slug already exists",
      });
    }

    subcategory.name = name.trim();

    if (slug !== undefined) {
      subcategory.slug = slug.trim();
    } else {
      subcategory.slug = "";
    }

    await category.save();

    res.status(200).json({
      success: true,
      message:
        "Subcategory updated successfully",
      data: category,
    });
  } catch (error) {
    console.error(
      "Update Subcategory Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete Category Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteSubcategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const subcategory = category.subcategories.id(
      req.params.subId
    );

    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: "Subcategory not found",
      });
    }

    subcategory.deleteOne();

    await category.save();

    res.status(200).json({
      success: true,
      message: "Subcategory deleted successfully",
      data: category,
    });
  } catch (error) {
    console.error("Delete Subcategory Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
