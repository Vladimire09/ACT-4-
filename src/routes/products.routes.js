const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
router.get("/", verifyToken, productController.getProducts);
router.get("/:id", verifyToken, productController.getProductById); 
router.put("/:id", verifyToken, productController.updateProduct);

router.post("/", [verifyToken, isAdmin], productController.createProduct);
router.delete("/:id", [verifyToken, isAdmin], productController.deleteProduct);

module.exports = router;