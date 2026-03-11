const mongoose = require("mongoose");

async function dbConnection() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected!");
  } catch (error) {
    console.log("DB Connection Error", error);
    throw error;
  }
}

module.exports = dbConnection;
