import { Product } from "./product";
export var OrderStatus;
(function (OrderStatus) {
    OrderStatus["New"] = "\u00DAj";
    OrderStatus["Processing"] = "Feldolgoz\u00E1s alatt";
    OrderStatus["Shipped"] = "Kisz\u00E1ll\u00EDtva";
})(OrderStatus || (OrderStatus = {}));
export class Order {
    constructor(orderId, products) {
        this.orderId = orderId;
        this.products = products;
        this.status = OrderStatus.New;
    }
    updateStatus(newStatus) {
        this.status = newStatus;
    }
    getTotalPrice() {
        return this.products.reduce((sum, product) => {
            return sum + product.getPrice();
        }, 0);
    }
    getSummary() {
        const productNames = this.products
            .map(product => product.getName())
            .join(", ");
        return `
Rendelés azonosító: ${this.orderId}
Termékek: ${productNames}
Állapot: ${this.status}
Végösszeg: ${this.getTotalPrice()} Ft
`;
    }
}
//# sourceMappingURL=order.js.map