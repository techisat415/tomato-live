import express from "express";
import cors from "cors";
import helmet from "helmet";

import { errorMiddleware } from "./middleware/error.middleware.js";
import { AppError } from "./shared/errors/app-error.js";

const app = express();
app.use(helmet());
app.use(cors());

app.use(express.json({ limit: '1mb' }));

app.get("/health", (req, res) => {
    res.status(200).json({ 
        status: 'ok',
        timestamp:new Date().toISOString(),
    });
});

app.use((req, res, next) => {
    next(
        new AppError(
            "Route not found",
            404,
            "ROUTE_NOT_FOUND"
        )
    );
});

app.use(errorMiddleware);

export default app;