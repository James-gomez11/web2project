const router = require("express").Router();
const controller = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect);
router.get("/me", controller.getMe);
router.patch("/me", controller.updateMe);
router.get("/", authorize("admin"), controller.listUsers);
router.patch("/:id/status", authorize("admin"), controller.setUserStatus);

module.exports = router;
