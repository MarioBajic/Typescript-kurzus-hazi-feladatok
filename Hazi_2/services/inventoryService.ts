import { Product } from "../models/product";

export class InventoryService {
  private products: Product[] = [];

  addProduct(product: Product): void {
    this.products.push(product);
  }

  removeProductById(id: string): void {
    this.products = this.products.filter(product => product.getId() !== id);
  }

  findProduct(search: string): Product | undefined {
    return this.products.find(product =>
      product.getId() === search ||
      product.getName().toLowerCase() === search.toLowerCase()
    );
  }

  listProducts(): Product[] {
    return this.products;
  }

  hasProducts(productIds: string[]): boolean {
    return productIds.every(id =>
      this.products.some(product => product.getId() === id)
    );
  }

  getProductsByIds(productIds: string[]): Product[] {
    return productIds
      .map(id => this.findProduct(id))
      .filter((product): product is Product => product !== undefined);
  }
}