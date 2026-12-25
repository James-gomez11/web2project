const router = require("express").Router();
const controller = require("../controllers/appointmentController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect);
router.route("/")
  .get(controller.getAppointments)
  .post(controller.createAppointment);
router.get("/:id", controller.getAppointment);
router.patch("/:id/cancel", controller.cancelAppointment);
router.patch("/:id/status", authorize("admin"), controller.updateStatus);
router.delete("/:id", authorize("admin"), controller.deleteAppointment);

module.exports = router;
