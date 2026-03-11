const mongoose = require("mongoose");
const { Schema } = mongoose;

const subCategorSchema = new Schema({
  name: {
    type: String,
    trim: true,
    required: true,
  },
  description: {
    type: String,
    trim: true,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
});
module.exports = mongoose.model("Subcategory", subCategorSchema);
