const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const taskRoutes = require("./routes/task.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Smart Task Queue API is running",
  });
});

mongoose.connect("mongodb://127.0.0.1:27017/smartTaskQueue")
  .then(() => {
    console.log("MongoDB connected");

    const PORT = 5000;

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      "MongoDB connection failed:",
      error.message
    );
  });