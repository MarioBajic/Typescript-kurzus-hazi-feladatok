import { Product } from "../models/product";
export class InventoryService {
    constructor() {
        this.products = [];
    }
    addProduct(product) {
        this.products.push(product);
    }
    removeProductById(id) {
        this.products = this.products.filter(product => product.getId() !== id);
    }
    findProduct(search) {
        return this.products.find(product => product.getId() === search ||
            product.getName().toLowerCase() === search.toLowerCase());
    }
    listProducts() {
        return this.products;
    }
    hasProducts(productIds) {
        return productIds.every(id => this.products.some(product => product.getId() === id));
    }
    getProductsByIds(productIds) {
        return productIds
            .map(id => this.findProduct(id))
            .filter((product) => product !== undefined);
    }
}
//# sourceMappingURL=inventoryService.js.map