const router = require("express").Router();

const {
	createCategory,
	getAllCategories,
	getCategoryBySlug,
	updateCategory,
    deleteCategory,
    addSubcategory,
    updateSubcategory,
    deleteSubcategory,
} = require("../controllers/categoryController");

router.post("/", createCategory);

router.post("/:id/subcategories", addSubcategory);

router.get("/", getAllCategories);

router.get("/:slug", getCategoryBySlug);

router.patch("/:id", updateCategory);

router.patch("/:id/subcategories/:subId", updateSubcategory);

router.delete("/:id/subcategories/:subId",deleteSubcategory);

router.delete("/:id", deleteCategory);

module.exports = router;
