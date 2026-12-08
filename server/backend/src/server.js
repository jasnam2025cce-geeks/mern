require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI;

async function startServer() {
try {
if (MONGODB_URI) {
  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB Atlas Connected.");
} else {
  console.warn("MONGODB_URI is not set.");
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
} catch (error) {
console.error("Failed to start server:", error);
process.exit(1);
}
}

startServer();
