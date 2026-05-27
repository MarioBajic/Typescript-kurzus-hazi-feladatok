import { Product } from "./product";
export declare enum OrderStatus {
    New = "\u00DAj",
    Processing = "Feldolgoz\u00E1s alatt",
    Shipped = "Kisz\u00E1ll\u00EDtva"
}
export declare class Order {
    private orderId;
    private products;
    private status;
    constructor(orderId: string, products: Product[]);
    updateStatus(newStatus: OrderStatus): void;
    getTotalPrice(): number;
    getSummary(): string;
}
//# sourceMappingURL=order.d.ts.map