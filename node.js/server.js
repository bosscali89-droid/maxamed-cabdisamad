require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db/conn");

const studentRoutes = require("./routes/student.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("✅ University API Running"));

app.use("/api", studentRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
});
