import express, { Application, Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { MongoMemoryServer } from "mongodb-memory-server";
import { bookRouter } from "./routes/book.routes";

dotenv.config();

export const app = express();
const port = Number(process.env.PORT) || 4000;

const initializeMiddlewares = () => {
  app.use(express.json());
};

const initializeRoutes = () => {
  app.get("/", (_req: Request, res: Response) => {
    res.json({ message: "Functional API is running" });
  });

  app.use("/api/books", bookRouter);
};

const initializeErrorHandling = () => {
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res
      .status(400)
      .json({ success: false, message: err.message || "Something went wrong" });
  });
};

export const connectDatabase = async (): Promise<void> => {
  try {
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    console.log(`In-memory MongoDB started at ${uri}`);

    await mongoose.connect(uri);
    console.log("Database connected successfully (In-Memory)");
  } catch (err) {
    console.error("Failed to connect to database", err);
    process.exit(1);
  }
};

export const startServer = async (): Promise<void> => {
  initializeMiddlewares();
  initializeRoutes();
  initializeErrorHandling();

  await connectDatabase();
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};
