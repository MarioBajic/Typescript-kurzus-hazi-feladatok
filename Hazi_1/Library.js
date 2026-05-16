import { Book } from "./Book.js";
export class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    removeBook(id) {
        const index = this.books.findIndex(book => book.id === id);
        if (index === -1)
            return null;
        return this.books.splice(index, 1)[0];
    }
}
//# sourceMappingURL=Library.js.map