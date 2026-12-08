const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
res.status(200).json({
success: true,
message: "Backend is running successfully",
});
});

app.get("/api/users", (req, res) => {
res.status(200).json({
success: true,
users: [],
});
});

module.exports = app;
