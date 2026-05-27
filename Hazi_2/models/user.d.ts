import { Product } from "./product";
import { Order } from "./order";
export declare class User {
    private userId;
    private name;
    private email;
    constructor(userId: string, name: string, email: string);
    createOrder(orderId: string, products: Product[]): Order;
    getName(): string;
    getEmail(): string;
}
//# sourceMappingURL=user.d.ts.map