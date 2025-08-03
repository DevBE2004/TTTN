const router = require("express").Router();
const Joi = require("joi");
const { stringReq } = require("../middlewares/joiSchema");
const validateInfo = require("../middlewares/validateInfo");
const { verifyToken, isAdmin } = require("../middlewares/verifyToken");
const {
  addCategory,
  updateCategory,
  deleteCategory,
  getCategory,
  getCategories,
} = require("../controllers/category");

router.post(
  "/add",
  validateInfo(
    Joi.object({
      name: stringReq,
      description: stringReq,
      isActive: Joi.boolean().optional(),
    })
  ),
  verifyToken,
  isAdmin,
  addCategory
);

router.put(
  "/update/:id",
  validateInfo(
    Joi.object({
      name: stringReq,
      description: stringReq,
      isActive: Joi.boolean().optional(),
    })
  ),
  verifyToken,
  isAdmin,
  updateCategory
);

router.delete("/delete/:id", verifyToken, isAdmin, deleteCategory);
router.get("/:id", getCategory);
router.get("/", getCategories);

module.exports = router;
