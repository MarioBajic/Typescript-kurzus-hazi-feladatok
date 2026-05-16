import { Book } from "./Book.js";

export class Library {
    books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    removeBook(id: string): Book | null {
        const index = this.books.findIndex(book => book.id === id);
        if (index === -1) return null;
        return this.books.splice(index, 1)[0];
    }
}