import { Request, Response, NextFunction } from "express";
import * as bookService from "../services/book.service";
import { BookQueryOptions } from "../repositories/book.repository";

export const createBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const book = await bookService.createBook(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
};

export const listBooks = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query: BookQueryOptions = {
      page: req.query.page ? Number(req.query.page) : undefined,
      limit: req.query.limit ? Number(req.query.limit) : undefined,
      sortBy: req.query.sortBy as string | undefined,
      sortOrder: (req.query.sortOrder as "asc" | "desc") || undefined,
      search: req.query.search as string | undefined,
      genre: req.query.genre as string | undefined,
      inStock:
        typeof req.query.inStock === "string"
          ? req.query.inStock === "true"
          : undefined,
      minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
    };

    const result = await bookService.listBooks(query);
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const getBookById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const book = await bookService.getBookById(req.params.id as string);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
};

export const updateBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const updated = await bookService.updateBook(
      req.params.id as string,
      req.body,
    );
    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

export const deleteBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const deleted = await bookService.deleteBook(req.params.id as string);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
