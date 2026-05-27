import { Product } from "../models/product";
export declare class InventoryService {
    private products;
    addProduct(product: Product): void;
    removeProductById(id: string): void;
    findProduct(search: string): Product | undefined;
    listProducts(): Product[];
    hasProducts(productIds: string[]): boolean;
    getProductsByIds(productIds: string[]): Product[];
}
//# sourceMappingURL=inventoryService.d.ts.map