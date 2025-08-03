const router = require("express").Router();
const Joi = require("joi");
const { upload } = require("../configs/cloudinary");
const { signUp, signIn, updateProfile, createUserByAdmin, updateUserByAdmin, deleteUserByAdmin, getUsers, getCurrent, getUser, signOut } = require("../controllers/user");
const { email, stringReq, phone, file } = require("../middlewares/joiSchema");
const validateInfo = require("../middlewares/validateInfo");
const {verifyToken, isAdmin} = require("../middlewares/verifyToken");


router.post("/sign-up", validateInfo(Joi.object({
  name: stringReq,
  email,
  mobile: phone,
  password: stringReq,
})), signUp);

router.post("/sign-in", validateInfo(Joi.object({
  email,
  password: stringReq,
})), signIn);

router.get("/sign-out", verifyToken, signOut);

router.put("/update-profile",upload.single('avatar'), validateInfo(Joi.object({
  email,
  name: stringReq,
  mobile: phone,
  avatar: file,
})), verifyToken, updateProfile);

router.post("/create-by-admin",upload.single('avatar'), validateInfo(Joi.object({
  email,
  name: stringReq,
  mobile: phone,
  avatar:file,
  role: stringReq.valid("USER", "ADMIN"),
  password: stringReq,
  avatar: file,
  isActive: Joi.boolean().optional(),
})), verifyToken, isAdmin, createUserByAdmin);

router.put("/update-by-admin/:id",upload.single('avatar'), validateInfo(Joi.object({
  email,
  name: stringReq,
  mobile: phone,
  avatar:file,
  role: stringReq.valid("USER", "ADMIN"),
  password: stringReq,
  avatar: file,
  isActive: Joi.boolean().optional(),
})), verifyToken, isAdmin, updateUserByAdmin);

router.delete("/delete-by-admin/:id", verifyToken, isAdmin, deleteUserByAdmin);
router.get("/current", verifyToken, getCurrent);
router.get("/:id", getUser);
router.get("/", getUsers);

module.exports = router;