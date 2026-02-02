import { BookDocument } from "../schema/book.schema";
import * as bookRepository from "../repositories/book.repository";
import { BookQueryOptions } from "../repositories/book.repository";

export interface CreateBookDTO {
  title: string;
  author: string;
  publishedYear: number;
  genre?: string;
  price?: number;
  inStock?: boolean;
}

export interface UpdateBookDTO {
  title?: string;
  author?: string;
  publishedYear?: number;
  genre?: string;
  price?: number;
  inStock?: boolean;
}

export const createBook = async (
  data: CreateBookDTO,
): Promise<BookDocument> => {
  validateCreateData(data);
  return await bookRepository.createBook(data);
};

export const getBookById = async (id: string): Promise<BookDocument | null> => {
  return await bookRepository.findBookById(id);
};

export const listBooks = async (query: BookQueryOptions) => {
  return await bookRepository.findAllBooks(query);
};

export const updateBook = async (id: string, data: UpdateBookDTO) => {
  validateUpdateData(data);
  return await bookRepository.updateBook(id, data);
};

export const deleteBook = async (id: string) => {
  return await bookRepository.deleteBook(id);
};

const validateCreateData = (data: CreateBookDTO) => {
  if (!data.title || !data.author) {
    throw new Error("title and author are required");
  }

  if (data.publishedYear === undefined || data.publishedYear === null) {
    throw new Error("publishedYear is required");
  }

  if (typeof data.publishedYear !== "number") {
    throw new Error("publishedYear must be a number");
  }

  if (data.price !== undefined && typeof data.price !== "number") {
    throw new Error("price must be a number");
  }
};

const validateUpdateData = (data: UpdateBookDTO) => {
  if (
    data.publishedYear !== undefined &&
    typeof data.publishedYear !== "number"
  ) {
    throw new Error("publishedYear must be a number");
  }

  if (data.price !== undefined && typeof data.price !== "number") {
    throw new Error("price must be a number");
  }
};
