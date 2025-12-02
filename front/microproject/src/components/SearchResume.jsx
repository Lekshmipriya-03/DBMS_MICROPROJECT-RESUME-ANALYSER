import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Grid,
  Alert,
  TextField,
  CircularProgress,
} from "@mui/material";
import api from "../api/api";

const SearchResume = () => {
  const [resumes, setResumes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ratingInput, setRatingInput] = useState({}); // { resume_id: rating }

  const fetchResumes = async () => {
    try {
      setLoading(true);
      const res = await api.get("/resume/");
      setResumes(res.data.resumes);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch resumes.");
      setLoading(false);
    }
  };

  const handleRateChange = (resume_id, value) => {
    setRatingInput((prev) => ({ ...prev, [resume_id]: value }));
  };

  const submitRating = async (resume_id) => {
    const rating = parseInt(ratingInput[resume_id]);
    if (rating < 0 || rating > 5) {
      alert("Rating must be between 0 and 5");
      return;
    }

    try {
      await api.post(`/resume/rate/${resume_id}`, { rating });
      fetchResumes();
      alert("Rating submitted!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit rating.");
    }
  };

  const viewResume = (file_name) => {
    const url = `${api.defaults.baseURL.replace("/api", "")}/uploads/${file_name}`;
    window.open(url, "_blank");
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  return (
    <Box
      sx={{
        py: 8,
        minHeight: "80vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1470&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          fontWeight="bold"
          sx={{ color: "#fff", textShadow: "2px 2px 4px rgba(0,0,0,0.6)" }}
        >
          Search Resumes
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {resumes.map((r) => (
          <Paper
            key={r.resume_id}
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              backgroundColor: "rgba(255,255,255,0.95)",
              boxShadow: 3,
            }}
          >
            <Typography variant="h6" fontWeight="bold">{r.name}</Typography>
            <Typography>Email: {r.email}</Typography>
            <Typography>Skills: {r.skills || "N/A"}</Typography>
            <Typography>
              Experience:{" "}
              {r.experience
                ? r.experience
                    .split(",")
                    .map((e) => {
                      const [company, role, years] = e.split("|");
                      return `${company} (${role}, ${years} yrs)`;
                    })
                    .join("; ")
                : "N/A"}
            </Typography>
            <Typography>
              Education:{" "}
              {r.education
                ? r.education
                    .split(",")
                    .map((e) => {
                      const [deg, inst, grad] = e.split("|");
                      return `${deg} at ${inst} (${grad})`;
                    })
                    .join("; ")
                : "N/A"}
            </Typography>
            <Typography fontWeight="bold">Rating: {r.rating}</Typography>

            <Grid container spacing={2} sx={{ mt: 2 }} alignItems="center">
              <Grid item xs={12} sm={4}>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => viewResume(r.file_name)}
                  fullWidth
                >
                  View Resume
                </Button>
              </Grid>
              <Grid item xs={6} sm={4}>
                <TextField
                  type="number"
                  label="Rate (0-5)"
                  value={ratingInput[r.resume_id] || ""}
                  onChange={(e) =>
                    handleRateChange(r.resume_id, e.target.value)
                  }
                  fullWidth
                  size="small"
                />
              </Grid>
              <Grid item xs={6} sm={4}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => submitRating(r.resume_id)}
                  fullWidth
                >
                  Submit Rating
                </Button>
              </Grid>
            </Grid>
          </Paper>
        ))}
      </Container>
    </Box>
  );
};

export default SearchResume;