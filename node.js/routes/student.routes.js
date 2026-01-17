const router = require("express").Router();
const ctrl = require("../controller/student.controller");

router.post("/students", ctrl.createStudent);
router.get("/students", ctrl.getStudents);
router.get("/students/:id", ctrl.getStudentById);
router.put("/students/:id", ctrl.updateStudent);
router.delete("/students/:id", ctrl.deleteStudent);

module.exports = router;
