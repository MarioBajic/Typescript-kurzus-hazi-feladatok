import { User } from "../models/user";
import { Order } from "../models/order";
import { InventoryService } from "./inventoryService";
export declare class UserService {
    private inventoryService;
    constructor(inventoryService: InventoryService);
    placeOrder(user: User, orderId: string, productIds: string[]): Order | null;
}
//# sourceMappingURL=userService.d.ts.map