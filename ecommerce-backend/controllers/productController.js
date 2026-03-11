const uploadImage = require("../middleware/cloudinary");
const productSchema = require("../model/productSchema");

async function productController(req, res) {
  const { name, description, price, size, color, ram, storage, category } =
    req.body;

  // console.log(req.file.path);
  const imgPath = req.file.path;
  const imgUrl = await uploadImage(imgPath);
  console.log(imgUrl);

  const createProduct = productSchema({
    name,
    description,
    price,
    size,
    color,
    ram,
    storage,
    category,
    image: imgUrl.secure_url,
  });
  createProduct.save();
  res.json({
    message: "Product Added",
    data: createProduct,
  });
}

module.exports = { productController };
