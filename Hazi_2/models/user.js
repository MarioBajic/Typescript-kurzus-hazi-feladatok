import { Product } from "./product";
import { Order } from "./order";
export class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    createOrder(orderId, products) {
        return new Order(orderId, products);
    }
    getName() {
        return this.name;
    }
    getEmail() {
        return this.email;
    }
}
//# sourceMappingURL=user.js.map