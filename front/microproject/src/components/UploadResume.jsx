import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Input,
  Alert,
} from "@mui/material";
import api from "../api/api";

const UploadResume = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    skills: "",
  });

  const [experienceArr, setExperienceArr] = useState([
    { company: "", role: "", years: "" },
  ]);

  const [educationArr, setEducationArr] = useState([
    { degree: "", institute: "", graduation_date: "" },
  ]);

  const [resumeFile, setResumeFile] = useState(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
    setSuccess(false);
  };

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
    setError("");
    setSuccess(false);
  };

  
  const handleExperienceChange = (idx, field, value) => {
    const updated = [...experienceArr];
    updated[idx][field] = value;
    setExperienceArr(updated);
  };

  const addExperience = () =>
    setExperienceArr([...experienceArr, { company: "", role: "", years: "" }]);
  const removeExperience = (idx) =>
    setExperienceArr(experienceArr.filter((_, i) => i !== idx));

  
  const handleEducationChange = (idx, field, value) => {
    const updated = [...educationArr];
    updated[idx][field] = value;
    setEducationArr(updated);
  };

  const addEducation = () =>
    setEducationArr([
      ...educationArr,
      { degree: "", institute: "", graduation_date: "" },
    ]);
  const removeEducation = (idx) =>
    setEducationArr(educationArr.filter((_, i) => i !== idx));

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resumeFile) {
      setError("Resume file is required.");
      return;
    }

    try {
      setLoading(true);
      const data = new FormData();
      data.append("user_id", user.user_id); 
      data.append("resumeFile", resumeFile);
      data.append("skills", formData.skills || "");
      data.append("experience", JSON.stringify(experienceArr));
      data.append("education", JSON.stringify(educationArr));

      const response = await api.post("/resume/uploadResume", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setLoading(false);
      if (response.data.success) {
        setSuccess(true);
        setError("");
        setFormData({ skills: "" });
        setResumeFile(null);
        setExperienceArr([{ company: "", role: "", years: "" }]);
        setEducationArr([{ degree: "", institute: "", graduation_date: "" }]);
      } else {
        setError(response.data.message || "Upload failed.");
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "80vh",
        py: 6,
        backgroundImage:
          "url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1470&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={10}
          sx={{
            p: 5,
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255,255,255,0.9)",
          }}
        >
          <Typography variant="h4" fontWeight="bold" align="center" gutterBottom>
            Upload Your Resume
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Resume uploaded successfully!
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              label="Skills (comma-separated)"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              fullWidth
              sx={{ mb: 2 }}
            />
            <Input type="file" onChange={handleFileChange} required />
            {resumeFile && (
              <Typography variant="body2" sx={{ mt: 1 }}>
                Selected File: {resumeFile.name}
              </Typography>
            )}

            <Typography variant="h6" mt={3}>Experience</Typography>
            {experienceArr.map((exp, idx) => (
              <Grid container spacing={2} key={idx} sx={{ mb: 1 }}>
                <Grid item xs={4}>
                  <TextField
                    label="Company"
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(idx, "company", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="Role"
                    value={exp.role}
                    onChange={(e) => handleExperienceChange(idx, "role", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="Years"
                    type="number"
                    value={exp.years}
                    onChange={(e) => handleExperienceChange(idx, "years", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button onClick={() => removeExperience(idx)}>Remove</Button>
                </Grid>
              </Grid>
            ))}
            <Button onClick={addExperience} sx={{ mb: 3 }}>Add Experience</Button>

            <Typography variant="h6" mt={3}>Education</Typography>
            {educationArr.map((edu, idx) => (
              <Grid container spacing={2} key={idx} sx={{ mb: 1 }}>
                <Grid item xs={4}>
                  <TextField
                    label="Degree"
                    value={edu.degree}
                    onChange={(e) => handleEducationChange(idx, "degree", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="Institute"
                    value={edu.institute}
                    onChange={(e) => handleEducationChange(idx, "institute", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    label="Graduation Date"
                    type="date"
                    value={edu.graduation_date}
                    onChange={(e) => handleEducationChange(idx, "graduation_date", e.target.value)}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button onClick={() => removeEducation(idx)}>Remove</Button>
                </Grid>
              </Grid>
            ))}
            <Button onClick={addEducation} sx={{ mb: 3 }}>Add Education</Button>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ py: 1.5, fontWeight: "bold" }}
              disabled={loading}
            >
              {loading ? "Uploading..." : "Upload Resume"}
            </Button>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default UploadResume;