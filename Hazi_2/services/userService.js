import { User } from "../models/user";
import { Order } from "../models/order";
import { InventoryService } from "./inventoryService";
export class UserService {
    constructor(inventoryService) {
        this.inventoryService = inventoryService;
    }
    placeOrder(user, orderId, productIds) {
        const allProductsAvailable = this.inventoryService.hasProducts(productIds);
        if (!allProductsAvailable) {
            console.log("Nem minden termék elérhető a készletben.");
            return null;
        }
        const selectedProducts = this.inventoryService.getProductsByIds(productIds);
        return user.createOrder(orderId, selectedProducts);
    }
}
//# sourceMappingURL=userService.js.map