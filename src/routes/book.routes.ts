import { Router } from "express";
import * as bookController from "../controllers/book.controller";
import { authMiddleware } from "../utils/auth.middleware";

const bookRouter = Router();

bookRouter.use(authMiddleware);

bookRouter.post("/", bookController.createBook);
bookRouter.get("/", bookController.listBooks);
bookRouter.get("/:id", bookController.getBookById);
bookRouter.put("/:id", bookController.updateBook);
bookRouter.delete("/:id", bookController.deleteBook);

export { bookRouter };
