import { Product } from "./product";
import { Order } from "./order";

export class User {
  constructor(
    private userId: string,
    private name: string,
    private email: string
  ) {}

  createOrder(orderId: string, products: Product[]): Order {
    return new Order(orderId, products);
  }

  getName(): string {
    return this.name;
  }

  getEmail(): string {
    return this.email;
  }
}