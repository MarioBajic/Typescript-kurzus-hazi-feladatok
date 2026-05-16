import { Library } from "./Library.js";
export class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    borrowBook(bookId, library) {
        const book = library.removeBook(bookId);
        if (book) {
            console.log(`${this.name} kikölcsönözte: ${book.title}`);
        }
        else {
            console.log("A könyv nem található.");
        }
    }
}
//# sourceMappingURL=User.js.map