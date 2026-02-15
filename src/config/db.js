const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/tienda");
    console.log("✅ Base de datos MongoDB conectada");
  } catch (error) {
    console.error("❌ Error al conectar la BD:", error);
    process.exit(1); 
  }
};

module.exports = connectDB;