const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    studentId: { type: String, required: true, trim: true, unique: true },
    faculty: { type: String, required: true, trim: true },
    semester: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
