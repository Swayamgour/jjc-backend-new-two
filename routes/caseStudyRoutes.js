const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/caseStudyController");
const { protect, authorize } = require("../middleware/auth");

router.get("/featured", ctrl.getFeaturedCaseStudies);
router.get("/", ctrl.getAllCaseStudies);
router.get("/:slug", ctrl.getCaseStudy);
router.post("/", protect, authorize("admin", "editor"), ctrl.createCaseStudy);
router.put("/:slug", protect, authorize("admin", "editor"), ctrl.updateCaseStudy);
router.patch("/:slug/publish", protect, authorize("admin", "editor"), ctrl.togglePublish);
router.delete("/:slug", protect, authorize("admin"), ctrl.deleteCaseStudy);

module.exports = router;
