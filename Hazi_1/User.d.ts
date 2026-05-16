import { Library } from "./Library.js";
export declare class User {
    userId: string;
    name: string;
    email: string;
    constructor(userId: string, name: string, email: string);
    borrowBook(bookId: string, library: Library): void;
}
//# sourceMappingURL=User.d.ts.map