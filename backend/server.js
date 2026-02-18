import express from "express";
import { logger } from "./middleware/logger.js";
import router from "./routes/driverapis.js";
import apiKeyCheck from "./routes/driverapis.js";

const app = express();
const PORT = 3000;

app.use(express.json())
app.use(logger);
app.use(apiKeyCheck);
app.use("/api/drivers", router)

app.listen(PORT, () => {
  console.log("Server running on port 3000")
});

