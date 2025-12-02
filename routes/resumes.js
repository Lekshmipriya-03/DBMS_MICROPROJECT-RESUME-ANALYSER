const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");
const path = require("path");


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});
const upload = multer({ storage });


router.post("/uploadResume", upload.single("resumeFile"), async (req, res) => {
  const { user_id, skills, experience, education } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ success: false, message: "Resume file required." });
  }

  try {
    
    const [result] = await db.promise().query(
      "INSERT INTO resumes (file_name, user_id, rating) VALUES (?, ?, 0)",
      [file.filename, user_id]
    );
    const resume_id = result.insertId;

    
    if (skills) {
      const skillArray = skills.split(",").map((s) => s.trim());
      for (let skill of skillArray) {
        await db.promise().query(
          "INSERT INTO skills (resume_id, skill_name) VALUES (?, ?)",
          [resume_id, skill]
        );
      }
    }

    
    if (experience) {
      const expArray = JSON.parse(experience);
      for (let exp of expArray) {
        await db.promise().query(
          "INSERT INTO experience (resume_id, company, role, years) VALUES (?, ?, ?, ?)",
          [resume_id, exp.company, exp.role, exp.years]
        );
      }
    }

    
    if (education) {
      const eduArray = JSON.parse(education);
      for (let edu of eduArray) {
        await db.promise().query(
          "INSERT INTO education (resume_id, degree, institute, graduation_date) VALUES (?, ?, ?, ?)",
          [resume_id, edu.degree, edu.institute, edu.graduation_date]
        );
      }
    }

    res.json({ success: true, message: "Resume uploaded successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Something went wrong." });
  }
});


router.get("/", async (req, res) => {
  try {
    const [resumes] = await db.promise().query(`
      SELECT r.resume_id, r.file_name, r.rating, u.name, u.email,
        GROUP_CONCAT(DISTINCT s.skill_name) AS skills,
        GROUP_CONCAT(DISTINCT CONCAT(e.company,'|',e.role,'|',e.years)) AS experience,
        GROUP_CONCAT(DISTINCT CONCAT(ed.degree,'|',ed.institute,'|',ed.graduation_date)) AS education
      FROM resumes r
      JOIN users u ON r.user_id = u.user_id
      LEFT JOIN skills s ON r.resume_id = s.resume_id
      LEFT JOIN experience e ON r.resume_id = e.resume_id
      LEFT JOIN education ed ON r.resume_id = ed.resume_id
      GROUP BY r.resume_id
      ORDER BY r.resume_id DESC
    `);
    res.json({ success: true, resumes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Something went wrong." });
  }
});


router.post("/rate/:resume_id", async (req, res) => {
  const { resume_id } = req.params;
  const { rating } = req.body;

  if (rating < 0 || rating > 5) {
    return res.status(400).json({ success: false, message: "Invalid rating" });
  }

  try {
    await db.promise().query(
      "UPDATE resumes SET rating=? WHERE resume_id=?",
      [rating, resume_id]
    );
    res.json({ success: true, message: "Rating updated!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Something went wrong." });
  }
});

module.exports = router;