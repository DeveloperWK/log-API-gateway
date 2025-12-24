import express, { Application } from "express";
import ingestProxyRoute from "./routes/ingest.route";
import authProxyRoute from "./routes/auth.routes";
import { configDotenv } from "dotenv";
import morgan from "morgan";
configDotenv()
const app: Application = express()
const PORT = process.env.PORT

app.use(express.json({ limit: "1mb" }))
app.use(morgan("dev"))

app.use("/ingest", ingestProxyRoute)
app.use("/auth", authProxyRoute)




app.listen(PORT, () => {
    console.log("API Gateway running on :10000");
})