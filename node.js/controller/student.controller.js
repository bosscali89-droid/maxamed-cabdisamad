const Student = require("../model/student.model");

// ✅ CREATE (INSERT)
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({ message: "Student saved ✅", data: student });
  } catch (err) {
    return res.status(400).json({ message: "Save failed ❌", error: err.message });
  }
};

// ✅ READ ALL
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.json({ data: students });
  } catch (err) {
    return res.status(500).json({ message: "Fetch failed ❌", error: err.message });
  }
};

// ✅ READ ONE
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found ❌" });
    return res.json({ data: student });
  } catch (err) {
    return res.status(400).json({ message: "Fetch failed ❌", error: err.message });
  }
};

// ✅ UPDATE
exports.updateStudent = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: "Student not found ❌" });
    return res.json({ message: "Student updated ✅", data: updated });
  } catch (err) {
    return res.status(400).json({ message: "Update failed ❌", error: err.message });
  }
};

// ✅ DELETE
exports.deleteStudent = async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Student not found ❌" });
    return res.json({ message: "Student deleted ✅" });
  } catch (err) {
    return res.status(400).json({ message: "Delete failed ❌", error: err.message });
  }
};
