const cloudinary = require("cloudinary").v2;
const fs = require("fs");
cloudinary.config({
  cloud_name: "drdagar53",
  api_key: "466928864814791",
  api_secret: "QVRgIdhaMiqjHdj6rm0Y2nb0dfY"
});
const uploadImage = async (filename) => {
  const result = await cloudinary.uploader.upload(filename);

  fs.unlinkSync(filename);

  return result;
};

module.exports = uploadImage;
