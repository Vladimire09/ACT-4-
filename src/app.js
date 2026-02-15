const express = require("express");
const productsRoutes = require("./routes/products.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.use("/api/auth", authRoutes);      
app.use("/api/products", productsRoutes); 

module.exports = app;