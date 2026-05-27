import { Product } from "./product";

export enum OrderStatus {
  New = "Új",
  Processing = "Feldolgozás alatt",
  Shipped = "Kiszállítva"
}

export class Order {
  private status: OrderStatus = OrderStatus.New;

  constructor(
    private orderId: string,
    private products: Product[]
  ) {}

  updateStatus(newStatus: OrderStatus): void {
    this.status = newStatus;
  }

  getTotalPrice(): number {
    return this.products.reduce((sum, product) => {
      return sum + product.getPrice();
    }, 0);
  }

  getSummary(): string {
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