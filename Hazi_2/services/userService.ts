import { User } from "../models/user";
import { Order } from "../models/order";
import { InventoryService } from "./inventoryService";

export class UserService {
  constructor(private inventoryService: InventoryService) {}

  placeOrder(user: User, orderId: string, productIds: string[]): Order | null {
    const allProductsAvailable = this.inventoryService.hasProducts(productIds);

    if (!allProductsAvailable) {
      console.log("Nem minden termék elérhető a készletben.");
      return null;
    }

    const selectedProducts = this.inventoryService.getProductsByIds(productIds);
    return user.createOrder(orderId, selectedProducts);
  }
}