import express from "express";
import cors from "cors";
import helmet from "helmet";

import resourceRouter from "./route/resourceRouter.js";
import authRouter from "./route/authRouter.js";

import loggerMiddleware from "./middleware/loggerMiddleware.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5174"
}));

app.use(helmet());

app.use(express.json());

app.use(loggerMiddleware);

app.use("/api/auth", authRouter);

app.use("/api/resources", resourceRouter);

app.use(errorHandler);

export default app;