import express from "express";
import cors from "cors";
import morgan from "morgan";

 // ✅ Extension zaroori hai
 import scanRoutes from './routes/scan.route.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("✅ ARHorizon Backend Running");
});
app.use('/api/scan', scanRoutes);

export default app;