import { Product } from "./models/product";
import { OrderStatus } from "./models/order";
import { User } from "./models/user";
import { InventoryService } from "./services/inventoryService";
import { UserService } from "./services/userService";
const inventory = new InventoryService();
const laptop = new Product("p1", "Laptop", 250000, "Erős üzleti laptop");
const phone = new Product("p2", "Telefon", 150000, "Okostelefon");
const mouse = new Product("p3", "Egér", 8000);
inventory.addProduct(laptop);
inventory.addProduct(phone);
inventory.addProduct(mouse);
console.log("Összes termék:");
console.log(inventory.listProducts());
const user = new User("u1", "Mario", "mario@email.com");
const userService = new UserService(inventory);
const order = userService.placeOrder(user, "o1", ["p1", "p3"]);
if (order) {
    console.log(order.getSummary());
    order.updateStatus(OrderStatus.Processing);
    console.log(order.getSummary());
    order.updateStatus(OrderStatus.Shipped);
    console.log(order.getSummary());
}
//# sourceMappingURL=app.js.map