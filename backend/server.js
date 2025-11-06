import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import weatherRoute from "./routes/weather.js";
import currencyRoute from "./routes/currency.js";
import quoteRoute from "./routes/quotes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/weather", weatherRoute);
app.use("/api/currency", currencyRoute);
app.use("/api/quotes", quoteRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
