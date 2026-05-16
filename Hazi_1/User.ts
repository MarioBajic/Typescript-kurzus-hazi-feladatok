import { Library } from "./Library.js";

export class User {
    userId: string;
    name: string;
    email: string;

    constructor(userId: string, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    borrowBook(bookId: string, library: Library): void {
        const book = library.removeBook(bookId);
        if (book) {
            console.log(`${this.name} kikölcsönözte: ${book.title}`);
        } else {
            console.log("A könyv nem található.");
        }
    }
}