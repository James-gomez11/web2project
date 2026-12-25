const router = require("express").Router();
const controller = require("../controllers/doctorController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", controller.getDoctors);
router.get("/:id", controller.getDoctor);
router.post("/", protect, authorize("admin"), controller.createDoctor);
router.patch("/:id", protect, authorize("admin"), controller.updateDoctor);
router.delete("/:id", protect, authorize("admin"), controller.deleteDoctor);

module.exports = router;
