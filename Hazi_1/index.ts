import { Book } from "./Book";
import { Library } from "./Library";
import { User } from "./User";

const library = new Library();

const book1 = new Book(
  "1",
  "A Gyűrűk Ura",
  "J. R. R. Tolkien",
  5990
);

const book2 = new Book(
  "2",
  "Harry Potter",
  "J. K. Rowling",
  4990
);

library.addBook(book1);
library.addBook(book2);

library.listAllBooks();

const user = new User(
  "u1",
  "Mario",
  "mario@email.com"
);

user.borrowBook(library, "1");

library.removeBook("2");

library.listAllBooks();