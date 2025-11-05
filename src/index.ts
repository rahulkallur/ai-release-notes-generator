import express from "express";
import dotenv from "dotenv";
import router from "./routes/releaseNotes.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.use("/api/release-notes", router);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
