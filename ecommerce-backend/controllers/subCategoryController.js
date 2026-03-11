const Subcategory = require("../model/subCategorSchema");
const Category = require("../model/categorySchema");

async function subCategoryController(req, res) {
  const { name, description, categoryId } = req.body;

  try {
    const existingSubcategory = await Subcategory.findOne({ name });

    if (existingSubcategory) {
      return res.status(400).json({
        error: "Subcategory already exists",
      });
    }

    const subcategory = await Subcategory.create({
      name,
      description,
      categoryId,
    });
    await Category.findOneAndUpdate(
      { _id: categoryId },
      { $push: { subcategorylist: subcategory._id } },
      { new: true },
    );

    res.status(200).json({
      message: "Subcategory Added Successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
}

async function getAllSubCategory(req, res) {
  const allSubcategory = await Subcategory.find({});
  res.json({
    message: "Subcategory Paichi",
    data: allSubcategory,
  });
}

module.exports = { subCategoryController, getAllSubCategory };
