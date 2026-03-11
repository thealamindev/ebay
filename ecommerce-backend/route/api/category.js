const express = require("express");
const {
  categoryController,
  getAllCategory,
  updateCategoryController,
  deleteCategoryController,
  deleteAllCategoryController,
} = require("../../controllers/categoryController");
const {
  subCategoryController,
  getAllSubCategory,
} = require("../../controllers/subCategoryController");
const router = express.Router();

// router.post("/allcategory", categoryController);
router.post("/createcategory", categoryController);
router.get("/allcaegorylist", getAllCategory);
router.post("/createsubcategory", subCategoryController);
router.get("/allsubcaegorylist", getAllSubCategory);
router.patch("/updatecategory/:id", updateCategoryController);
router.delete("/deletecategory/:id", deleteCategoryController);
router.delete("/deleteallcategory", deleteAllCategoryController);

module.exports = router;
