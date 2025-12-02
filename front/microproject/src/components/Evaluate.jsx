import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Alert,
  Button,
  CircularProgress,
} from "@mui/material";
import api from "../api/api";

const Evaluate = () => {
  const [resumes, setResumes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchResumes = async () => {
    try {
      setLoading(true);
      const res = await api.get("/resume/");
      const sortedResumes = res.data.resumes.sort((a, b) => b.rating - a.rating);
      setResumes(sortedResumes);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch resumes.");
      setLoading(false);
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
          Evaluate Resumes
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
            <Typography fontWeight="bold" sx={{ mt: 1 }}>
              Rating: {r.rating}
            </Typography>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => viewResume(r.file_name)}
              sx={{ mt: 2 }}
            >
              View Resume
            </Button>
          </Paper>
        ))}
      </Container>
    </Box>
  );
};

export default Evaluate;