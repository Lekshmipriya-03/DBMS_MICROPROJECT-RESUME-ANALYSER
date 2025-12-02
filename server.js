const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/auth");
const resumeRoutes = require("./routes/resumes");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use("/uploads", express.static("uploads"));


app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));