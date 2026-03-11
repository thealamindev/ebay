const categorySchema = require("../model/categorySchema");

function categoryController(req, res) {
  //   console.log(req.body);
  const { name, description } = req.body;
  try {
    const createCategory = categorySchema({
      name,
      description,
    });
    createCategory.save();
    res.status(200).json({
      messege: "Category Added Successfully",
    });
  } catch (error) {
    return res.json({
      message: error,
    });
  }
}

async function getAllCategory(req, res) {
  const allCategoryList = await categorySchema
    .find({})
    .populate("subcategorylist");
  res.json({
    message: "Category Paichi",
    data: allCategoryList,
  });
}

async function updateCategoryController(req, res) {
  const { id } = req.params;
  // console.log(id);

  const { name, description } = req.body;
  const updateCategory = await categorySchema.findById(id);
  updateCategory.name = name;
  updateCategory.description = description;
  await updateCategory.save();
  res.status(200).json({
    message: "Success",
    data: updateCategory,
  });
}

async function deleteCategoryController(req, res) {
  const { id } = req.params;
  const deleteCategory = await categorySchema.findByIdAndDelete(id);
  res.status(200).json({
    message: "Success",
    data: deleteCategory,
  });
}
async function deleteAllCategoryController(req, res) {
  const { id } = req.params;
  const deleteAllCategory = await categorySchema.deleteMany({});
  res.status(200).json({
    message: "Success",
    data: deleteAllCategory,
  });
}

module.exports = {
  categoryController,
  getAllCategory,
  updateCategoryController,
  deleteCategoryController,
  deleteAllCategoryController,
};
